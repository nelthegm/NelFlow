# NelFlow 0.14.23

## Chat flow and roll readability

Keeps the newest combat results where players are looking, and makes every
check card readable at a glance. Presentation only: no mechanics, flags,
protocols, or stored message content change.

### Live Strike stacks stay at the bottom (NelTempo fix)

A compact NPC Strike stack is one chat message that NelFlow edits in place as
the same NPC attacks again. Foundry never moves an edited message, so the stack
stayed where its first Strike was posted. The 0.14.15 follow feature only ran
when the combat had a native active combatant, and NelTempo / phase initiative
runs combat with `turn: null`, so it never fired.

- A stack now follows to the bottom whenever its newest row is under
  10 minutes old (the original active-turn check still applies too).
  Historical stacks, reloads, and old Undo clicks do not reorder chat.
- The chat scrolls only for viewers already at the bottom, or for the stack's
  author, matching Foundry's own rule for new messages.
- With the chat sidebar collapsed, Foundry shows chat as short-lived
  notifications and never re-announces an edited message, so players saw
  nothing for an NPC's second and later Strikes. The updated stack now returns
  to the notification feed (an open one moves last and restarts its timer;
  otherwise a fresh one is posted).

### Players see who was attacked

Stack rows showed players "→ Target" even when the target was a party member.
Rows now show the real name ("→ Baelor") whenever PF2e **Token Name
Visibility** lets that viewer see it; hidden enemy names stay "Target".
`playersCanSeeName` is now read from the token document rather than a canvas
placeable. Row outcomes are color-coded (Critical Hit, Hit, Miss,
Critical Miss).

### Roll Result Headline (new client setting, default on)

PF2e attack, save, skill, perception, flat, initiative, and counteract check
cards get one bold line under the action title:

```text
[d20 16] + 19 = 35                    CRITICAL HIT
```

- The outcome is read from PF2e's own rendered degree-of-success element, so
  it appears only when PF2e already shows it to that viewer.
- When PF2e masks the formula (`1d20 + ??`), the natural die and modifier are
  omitted and only the total and outcome show.
- Natural 20 and natural 1 are highlighted.

### Highlight My Rolls (new client setting, default on)

Players' own roll cards (authored by them, or by an actor they own) get a gold
edge so they are easy to find in a busy log. No effect for the GM.

### Settings

| Setting | Scope | Default |
| --- | --- | --- |
| Roll Result Headline | client | On |
| Highlight My Rolls | client | On |
| Keep Active Turn Stack at Bottom (now NelTempo-aware) | client | On |
