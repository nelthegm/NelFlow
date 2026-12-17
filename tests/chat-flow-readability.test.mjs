import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  FOLLOW_WINDOW_MS,
  createStackPresentationController,
  isLiveStack,
  newestRowTimestamp,
  refreshStackNotification,
  stackRenderRevision,
} from "../scripts/stack-presentation-controller.js";
import { viewerCanSeeTokenName } from "../scripts/token-name-visibility.js";
import {
  buildRollHeadline,
  checkRollType,
  formulaIsHidden,
  naturalD20,
  renderedOutcome,
} from "../scripts/roll-result-headline.js";

const source = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const NOW = 1_800_000_000_000;

// NelTempo phase combat: started, but no native active combatant (turn: null).
const phaseCombat = () => ({
  id: "combat-1",
  started: true,
  round: 1,
  turn: null,
  combatant: null,
  getFlag: () => null,
});

const phaseStack = (changes = {}) => ({
  id: "stack-1",
  kind: "combat-turn",
  updatedAt: NOW,
  rows: [{ id: "row-1", attackCreatedAt: NOW - 5_000 }],
  identity: {
    combatId: "combat-1",
    round: 1,
    combatantId: null,
    turnIndex: null,
    turnMarkerId: "no-active-turn-hash",
  },
  ...changes,
});

function fakeNode(id, revision) {
  const parent = {
    children: [],
    append(node) {
      this.children = this.children.filter((entry) => entry !== node);
      this.children.push(node);
    },
  };
  const node = { dataset: { nelflowStackId: id, nelflowStackRevision: revision }, parentElement: parent };
  parent.children = [node, { id: "goblin-stack" }];
  return { node, parent };
}

function harness({ stack = phaseStack(), isAtBottom = true, isAuthor = false, notifications = null } = {}) {
  const { node, parent } = fakeNode("message-1", stackRenderRevision(stack));
  const frames = [];
  const scrolls = [];
  const notified = [];
  const chat = {
    element: { contains: (candidate) => candidate === node, querySelectorAll: () => [node] },
    isAtBottom,
    scrollBottom: (options) => scrolls.push(options),
    _shouldShowNotifications: () => Boolean(notifications),
    notify: (message, options) => notified.push({ message, options }),
  };
  const controller = createStackPresentationController({
    settings: (key) => ({ keepActiveStackAtBottom: true, compactTurnStacks: "npc-strikes" })[key],
    combat: () => phaseCombat(),
    chat: () => chat,
    documentRef: () => ({
      querySelectorAll: () => [node],
      querySelector: (selector) => (selector === "#chat-notifications .chat-log" ? notifications : null),
    }),
    scheduleFrame: (callback) => frames.push(callback),
    debug: () => {},
    now: () => NOW,
  });
  const message = { id: "message-1", visible: true, isContentVisible: true, isAuthor, getFlag: () => stack };
  const flush = () => { for (let i = 0; frames.length && i < 25; i += 1) frames.shift()(); };
  return { controller, message, node, parent, scrolls, notified, flush };
}

function notificationLog(entries = []) {
  return {
    children: [...entries],
    querySelectorAll() { return this.children; },
    append(node) {
      this.children = this.children.filter((entry) => entry !== node);
      this.children.push(node);
    },
  };
}

function notificationEntry(messageId, { deleting = false } = {}) {
  const entry = {
    dataset: { messageId },
    classList: { contains: (name) => name === "deleting" && deleting },
    _lifeSpan: 4_500,
    removed: false,
  };
  entry.remove = () => { entry.removed = true; };
  return entry;
}

// ---- Live-stack recency ----

test("newest row timestamp reads the latest attack creation time", () => {
  assert.equal(newestRowTimestamp({ rows: [{ attackCreatedAt: 5 }, { attackCreatedAt: 9 }, {}] }), 9);
});
test("a stack with no timed rows has no newest timestamp", () => assert.equal(newestRowTimestamp({ rows: [{}] }), null));
test("a fresh row makes a stack live", () => assert.equal(isLiveStack(phaseStack(), { now: NOW }), true));
test("a row older than the follow window is historical", () => {
  const stack = phaseStack({ rows: [{ attackCreatedAt: NOW - FOLLOW_WINDOW_MS - 1 }] });
  assert.equal(isLiveStack(stack, { now: NOW }), false);
});
test("a slightly future row (clock skew) is still live", () => {
  assert.equal(isLiveStack(phaseStack({ rows: [{ attackCreatedAt: NOW + 2_000 }] }), { now: NOW }), true);
});
test("an empty stack is never live", () => assert.equal(isLiveStack(phaseStack({ rows: [] }), { now: NOW }), false));

// ---- Follow under NelTempo phase initiative (turn: null) ----

test("NelTempo: a live stack follows to the bottom with no active combatant", () => {
  const h = harness();
  assert.equal(h.controller.handleChatMessageUpdate(h.message, { "flags.nelflow.stack.rows": [] }), true);
  h.flush();
  assert.equal(h.parent.children.at(-1), h.node);
  assert.equal(h.scrolls.length, 1);
});

test("NelTempo: a historical stack update is left in place", () => {
  const h = harness({ stack: phaseStack({ rows: [{ attackCreatedAt: NOW - FOLLOW_WINDOW_MS - 60_000 }] }) });
  assert.equal(h.controller.handleChatMessageUpdate(h.message, { "flags.nelflow.stack.rows": [] }), false);
  h.flush();
  assert.equal(h.parent.children.at(-1).id, "goblin-stack");
});

test("a viewer scrolled up into history is moved but not scrolled", () => {
  const h = harness({ isAtBottom: false });
  h.controller.handleChatMessageUpdate(h.message, { "flags.nelflow.stack.rows": [] });
  h.flush();
  assert.equal(h.parent.children.at(-1), h.node);
  assert.equal(h.scrolls.length, 0);
});

test("the stack's author is scrolled even when scrolled up", () => {
  const h = harness({ isAtBottom: false, isAuthor: true });
  h.controller.handleChatMessageUpdate(h.message, { "flags.nelflow.stack.rows": [] });
  h.flush();
  assert.equal(h.scrolls.length, 1);
});

test("collapsed sidebar: an expired stack is re-posted as a notification", () => {
  const h = harness({ notifications: notificationLog() });
  h.controller.handleChatMessageUpdate(h.message, { "flags.nelflow.stack.rows": [] });
  h.flush();
  assert.equal(h.notified.length, 1);
  assert.equal(h.notified[0].options.newMessage, true);
  assert.equal(h.notified[0].options.existing, h.node);
});

test("collapsed sidebar: a visible stack notification moves last and restarts its timer", () => {
  const alive = notificationEntry("message-1");
  const log = notificationLog([alive, notificationEntry("other")]);
  const h = harness({ notifications: log });
  h.controller.handleChatMessageUpdate(h.message, { "flags.nelflow.stack.rows": [] });
  h.flush();
  assert.equal(log.children.at(-1), alive);
  assert.equal(alive._lifeSpan, 0);
  assert.equal(h.notified.length, 0);
});

test("a fading notification is cleared before a fresh one is posted", () => {
  const fading = notificationEntry("message-1", { deleting: true });
  const chat = { _shouldShowNotifications: () => true, notify: () => {} };
  const result = refreshStackNotification({
    chat,
    documentRef: { querySelector: () => notificationLog([fading]) },
    message: { id: "message-1" },
  });
  assert.equal(result, "posted");
  assert.equal(fading.removed, true);
});

test("sidebar chat open: notifications are untouched", () => {
  const chat = { _shouldShowNotifications: () => false, notify: () => assert.fail("must not notify") };
  assert.equal(refreshStackNotification({ chat, documentRef: {}, message: { id: "m" } }), "skipped");
});

test("follow controller still performs no document mutation", () => {
  assert.doesNotMatch(
    source("scripts/stack-presentation-controller.js"),
    /message\??\.update\(|message\??\.setFlag\(|message\??\.delete\(|ChatMessage\.create/,
  );
});

// ---- Target name visibility ----

const hiddenNames = { tokens: { nameVisibility: true } };

test("GM always sees target names", () => {
  assert.equal(viewerCanSeeTokenName({ name: "Ogre" }, { user: { isGM: true }, pf2eSettings: hiddenNames }), true);
});
test("owners see their own token's name", () => {
  assert.equal(viewerCanSeeTokenName({ actor: { isOwner: true } }, { user: {}, pf2eSettings: hiddenNames }), true);
});
test("everyone sees names when PF2e name visibility is off", () => {
  assert.equal(viewerCanSeeTokenName({}, { user: {}, pf2eSettings: { tokens: { nameVisibility: false } } }), true);
});
test("a placeable defers to its document's playersCanSeeName (party members)", () => {
  const placeable = { document: { playersCanSeeName: true }, actor: { isOwner: false } };
  assert.equal(viewerCanSeeTokenName(placeable, { user: {}, pf2eSettings: hiddenNames }), true);
});
test("hidden enemy names stay hidden from players", () => {
  const token = { playersCanSeeName: false, actor: { isOwner: false } };
  assert.equal(viewerCanSeeTokenName(token, { user: {}, pf2eSettings: hiddenNames }), false);
});
test("a missing token never reveals a name", () => assert.equal(viewerCanSeeTokenName(null, { user: { isGM: true } }), false));

// ---- Roll Result Headline ----

const d20 = (...values) => ({ faces: 20, results: values.map((value) => ({ result: Math.abs(value), active: value > 0 })) });

test("check roll types come from PF2e context", () => {
  assert.equal(checkRollType({ flags: { pf2e: { context: { type: "attack-roll" } } } }), "attack-roll");
  assert.equal(checkRollType({ flags: { pf2e: { context: { type: "saving-throw" } } } }), "saving-throw");
  assert.equal(checkRollType({ flags: { pf2e: { context: { type: "damage-roll" } } } }), null);
  assert.equal(checkRollType({}), null);
});
test("natural d20 reads the single kept face", () => assert.equal(naturalD20({ dice: [d20(16)] }), 16));
test("fortune rolls read the kept face only", () => assert.equal(naturalD20({ dice: [d20(-4, 17)] }), 17));
test("ambiguous d20 sets are not guessed", () => assert.equal(naturalD20({ dice: [d20(4), d20(9)] }), null));
test("headline derives the modifier from total and natural", () => {
  const model = buildRollHeadline({ type: "attack-roll", roll: { total: 35, dice: [d20(16)] } });
  assert.deepEqual([model.natural, model.modifier, model.total], [16, 19, 35]);
});
test("headline flags natural 20 and natural 1", () => {
  assert.equal(buildRollHeadline({ type: "check", roll: { total: 29, dice: [d20(20)] } }).edge, "nat20");
  assert.equal(buildRollHeadline({ type: "check", roll: { total: 10, dice: [d20(1)] } }).edge, "nat1");
});
test("a formula PF2e masks hides the natural die and modifier", () => {
  const model = buildRollHeadline({ type: "attack-roll", roll: { total: 35, dice: [d20(16)] }, formulaHidden: true });
  assert.equal(model.natural, null);
  assert.equal(model.modifier, null);
  assert.equal(model.total, 35);
});
test("headline shows an outcome only with PF2e's rendered label", () => {
  const roll = { total: 22, dice: [d20(12)] };
  assert.equal(buildRollHeadline({ type: "check", roll, outcome: "success", outcomeLabel: "Hit" }).outcomeLabel, "Hit");
  assert.equal(buildRollHeadline({ type: "check", roll, outcome: "success" }).outcome, null);
  assert.equal(buildRollHeadline({ type: "check", roll, outcome: "bogus", outcomeLabel: "X" }).outcome, null);
});
test("a non-check message produces no headline", () => assert.equal(buildRollHeadline({ type: null, roll: { total: 3 } }), null));

const fakeHtml = ({ outcomeClass = null, outcomeText = "", formula = "1d20 + 19" } = {}) => ({
  querySelector(selector) {
    if (selector === ".degree-of-success") {
      if (!outcomeClass) return null;
      return { querySelectorAll: () => [{ classList: [outcomeClass], textContent: outcomeText }] };
    }
    if (selector === ".dice-formula") return { textContent: formula };
    return null;
  },
});

test("rendered outcome is read from PF2e's degree-of-success element", () => {
  assert.deepEqual(renderedOutcome(fakeHtml({ outcomeClass: "criticalSuccess", outcomeText: "Critical Hit" })), {
    outcome: "criticalSuccess",
    label: "Critical Hit",
  });
});
test("no rendered outcome means no outcome (PF2e hid it)", () => {
  assert.deepEqual(renderedOutcome(fakeHtml()), { outcome: null, label: null });
});
test("a masked PF2e formula is detected", () => {
  assert.equal(formulaIsHidden(fakeHtml({ formula: "1d20 + ??" })), true);
  assert.equal(formulaIsHidden(fakeHtml()), false);
});
test("headline and own-roll aids are client settings players can turn off", () => {
  const settings = source("scripts/settings.js");
  assert.match(settings, /ROLL_RESULT_HEADLINE[\s\S]*?scope: "client"[\s\S]*?restricted: false/);
  assert.match(settings, /HIGHLIGHT_OWN_ROLLS[\s\S]*?scope: "client"[\s\S]*?restricted: false/);
});
test("headline is presentation-only (no mechanics or document writes)", () => {
  assert.doesNotMatch(source("scripts/roll-result-headline.js"), /\.update\(|setFlag\(|applyDamage|ChatMessage\.create/);
});
