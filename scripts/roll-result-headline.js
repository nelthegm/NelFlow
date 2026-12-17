import { SETTINGS } from "./constants.js";
import { getSetting } from "./settings.js";

/**
 * Roll Result Headline: one high-contrast line at the top of a PF2e check card
 * ("d20 16 +19 = 35 · CRITICAL HIT") so players can read a roll without
 * expanding dice tooltips or hunting for the outcome line.
 *
 * Presentation only. The headline never reveals more than the native card:
 * the outcome is read from PF2e's own rendered degree-of-success element
 * (absent when PF2e hides it from this viewer), and the natural die and
 * modifier are omitted whenever PF2e masks the formula ("1d20 + ??").
 */

export const CHECK_ROLL_TYPES = Object.freeze(new Set([
  "attack-roll",
  "spell-attack-roll",
  "saving-throw",
  "skill-check",
  "perception-check",
  "flat-check",
  "check",
  "initiative",
  "counteract-check",
]));

const OUTCOMES = new Set(["criticalFailure", "failure", "success", "criticalSuccess"]);

export function checkRollType(message) {
  const type = message?.flags?.pf2e?.context?.type;
  return CHECK_ROLL_TYPES.has(type) ? type : null;
}

/** The single kept d20 face, or null when there is no unambiguous one. */
export function naturalD20(roll) {
  const dice = Array.from(roll?.dice ?? []).filter((die) => die?.faces === 20);
  if (dice.length !== 1) return null;
  const kept = Array.from(dice[0].results ?? []).filter(
    (result) => result?.active !== false && !result?.discarded,
  );
  if (kept.length !== 1) return null;
  const value = Number(kept[0].result);
  return Number.isInteger(value) && value >= 1 && value <= 20 ? value : null;
}

/** Pure presentation model; null when nothing trustworthy can be shown. */
export function buildRollHeadline({ type, roll, formulaHidden = false, outcome = null, outcomeLabel = null }) {
  if (!type || !roll) return null;
  const total = Number(roll.total);
  if (!Number.isFinite(total)) return null;
  const natural = formulaHidden ? null : naturalD20(roll);
  const knownOutcome = OUTCOMES.has(outcome) && typeof outcomeLabel === "string" && outcomeLabel.trim();
  return {
    type,
    total,
    natural,
    modifier: natural === null ? null : total - natural,
    edge: natural === 20 ? "nat20" : natural === 1 ? "nat1" : null,
    outcome: knownOutcome ? outcome : null,
    outcomeLabel: knownOutcome ? outcomeLabel.trim() : null,
  };
}

/** Read the outcome PF2e actually rendered for this viewer. */
export function renderedOutcome(html) {
  const holder = html?.querySelector?.(".degree-of-success");
  if (!holder) return { outcome: null, label: null };
  for (const element of holder.querySelectorAll?.("[class]") ?? []) {
    const outcome = Array.from(element.classList ?? []).find((name) => OUTCOMES.has(name));
    if (outcome) return { outcome, label: element.textContent ?? null };
  }
  return { outcome: null, label: null };
}

export function formulaIsHidden(html) {
  const formula = html?.querySelector?.(".dice-formula")?.textContent ?? "";
  return formula.includes("?");
}

function signed(value) {
  return value < 0 ? `− ${Math.abs(value)}` : `+ ${value}`;
}

function span(className, text) {
  const element = document.createElement("span");
  element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

export function headlineElement(model, { localize = (key) => game.i18n.localize(key) } = {}) {
  const line = document.createElement("div");
  line.className = "nelflow-roll-headline";
  if (model.outcome) line.dataset.outcome = model.outcome;
  if (model.edge) line.dataset.edge = model.edge;

  if (model.natural !== null) {
    const die = span("nelflow-roll-headline__die");
    die.title = localize("Nelflow.RollHeadline.NaturalTitle");
    const icon = document.createElement("i");
    icon.className = "fa-solid fa-dice-d20";
    icon.setAttribute("aria-hidden", "true");
    die.append(icon, document.createTextNode(String(model.natural)));
    line.append(die);
    if (model.modifier !== 0) line.append(span("nelflow-roll-headline__math", `${signed(model.modifier)} =`));
    else line.append(span("nelflow-roll-headline__math", "="));
  }

  const total = document.createElement("strong");
  total.className = "nelflow-roll-headline__total";
  total.textContent = String(model.total);
  line.append(total);

  if (model.outcomeLabel) line.append(span("nelflow-roll-headline__outcome", model.outcomeLabel));
  else if (model.edge) {
    line.append(span(
      "nelflow-roll-headline__outcome",
      localize(model.edge === "nat20" ? "Nelflow.RollHeadline.Natural20" : "Nelflow.RollHeadline.Natural1"),
    ));
  }

  const parts = [
    model.natural !== null ? `${localize("Nelflow.RollHeadline.NaturalTitle")} ${model.natural}` : null,
    `${localize("Nelflow.RollHeadline.Total")} ${model.total}`,
    model.outcomeLabel,
  ].filter(Boolean);
  line.setAttribute("aria-label", parts.join(", "));
  return line;
}

function enabled(key) {
  try {
    return getSetting(key) !== false;
  } catch {
    return false;
  }
}

function ownsRoll(message) {
  if (message?.isAuthor) return true;
  const actor = message?.actor ?? message?.speakerActor ?? null;
  return Boolean(actor?.isOwner);
}

/** Mark a player's own roll cards so they stand out in a busy log. */
export function markOwnRoll(message, html) {
  if (!enabled(SETTINGS.HIGHLIGHT_OWN_ROLLS) || game.user?.isGM) return false;
  if (!message?.isRoll || !ownsRoll(message)) return false;
  html.classList.add("nelflow-own-roll");
  return true;
}

export function renderRollResultHeadline(message, html) {
  if (!enabled(SETTINGS.ROLL_RESULT_HEADLINE)) return false;
  if (!message?.visible || !message.isContentVisible) return false;
  if (html.querySelector(".nelflow-roll-headline")) return false;
  const type = checkRollType(message);
  const roll = message.rolls?.[0];
  if (!type || !roll) return false;
  const { outcome, label } = renderedOutcome(html);
  const model = buildRollHeadline({
    type,
    roll,
    formulaHidden: formulaIsHidden(html),
    outcome,
    outcomeLabel: label,
  });
  if (!model) return false;
  const line = headlineElement(model);
  const title = html.querySelector(".flavor-text > h4.action, .flavor-text h4.action");
  if (title) title.after(line);
  else {
    const content = html.querySelector(".message-content");
    if (!content) return false;
    content.prepend(line);
  }
  html.classList.add("nelflow-has-roll-headline");
  return true;
}
