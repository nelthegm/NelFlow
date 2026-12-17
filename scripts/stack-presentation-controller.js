import {
  COMPACT_STACK_MODES,
  MODULE_ID,
  SETTINGS,
  STACK_DEFAULT_STATES,
} from "./constants.js";
import { logger } from "./logger.js";
import { getSetting } from "./settings.js";

const MAX_RENDER_ATTEMPTS = 18;

/**
 * A stack counts as "live" while its newest Strike row is this recent. Phase
 * initiative systems such as NelTempo run combat with `turn: null`, so there
 * is often no native active combatant to match; recency is the durable signal
 * that a row update belongs to play happening now rather than to history.
 */
export const FOLLOW_WINDOW_MS = 10 * 60 * 1000;

export function newestRowTimestamp(stack) {
  let newest = null;
  for (const row of stack?.rows ?? []) {
    const value = Number(row?.attackCreatedAt);
    if (Number.isFinite(value) && (newest === null || value > newest)) newest = value;
  }
  return newest;
}

export function isLiveStack(stack, { now = Date.now(), windowMs = FOLLOW_WINDOW_MS } = {}) {
  if (!stack?.rows?.length) return false;
  const newest = newestRowTimestamp(stack);
  if (newest === null || !Number.isFinite(now)) return false;
  // Clock skew can place a fresh row slightly in the future; that is still live.
  return now - newest <= windowMs;
}

function serverNow() {
  const time = globalThis.game?.time?.serverTime;
  return Number.isFinite(time) ? time : Date.now();
}

export function stackRenderRevision(stack) {
  const source = JSON.stringify({ updatedAt: stack?.updatedAt ?? null, rows: stack?.rows ?? [] });
  let hash = 0x811c9dc5;
  for (const character of source) {
    hash ^= character.codePointAt(0);
    hash = Math.imul(hash, 0x01000193);
  }
  return `${stack?.updatedAt ?? ""}:${(hash >>> 0).toString(36)}`;
}

export function defaultStackExpanded(value) {
  return value !== STACK_DEFAULT_STATES.COLLAPSED;
}

export function hasStackRowProjectionChange(changed = {}) {
  const stack = changed?.flags?.[MODULE_ID]?.stack;
  if (stack && (Object.hasOwn(stack, "rows") || Object.hasOwn(stack, "updatedAt"))) return true;
  return Object.keys(changed).some((key) =>
    key === `flags.${MODULE_ID}.stack` ||
    key.startsWith(`flags.${MODULE_ID}.stack.rows`) ||
    key === `flags.${MODULE_ID}.stack.updatedAt`,
  );
}

export function isActiveCombatStack(stack, combat) {
  const identity = stack?.identity;
  if (stack?.kind !== "combat-turn" || !combat?.started || !identity) return false;
  if (
    identity.combatId !== combat.id ||
    identity.round !== combat.round ||
    identity.combatantId !== combat.combatant?.id
  ) {
    return false;
  }
  const marker = combat.getFlag?.(MODULE_ID, "turnMarker");
  return Boolean(marker?.markerId && marker.markerId === identity.turnMarkerId);
}

function chatRoots(chat) {
  return [chat?.element, chat?.popout?.element].filter((root, index, roots) =>
    root && roots.indexOf(root) === index,
  );
}

export function repositionRenderedStack({ documentRef, chat, messageId, revision }) {
  const roots = chatRoots(chat);
  const nodes = Array.from(documentRef?.querySelectorAll?.("[data-nelflow-stack-id]") ?? []).filter((node) =>
    node.dataset?.nelflowStackId === messageId &&
    node.dataset?.nelflowStackRevision === revision &&
    roots.some((root) => root.contains?.(node)),
  );
  for (const node of nodes) node.parentElement?.append(node);
  return nodes.length;
}

/**
 * When the chat sidebar is collapsed (or another sidebar tab is open), Foundry
 * shows new messages as short-lived notifications and never re-announces an
 * updated one. Bring the updated stack back into that feed so viewers who are
 * not looking at the chat log still see the newest Strike.
 */
export function refreshStackNotification({ chat, documentRef, message, existing = null }) {
  if (typeof chat?._shouldShowNotifications !== "function" || !chat._shouldShowNotifications()) {
    return "skipped";
  }
  const container = documentRef?.querySelector?.("#chat-notifications .chat-log");
  if (!container) return "unavailable";
  const current = Array.from(container.querySelectorAll?.(".message[data-message-id]") ?? []).filter(
    (node) => node.dataset?.messageId === message.id,
  );
  const alive = current.find((node) => !node.classList?.contains("deleting")) ?? null;
  // A notification already fading out would shadow the new one's reveal lookup.
  for (const node of current) if (node !== alive) node.remove?.();
  if (alive) {
    container.append(alive);
    alive._lifeSpan = 0;
    return "moved";
  }
  if (typeof chat.notify !== "function") return "unavailable";
  chat.notify(message, { existing, newMessage: true });
  return "posted";
}

export function createStackPresentationController({
  settings = getSetting,
  combat = () => globalThis.game?.combat,
  chat = () => globalThis.ui?.chat,
  documentRef = () => globalThis.document,
  scheduleFrame = (callback) => globalThis.requestAnimationFrame(callback),
  debug = (message, data) => logger.debug(message, data),
  localize = (key) => globalThis.game?.i18n?.localize?.(key) ?? key,
  now = serverNow,
} = {}) {
  const expandedOverrides = new Map();
  const pendingFollows = new Map();

  function expandedFor(messageId) {
    if (expandedOverrides.has(messageId)) return expandedOverrides.get(messageId);
    return defaultStackExpanded(settings(SETTINGS.STACK_DEFAULT_STATE));
  }

  function applyDisclosure(view, expanded) {
    view.article.classList.toggle("nelflow-stack--collapsed", !expanded);
    view.rows.hidden = !expanded;
    view.button.setAttribute("aria-expanded", String(expanded));
    view.button.setAttribute(
      "aria-label",
      localize(
        expanded ? "Nelflow.Stack.CollapseAria" : "Nelflow.Stack.ExpandAria",
      ),
    );
    view.chevron.className = `fa-solid ${expanded ? "fa-chevron-up" : "fa-chevron-down"}`;
  }

  function enhanceDisclosure(view) {
    let expanded = expandedFor(view.messageId);
    applyDisclosure(view, expanded);
    view.button.addEventListener("click", () => {
      expanded = !expanded;
      expandedOverrides.set(view.messageId, expanded);
      applyDisclosure(view, expanded);
    });
  }

  function failOpen(stage, messageId, error) {
    debug(`Active stack ${stage} failed open`, {
      messageId, reason: error instanceof Error ? error.message : String(error),
    });
  }

  function followWhenRendered(message, revision, { scroll = true } = {}, attempt = 0) {
    const messageId = message.id;
    if (pendingFollows.get(messageId) !== revision) return;
    const chatLog = chat();
    const doc = documentRef();
    const count = repositionRenderedStack({
      documentRef: doc, chat: chatLog, messageId, revision,
    });
    if (!count && attempt < MAX_RENDER_ATTEMPTS) {
      scheduleFrame(() => followWhenRendered(message, revision, { scroll }, attempt + 1));
      return;
    }
    pendingFollows.delete(messageId);
    if (!count) {
      debug("Active stack follow skipped because its rendered node was unavailable", { messageId });
      return;
    }
    if (scroll) {
      try {
        Promise.resolve(chatLog?.scrollBottom?.({
          popout: true,
          waitImages: true,
          scrollOptions: { behavior: "smooth", block: "end" },
        })).catch((error) => failOpen("scroll", messageId, error));
      } catch (error) {
        failOpen("scroll", messageId, error);
      }
    }
    try {
      const existing = Array.from(chatLog?.element?.querySelectorAll?.("[data-nelflow-stack-id]") ?? [])
        .find((node) => node.dataset?.nelflowStackId === messageId) ?? null;
      refreshStackNotification({ chat: chatLog, documentRef: doc, message, existing });
    } catch (error) {
      failOpen("notification", messageId, error);
    }
  }

  function isFollowable(stack) {
    if (!stack?.rows?.length) return false;
    return isActiveCombatStack(stack, combat()) || isLiveStack(stack, { now: now() });
  }

  function handleChatMessageUpdate(message, changed) {
    try {
      if (!hasStackRowProjectionChange(changed)) return false;
      if (settings(SETTINGS.COMPACT_TURN_STACKS) !== COMPACT_STACK_MODES.NPC_STRIKES) return false;
      if (!settings(SETTINGS.KEEP_ACTIVE_STACK_AT_BOTTOM)) return false;
      if (message?.visible === false || message?.isContentVisible === false) return false;
      const stack = message?.getFlag?.(MODULE_ID, "stack");
      if (!isFollowable(stack)) return false;
      const revision = stackRenderRevision(stack);
      // Mirror Foundry's own rule for new messages: keep a viewer who has
      // scrolled up to read history where they are, unless they authored it.
      const scroll = chat()?.isAtBottom !== false || message?.isAuthor === true;
      pendingFollows.set(message.id, revision);
      scheduleFrame(() => followWhenRendered(message, revision, { scroll }));
      return true;
    } catch (error) {
      debug("Active stack follow failed open", {
        messageId: message?.id, reason: error instanceof Error ? error.message : String(error),
      });
      return false;
    }
  }

  return {
    enhanceDisclosure,
    expandedFor,
    forget(messageId) {
      expandedOverrides.delete(messageId);
      pendingFollows.delete(messageId);
    },
    handleChatMessageUpdate,
  };
}

export const StackPresentationController = createStackPresentationController();
