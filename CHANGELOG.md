# Changelog

## 0.14.25

- In a Strike at several targets, rules that change a degree of success by its
  margin now count for every target, not only the first
- Rule modules can change the result for each target: the hook
  `nelflow.targetDegree` passes `{ actor, item, originUuid, target, adjustments }`,
  and they push PF2e degree adjustments onto `adjustments`. NelRules uses it for
  Height Advantage

## 0.14.24

- Fix a player's second or third Strike in a turn staying at "waiting for
  damage" when its damage is rolled from PF2e's character sheet. That roll does
  not state its multiple attack penalty, so it was read as the first attack's
  damage and matched nothing. It now matches the only Strike still waiting for
  it. With several waiting, nothing changes
- Add `game.nelflow.integrations.playerStrike.damageRequested(attackMessage,
  { critical })` for modules with their own Damage button, such as NelAction's
  bar. It links the next damage roll to that exact attack, like a click on the
  chat card

## 0.14.23

- Fix compact NPC Strike stacks staying at their first position in chat when
  combat runs with no native active combatant (NelTempo / phase initiative sets
  `turn: null`). A stack now follows to the bottom whenever its newest row is
  less than 10 minutes old; the existing active-turn check still applies too
- Scroll only viewers who are already at the bottom (or authored the stack),
  matching Foundry's rule for new messages; viewers reading history stay put
- With the chat sidebar collapsed, re-announce an updated stack in Foundry's
  chat notifications (move and restart an open one, or post a fresh one), so
  an NPC's second and later Strikes are no longer invisible to those players
- Show players the real target name in stack rows ("→ Baelor") whenever PF2e
  Token Name Visibility lets them see it; hidden enemy names stay "Target".
  Fix `playersCanSeeName` being read from a canvas placeable instead of its
  document. Remove the raw token UUID tooltip on GM target names
- Color-code compact row outcomes (Critical Hit / Hit / Miss / Critical Miss)
- Add **Roll Result Headline** (client, default on): one bold line on PF2e
  check cards with the natural d20, modifier, total, and outcome, e.g.
  `16 + 19 = 35 · CRITICAL HIT`. Reads the outcome from PF2e's own rendered
  card and omits the die and modifier when PF2e masks the formula, so it never
  shows more than the native card
- Add **Highlight My Rolls** (client, default on, players only): a gold edge on
  roll cards the viewer made or whose actor they own
- No mechanics, flags, protocols, or stored message content changed

## 0.14.22

- Defer Strike auto-apply when Raise a Shield is active so PF2e's native
  damage-card Shield Block toggle and Apply Damage remain interactive
- Keep the NelFlow stack pending (`awaiting-mitigation`) until PF2e settles
  the application; then account for HP / Temp HP / Stamina and finalize once
- While mitigation is pending, keep linked native damage cards visible; restore
  stack-first hide after settlement so NPC presentation stays stack-canonical
- Remove the DialogV2 / socket Shield Block replacement that could hang stacks
  and hide the required native controls

## 0.14.21

- Account for Temporary HP and Stamina (when the PF2e Stamina variant is
  enabled) in applied-damage totals and breakdowns
- Keep ordinary HP loss as an explicit component; `totalApplied` is the sum of
  HP + Temp HP + Stamina losses observed after PF2e application
- Present `Applied X Damage` with a concise resource breakdown only when Temp
  HP or Stamina participated
- Persist `resourceLoss` on transactions for reload reconstruction; Undo still
  restores snapshotted resources (now including Stamina when recorded)
- Add optional `resourceLoss` / `totalAppliedDamage` on `nelflow.damageApplied`
  without changing protocol 1
- Preserve PC native cards, NPC stacks, Shield Block, spell-attack auto-apply,
  and existing presentation protocols

## 0.14.20

- Present single-target spell attacks (for example Ray of Frost) on PF2e's native
  attack and damage cards, matching character Strike readability
- Stop collapsing spell-attack rolls into Strike-shaped "Unknown Strike" compact
  summaries; compact summaries now prefer `actionName` when `strikeName` is absent
- Augment only the exact native damage host with Applied / Undo status after
  auto-apply; capture optional attack-time target name on the spell-attack snapshot
- Preserve spell-attack auto-apply mechanics, Undo, presentation protocol 1, and
  existing Strike / stack / Toolbelt behavior

## 0.14.19

- Default viewer-authorized compact Strike Results controls to Expanded
- Add client-scoped **Default Strike Results State**, independent from whole
  stack disclosure and defaulting to Expanded
- Preserve explicit local expanded/collapsed Results overrides across ordinary
  rerenders, appended rows, and stack-follow DOM reparenting
- Keep Results state entirely client-local with no ChatMessage flags, updates,
  broadcasts, schema changes, or mechanics changes

## 0.14.18

- Separate compact NPC Strike attack outcomes/totals from structured damage and
  application state
- Read the displayed attack total only from the exact authorized native attack
  roll; omit it when unavailable rather than reconstructing it
- Omit synthetic damage lines and controls when no exact native damage record
  exists
- Replace Attack, Damage, and Undo row text controls with localized,
  keyboard-operable Font Awesome icon buttons in one compact row
- Preserve Results disclosure, stack follow/collapse, Riders, Actions, privacy,
  native messages, guarded Undo, mechanics, and integration protocols

## 0.14.17

- Repair compact NPC Strike stack grouping so same-activation Strikes append to
  one parent stack
- Make durable turn markers ignore Combat `modifiedTime` and turn-index-only
  drift (NelTempo / Dynamic Initiative safe)
- Keep activation separation when round or active combatant changes
- Preserve stack-follow, mechanics, Undo, and presentation protocols

## 0.14.16

- Prompt for Shield Block before Strike auto-apply when the target has Raise a
  Shield active (`system.attributes.shield.raised`)
- Ask the token's controlling user (player owner or GM); pass PF2e's native
  `shieldBlockRequest` so hardness and shield HP stay authoritative
- Covers PC, NPC, and multi-target Strike auto-apply; spell attacks and save
  damage are not prompted
- Add world setting **Prompt Shield Block on Strike Auto-Apply** (default on);
  timeout applies without blocking
- Preserve Undo HP/temp-only restore; Undo still does not restore shield HP

## 0.14.15

- Keep the current combat turn's compact NPC Strike stack at the bottom after
  legitimate live row updates by reparenting only its exact rendered DOM node
- Add client-scoped **Keep Active Turn Stack at Bottom** and **Default Turn
  Stack State** settings, defaulting to enabled and Expanded
- Add an accessible compact heading disclosure with attacker, row count,
  chevron, and authorized Results retained while collapsed
- Preserve local disclosure state across live stack rerenders without flags or
  broadcasts; do not reorder history during reload hydration
- Preserve all mechanics, native messages, privacy, Undo, Toolbelt, NelCine,
  NelZones, and presentation protocol versions

## 0.14.14

- Audit official PF2e Toolbelt 3.54.0 and 3.54.1 source tags and confirm the
  durable Target Helper schema/save/reroll/application lifecycle is unchanged
- Extend the strict supported Target Helper range from `3.52.0–3.54.0` to
  `3.52.0–3.54.1`; keep 3.54.2+ unsupported
- Add explicit 3.54.1 durable fixtures and focused compatibility coverage
- Expose supported range, Target Helper availability, and
  `3.54.1-audited` schema diagnostics
- Preserve basic-save protocol 3, Strike protocol 4, spell-attack protocol 1,
  healing protocol 1, NelCine, NelZones, Undo, PF2e IWR, and existing
  spell-attack runtime repairs

## 0.14.13

- Auto-apply exact native DamageRolls for interactive single-target PF2e spell
  attacks (for example Ray of Frost) to the attack-time target token
- Fail open on zero/multi targets, misses, and ambiguous overlapping casts
- Reuse PF2e IWR application, HP/temp snapshots, `nelflow.damageApplied`, and
  guarded Undo
- Add presentation-neutral `spellAttackPresentation` protocol **1**
  (`damageRolled` + `damageApplied`); no NelTactics changes in this release
- Preserve Strike protocol 4, basic-save protocol 3, and healing protocol 1

## 0.14.12

- Add presentation-neutral healing feed `nelflow.healingAppliedPresentation`
- Expose `game.nelflow.integrations.healingPresentation` protocol **1** (applied-only)
- Report actual normal HP restored from PF2e `damage-taken` AppliedDamageFlag
  (`isHealing` + `system.attributes.hp.value` deltas); overheal naturally capped
- Do **not** advertise pre-application ownership (native PF2e owns chat healing apply)
- Exclude temp-HP grants, manual HP edits, Undo, and arbitrary Actor updates
- Preserve Strike protocol 4, basic-save protocol 3, and `nelflow.damageApplied`

## 0.14.11

- Add presentation-neutral Strike post-application hook
  `nelflow.strikeDamageAppliedPresentation`
- Bump `strikePresentation` protocol 3 → 4
- Report actual target normal plus temporary HP loss from pre/post application
  snapshots after PF2e IWR handling; keep Stage 2 rolled totals unchanged
- Preserve basic-save protocol 3, `nelflow.damageApplied`, Undo, NelZones, and
  native floating text

## 0.14.10

- Add presentation-neutral basic-save ownership reservation hook
  `nelflow.basicSaveTargetDamageApplyingPresentation`
- Bump `basicSavePresentation` protocol 2 → 3
- Emit immediately before PF2e `applyDamage` after validation; preserve applied
  stage semantics
- Preserve Toolbelt/Strike/NelCine/Undo/damageApplied

## 0.14.9

- Extend `game.nelflow.integrations.basicSavePresentation` to protocol 2 while
  preserving protocol-1 `targetResolvedHook` semantics
- Add GM-local `nelflow.basicSaveTargetDamageAppliedPresentation` after each
  exact supported Toolbelt target application
- Report actual target normal plus temporary HP loss from durable before/after
  snapshots after PF2e save/IWR handling; never substitute the shared base roll
- Emit conclusive zero for existing critical-success/no-damage and IWR-to-zero
  results without creating a mechanics application path
- Add deterministic per-target damage identities and a dedicated exactly-once
  registry independent from save results, HP, Undo, NelCine, and Strike feeds
- Preserve Toolbelt, NelCine, NelZones, `nelflow.damageApplied`, native PF2e
  floating text, Undo, and Strike protocol 3 behavior

## 0.14.8

- Officially support PF2e Toolbelt **3.54.0** Target Helper (inclusive ceiling
  `3.52.0–3.54.0`) after confirming durable save/result schema compatibility
- Register presentation-neutral Strike and basic-save integration APIs at
  Foundry `init` so Toolbelt unsupported status / async ready cannot race
  NelTactics capability probes
- Enrich `getBasicSavePresentationStatus()` with `toolbeltVersion`,
  `toolbeltSupported`, and `producerAvailable`
- Preserve fail-open Toolbelt automation when versions remain unverified

## 0.14.7

- Add presentation-neutral basic-save target result feed
  `nelflow.basicSaveTargetResolvedPresentation` (protocol 1)
- Emit once per Toolbelt target as soon as the save result is READY — before HP
  application, NelCine, or batch completion
- Lift authoritative Toolbelt fields only (`die`, `value`, `modifiers`,
  `success`, `dc`); never fabricate natural/modifier/degree
- Expose `game.nelflow.integrations.basicSavePresentation` and feed watchers
- Do not advertise NelCine `nelflow.basicSaveBatchResolved` as presentation-neutral
- Preserve Toolbelt save execution, HP timing, Undo, NelCine, and Strike feeds

## 0.14.6

- Add Stage 2 presentation-neutral feed `nelflow.strikeDamageRolledPresentation`
  (protocol 3) when an exact native Strike DamageRoll is correlated
- Emit before HP application / IWR verification; `damage.total` is rolled damage
- Preserve Stage 1 attack and Stage 3 resolved hooks; shared transactionId
- Preserve native PC cards, NelCine, and `nelflow.damageApplied` semantics

## 0.14.5

- Add Stage 1 presentation-neutral attack feed
  `nelflow.strikeAttackResolvedPresentation` (immediate attack check)
- Keep Stage 2 `nelflow.strikeResolvedPresentation` for damage/final results
- Bump `game.nelflow.integrations.strikePresentation` to protocol 2 with
  `attackHook` / `resolvedHook` / `stages`
- Share one deterministic `transactionId` across both stages
- Emit PC attack-stage events before Damage is clicked (including misses)
- Preserve native PC cards, NelCine paths, NPC stacks, and `nelflow.damageApplied`

## 0.14.4

- Add presentation-neutral resolved Strike feed `nelflow.strikeResolvedPresentation`
  (protocol 1) for optional battlefield consumers such as NelTactics
- Expose `game.nelflow.integrations.strikePresentation` and concise feed watchers
- Keep `nelflow.strikeResolved` as the NelCine-specific delivery path
- Preserve 0.14.3 native character Strike cards, NPC stacks, and
  `nelflow.damageApplied` semantics

## 0.14.3

- Keep ordinary single-target character Strike attack and damage cards fully
  native to PF2e, including native Damage/Critical Damage controls and card content
- Add only one privacy-aware application/guarded-Undo footer to the exact native
  damage card after Nelflow silently correlates and applies damage
- Preserve compact NPC stacks and the existing shared-roll multi-target character
  summary exception
- Preserve exact correlation, IWR, application proof, reload recovery, NelCine,
  NelZones, Toolbelt, riders, actions, effects, healing, and defeated integrations

## 0.14.2

- Emit versioned `nelflow.damageApplied` after exact DamageRoll → damage-taken
  correlation on NelFlow-owned applications
- Payload carries pre-IWR `immediateDamageTypes` plus authoritative AppliedDamageFlag
  subset — never fabricated post-IWR typed amounts
- Optional for consumers (e.g. NelZones); NelFlow remains standalone

## 0.14.1

- Preserve authoritative PF2e Strike riders (critical specialization, conditions,
  saves, persistent effects) in compact stacks from `flags.pf2e.context.notes`
- Auto-expand Riders on critical hits; Open Details recovers native controls
- Compact supported action results with structured target names and IMMUNE
  presentation when authoritative; preserve Workbench apply-effects via Details
- Diagnostics: `game.nelflow.integrations.strikeRiders` and action presentation helpers
- Presentation only — no new damage/condition/effect application engines

## 0.14.0

- Added NelCine NPC Defeated presentation bridge (battlefield marker only)
- Authoritative boundary: Combatant `defeated` false → true via `updateCombatant`
- NPC-only, active-combat Combatant required; out-of-combat HP edits ignored
- Exact NelFlow lethal-application cause correlation (Strike / save / damage)
- Setting: `nelcineDefeatedCinematics` (default On)
- Diagnostics: `game.nelflow.integrations.nelcineDefeated`
- Preserved Strike impact sync, save-batch, actions, healing, effects, Toolbelt, Undo

## 0.13.0

- Added NelCine combat actionResult bridge for Trip, Grapple, Shove, Reposition,
  Disarm, Demoralize, Feint, and Escape
- Detect actions via authoritative `action:<slug>` check options only
- Setting: `nelcineActionCinematics` (default On)
- Presentation-only condition correlation to avoid duplicate child cinematics
- Preserved healing, condition, effect, Strike, save-batch, Toolbelt, and Undo

## 0.12.0

- Added explicit beneficial/harmful PF2e Effect Item presentation through NelCine
- Classification via transaction override, `flags.nelflow.nelcineEffectKind`, or
  reviewed sourceId/slug registry (never name/description guessing)
- Setting: `nelcineGenericEffectCinematics` (default On), gated by master effects
- CREATE presentations only; routine effect expiration/removal suppressed
- Shared transaction IDs when PF2e origin evidence allows NelCine coalescing
- Preserved healing, condition, Strike, save-batch, Toolbelt, and Undo behavior

## 0.11.0

- Added NelCine healing and condition presentation bridge (presentation only)
- Actual HP gain from PF2e appliedDamage deltas; overheal shows recovered HP
- Suppress routine zero-heal and valued condition decrement cinematics
- Condition-remove only when the condition document is actually deleted
- Settings: `nelcineEffectCinematics`, `nelcineHealingCinematics`,
  `nelcineConditionCinematics` (defaults On)
- Diagnostics and preview helpers under `game.nelflow.integrations.nelcineEffects`
  and `game.nelflow.dev`
- Preserved Strike, save-batch, Toolbelt, Undo, and compact-stack behavior

## 0.10.0

- Added optional Synchronize Basic-Save Damage with NelCine Impacts
- Prepared Toolbelt multi-target basic-save applications before HP mutation
- Committed each target when NelCine emits `nelcine.saveBatchImpact`
- Suppressed ordinary `nelflow.basicSaveBatchResolved` for synchronized batches
- Preserved immediate mechanics when sync is off or ineligible
- Legacy basic-save resolver remains immediate (not impact-sync eligible)
- Guarded Toolbelt HP controls while awaiting cinematic impact
- Fail-open reload recovery for interrupted prepared rows

## 0.9.2

- Restored actionable Damage / Critical Damage controls on PC Strike chat cards
- Canonical waiting presentation shows attack result without requiring Results
- Native attack cards fail open when an equivalent continuation control is missing
- Damage actions delegate to the exact native PF2e `strike-damage` control
- Preserved 0.9.x NelCine Strike delivery, impact-sync, and save-batch bridges
- Preserved NPC autoroll, multi-target, application, Undo, and privacy behavior

## 0.9.1

- Restored automatic NelCine presentation for supported real Strikes
- Separated ordinary Strike cinematics from optional impact-synchronized damage
- Added exactly-once Strike presentation delivery
- Added structurally verified Toolbelt 3.53.1 compatibility
- Repaired damage-claim static ordering validation
- Corrected stale 0.7.0 release and installation documentation
- Added installable versioned release packaging
- Preserved existing mechanics and Undo behavior

## 0.9.0

- Added optional NelCine multi-target basic-save batch integration
- Added one-batch-per-effect aggregation
- Added stable batch and per-target result identifiers
- Added one shared damage-roll presentation payload
- Added authoritative per-target applied totals and outcomes
- Added exactly-once batch emission
- Preserved existing damage timing and per-target Undo
- Preserved Toolbelt, Workbench, and chat-stack behavior

## 0.8.0

- Added optional NelCine impact commit bridge for single-target NPC Strikes
- Preserved immediate damage application when NelCine is unavailable
