# Nelflow 0.14.23 Runtime Test Plan — Chat Flow and Roll Readability

Use Foundry V14, supported PF2e 8.x, Nelflow 0.14.23. Static tests must be green.
Run with one GM client and one player client (a second browser origin works).

## TEST 1 — NELTEMPO STACK FOLLOW
Start combat with NelTempo (`turn: null`), enter the enemy phase.
NPC A Strikes, NPC B Strikes, a PC rolls something, NPC A Strikes again.
Expected:
- NPC A's stack gains a row and moves below NPC B's stack and the PC roll
- GM and player logs both show it last
- no duplicate stack message; message ID and flags unchanged

## TEST 2 — STANDARD COMBAT TRACKER
Repeat TEST 1 with Foundry's normal turn order (active combatant set).
Expected: same follow behavior as TEST 1.

## TEST 3 — VIEWER SCROLLED UP
Player scrolls up into history; GM adds a row to the active stack.
Expected: the stack moves to the end, but the player's scroll position is not
yanked to the bottom. The GM (stack author) is scrolled.

## TEST 4 — HISTORICAL STACKS
Reload both clients. Then Undo a row older than 10 minutes.
Expected: reload does not reorder history; the old stack is not moved.

## TEST 5 — COLLAPSED SIDEBAR NOTIFICATIONS
Player collapses the chat sidebar. NPC Strikes twice in one activation.
Expected:
- both Strikes surface the stack in chat notifications
- the hidden native attack card never shows as a notification
- the notification fades on Foundry's normal timer

## TEST 6 — TARGET NAMES FOR PLAYERS
NPC Strikes a PC, then a hidden-name NPC (PF2e Token Name Visibility on).
Expected: player sees "→ <PC name>" for the PC and "→ Target" for the hidden NPC.
GM sees all names and no raw UUID tooltip.

## TEST 7 — ROLL RESULT HEADLINE
Player rolls a Strike with a target, a save without a DC, and a skill check.
Expected:
- Strike: `d20 N + mod = total · OUTCOME` under the action title
- no-DC save: die, modifier, and total; no outcome
- another player's or NPC's masked roll (`1d20 + ??`): total and outcome only
- natural 20 / natural 1 die chip is highlighted
- turning the setting off removes headlines after the chat re-renders

## TEST 8 — HIGHLIGHT MY ROLLS
Expected: the player's own roll cards show a gold edge; other cards do not; the
GM sees no highlight. Turning the setting off removes it.

## TEST 9 — REGRESSION
NPC hit with auto-apply and Undo, PC Strike native cards with Applied footer,
Shield Block deferral, spell attack auto-apply, Toolbelt basic saves.
Expected: unchanged from 0.14.22.
