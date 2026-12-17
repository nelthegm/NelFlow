# Nelflow

Nelflow is an experimental Foundry VTT module for PF2e NPC Strike workflows.
Nelflow **0.14.23** keeps live compact NPC Strike stacks at the bottom of chat
under phase initiative such as NelTempo (and back in chat notifications when the
sidebar is collapsed), shows players PF2e-visible target names in stack rows,
and adds a client **Roll Result Headline** and **Highlight My Rolls** so players
can read their dice at a glance.
Nelflow **0.14.22** preserves PF2e Shield Block on the native damage card while
deferring Strike auto-apply, then settles HP / Temp HP / Stamina accounting into
the canonical stack once. **0.14.21** accounts for Temporary HP and Stamina in
applied-damage totals and breakdowns while preserving ordinary HP as a separate
component.
Nelflow **0.14.20** presents single-target spell attacks on native PF2e attack and
damage cards (no more "Unknown Strike" compact summaries) while keeping auto-apply
and Applied/Undo on the damage host.
Nelflow **0.14.19** shows viewer-authorized compact Strike result controls by
default and adds an independent client preference for their initial disclosure.
Nelflow **0.14.18** separates authoritative attack results from structured
damage/application results in compact NPC Strike rows and replaces row text
controls with accessible exact-record icons. Nelflow **0.14.17** repairs compact
NPC Strike stack grouping so multiple
Strikes from the same attacker in one logical combat activation append to a
single parent stack (stable under NelTempo / Dynamic Initiative Combat updates).
Nelflow **0.14.16** introduced Shield Block awareness before Strike auto-apply;
**0.14.22** repairs that path to defer to PF2e's native damage-card Shield Block
toggle and Apply Damage (PC, NPC, and multi-target Strikes; not spell attacks or
saves).
Nelflow **0.14.15** adds client-only follow and disclosure controls for compact
NPC Strike stacks. A live update to the current turn's stack can move that exact
rendered card to the bottom of chat, and each viewer may default stacks to
expanded or collapsed without changing the durable message or its flags.
Nelflow **0.14.14** restores the existing Target Helper integration for audited
PF2e Toolbelt **3.54.1**. The durable save/result schema and message-update
lifecycle are unchanged from 3.54.0; the supported range is narrowly extended
to **3.52.0–3.54.1**, while 3.54.2+ remains unsupported. Basic-save protocol 3,
the active spell-attack repairs, and all existing mechanics remain unchanged.
Nelflow **0.14.13** auto-applies exact native DamageRolls for interactive
single-target PF2e spell attacks (for example Ray of Frost) to the attack-time
target, with fail-open ambiguity policy and presentation-neutral
`spellAttackPresentation` protocol 1 (`damageRolled` / `damageApplied`).
NelTactics is not modified in 0.14.13.
Nelflow **0.14.12** adds presentation-neutral
`nelflow.healingAppliedPresentation` — actual normal HP restored from PF2e
`damage-taken` AppliedDamageFlag healing applications (overheal capped;
applied-only protocol; no pre-application ownership claim).
Nelflow **0.14.11** extends Strike presentation to protocol 4 with
`nelflow.strikeDamageAppliedPresentation` — actual target normal plus temporary
HP loss after PF2e application (weakness/resistance/immunity/temp HP), while
Stage 2 `damageRolled` remains the pre-IWR rolled DamageRoll total.
Nelflow **0.14.10** extends basic-save presentation to protocol 3 with
`nelflow.basicSaveTargetDamageApplyingPresentation` — a GM-local ownership
reservation emitted immediately before PF2e `applyDamage` for real applications.
Nelflow **0.14.9** added protocol 2
`nelflow.basicSaveTargetDamageAppliedPresentation` for actual per-target
normal plus temporary HP loss after PF2e save/IWR handling. Nelflow **0.14.8**
added official PF2e Toolbelt **3.54.0** Target Helper
compatibility and registers presentation-neutral Strike / basic-save integration
APIs at Foundry `init` so Toolbelt version gates cannot race or suppress them.
Nelflow **0.14.7** added a presentation-neutral basic-save target result feed:
`nelflow.basicSaveTargetResolvedPresentation` as soon as Toolbelt records an
authoritative per-target save (before HP / NelCine / batch completion).
NelTactics is optional.
Nelflow **0.14.6** added Stage 2 of the presentation-neutral Strike feed:
`nelflow.strikeDamageRolledPresentation` when an exact native DamageRoll exists
(before HP application; rolled total, not post-IWR HP loss), protocol 3 via
`game.nelflow.integrations.strikePresentation`.
Nelflow **0.14.5** added Stage 1 `nelflow.strikeAttackResolvedPresentation`.
Nelflow **0.14.4** introduced the resolved-stage feed.
Nelflow **0.14.3** keeps ordinary player-character Strike attack and damage
presentation fully native to PF2e. Nelflow silently correlates and applies the
exact native damage roll, then adds only a small application/guarded-Undo footer
to that native damage card. NPC Strikes retain Nelflow's compact stacks.
Nelflow **0.14.2** introduced the versioned post-application `nelflow.damageApplied`
integration event that pairs an exact DamageRoll with its uniquely captured
PF2e `damage-taken` result (pre-IWR type presence only — never fabricated
post-IWR typed amounts). Optional consumers such as NelZones may use this for
conservative single-type fire/cold reactions. Nelflow **0.14.1** preserves
authoritative Strike riders and compact action/immunity results so critical
specializations and related follow-ups stay visible after chat compaction.
Nelflow **0.14.0** bridges NPC combat defeat to NelCine Defeated battlefield
markers after mechanics.

Nelflow 0.9.0 added optional NelCine multi-target basic-save batch presentation
after existing save mechanics. Nelflow 0.8.0 added optional NelCine impact-sync
for single-target NPC Strike HP timing.

```text
[Foundry speaker: Stone Giant]
Stone Giant                                  Results (5)
Greatclub → Vincent
Hit · 31
Damage · 24 Bludgeoning · Applied (24 HP)
[d20] [burst] [undo]
Greatclub · MAP −5 → Vincent
Critical Hit · 34
Damage · 47 Bludgeoning · Applied (47 HP)
[d20] [burst] [undo]
Fist · MAP −10 → Brynna
Miss · 18
[d20]
```

Original PF2e attack, damage, and damage-taken messages remain intact. Ordinary
single-target PC attack and damage cards always stay fully visible. For NPC and
shared-roll batch workflows, stack-first linked-card suppression may hide exact
records only in the rendered chat DOM once canonical Nelflow presentation is
available. **Results** then provides viewer-authorized roll inspection. Stored
content, rolls, PF2e flags, privacy, and native controls are never rewritten;
uncertain linkage or presentation failure leaves the native card visible.

## Requirements

- Foundry VTT generation 14
- Pathfinder Second Edition system (character Strike integration source-checked with PF2e 8.4.0)
- A supported NPC Strike or active player-/GM-owned character Strike with one
  target for the established flow, or two or more explicit targets for the
  shared-roll multi-target flow, or
- PF2e Toolbelt **3.52.0–3.54.1** with Target Helper enabled for the recommended
  basic-save spell/ability workflow (capability-validated; unverified versions
  fail open to manual Toolbelt controls)

## Install or update

### Foundry Manifest URL (primary)

In Foundry: **Add-on Modules → Install Module**, paste:

```text
https://raw.githubusercontent.com/nelthegm/NelFlow/main/module.json
```

That manifest points at the published GitHub release asset:

```text
https://github.com/nelthegm/NelFlow/releases/download/v0.14.23/nelflow.zip
```

After install or update, restart Foundry if prompted, enable **Nelflow**, and
confirm:

```js
game.modules.get("nelflow")?.version // "0.14.23"
```

Do not merge a new build into an older `0.7.0` module folder. Prefer Foundry’s
installer so the module directory is replaced cleanly.

### Development checkout

Use this repository directly as `Data/modules/nelflow`. There are no runtime
dependencies and no build step beyond packaging.

Run validation:

```powershell
npm test
npm run check
npm run package
```

## Nelflow 0.14.23 chat flow and roll readability

See [RELEASE_NOTES_0.14.23.md](docs/RELEASE_NOTES_0.14.23.md) and
[NELFLOW_0.14.23_TEST_PLAN.md](docs/NELFLOW_0.14.23_TEST_PLAN.md).

## Nelflow 0.14.22 damage interaction repair

See [RELEASE_NOTES_0.14.22.md](docs/RELEASE_NOTES_0.14.22.md),
[NELFLOW_DAMAGE_INTERACTION_AUDIT.md](docs/NELFLOW_DAMAGE_INTERACTION_AUDIT.md),
and [NELFLOW_0.14.22_TEST_PLAN.md](docs/NELFLOW_0.14.22_TEST_PLAN.md).

## Nelflow 0.14.21 damage resource accounting

Applied damage now includes Temporary HP and Stamina loss observed after PF2e's
authoritative application. The primary line shows `Applied X Damage`; mixed pools
add a concise breakdown. See
[RELEASE_NOTES_0.14.21.md](docs/RELEASE_NOTES_0.14.21.md),
[NELFLOW_0.14.21_DAMAGE_RESOURCE_AUDIT.md](docs/NELFLOW_0.14.21_DAMAGE_RESOURCE_AUDIT.md),
and [NELFLOW_0.14.21_TEST_PLAN.md](docs/NELFLOW_0.14.21_TEST_PLAN.md).

## Nelflow 0.14.20 spell-attack native presentation

Single-target spell attacks (for example Ray of Frost) keep PF2e's native attack
and damage cards readable — the same surface as character Strikes — instead of
collapsing into "Unknown Strike" compact summaries. Auto-apply still targets the
attack-time token; Applied / Undo augments the exact native damage host.

See [SPELL_ATTACK_AUTOMATION.md](docs/SPELL_ATTACK_AUTOMATION.md),
[RELEASE_NOTES_0.14.20.md](docs/RELEASE_NOTES_0.14.20.md), and
[NELFLOW_0.14.20_TEST_PLAN.md](docs/NELFLOW_0.14.20_TEST_PLAN.md).

## Nelflow 0.14.19 default-expanded Strike Results

Compact Strike stacks now initialize **Results** expanded, so authorized Attack,
Damage, and eligible guarded Undo icons are immediately available without an
extra click. The Results button remains an accessible local disclosure control;
collapsing it hides only the exact-result controls, survives ordinary rerenders
and appended rows for that stack, and never writes a ChatMessage flag or socket
state.

Two separate client settings control the initial presentation:

- **Default Turn Stack State** controls whether Strike row bodies start visible.
- **Default Strike Results State** controls whether the exact result controls
  inside visible rows start visible.

Both default to **Expanded**. Viewer authorization and exact-message filtering
still determine which controls exist. See the
[design notes](docs/NELFLOW_0.14.19_DEFAULT_RESULTS_STATE.md) and
[runtime checklist](docs/NELFLOW_0.14.19_TEST_PLAN.md).

## Nelflow 0.14.18 compact Strike row readability

Single-target NPC Strike rows now keep the Strike/target heading, attack result,
and damage/application result on separate compact lines. The attack total comes
only from the exact viewer-visible native attack roll; if that record is absent
or private, Nelflow shows the already-authorized stored outcome without
inventing a number. A damage line is rendered only for an exact linked native
damage record and continues to use the structured damage summary, keeping rolled
damage distinct from actual HP loss after PF2e IWR.

When **Results** is open, exact attack and damage inspection controls share one
nowrap icon row with the existing guarded Undo control. The controls are real
buttons with localized labels/tooltips, keyboard activation, and visible focus.
Results disclosure, stack collapse/follow, Riders, Actions, privacy, native
messages, mechanics, and all presentation protocols are unchanged.

See the [0.14.18 design notes](docs/RELEASE_NOTES_0.14.18.md) and
[runtime checklist](docs/NELFLOW_0.14.18_TEST_PLAN.md).

## Nelflow 0.14.17 compact Strike stack grouping repair

Same-attacker Strikes in one logical combat activation append to one compact
parent stack. Durable turn markers ignore Combat modifiedTime and turn-index-only
drift so NelTempo / Dynamic Initiative updates do not split stacks.

See [0.14.17 release notes](docs/RELEASE_NOTES_0.14.17.md) and
[runtime plan](docs/NELFLOW_0.14.17_TEST_PLAN.md).

## Nelflow 0.14.16 Shield Block prompt on Strike auto-apply

When a Strike target has Raise a Shield active, Nelflow pauses auto-apply and
asks the controlling user whether to Shield Block. PF2e applies via native
`shieldBlockRequest`. Spell attacks and save damage are not prompted.

See [0.14.16 release notes](docs/RELEASE_NOTES_0.14.16.md) and
[runtime plan](docs/NELFLOW_0.14.16_TEST_PLAN.md).

## Nelflow 0.14.15 stack follow and collapse controls

Compact NPC Strike stacks remain one durable ChatMessage per qualifying stack.
When the active turn's stack receives a live row update, the default client
behavior moves that exact rendered element to the end of its current chat
container and follows it. No message is reposted, cloned, re-timestamped, or
re-flagged, and initial chat-history hydration never mass-reorders old stacks.

The compact heading is a keyboard-operable disclosure button showing the
attacker, row count, and state chevron. Collapsing hides only Strike rows;
authorized **Results (N)** remains available. A viewer's toggle survives live
rerenders in that client and may reset on reload. See the
[architecture and runtime checklist](docs/NELFLOW_0.14.15_STACK_FOLLOW_AND_COLLAPSE.md).

## Nelflow 0.14.14 Toolbelt 3.54.1 compatibility

Official Toolbelt tags 3.54.0 and 3.54.1 were compared directly. The Target
Helper schemas, save/reroll writers, damage projection, and queued same-message
update lifecycle consumed by Nelflow are byte-identical. Toolbelt 3.54.1 only
adds a color-blind palette setting/presentation and updates compatibility
metadata, localization, and release notes.

The gate remains strict semantic versioning:

```text
supported: 3.52.0 through 3.54.1 inclusive
unsupported: 3.54.2, 3.54.10, 3.55.x, 4.x
```

Diagnostics:

```js
game.nelflow.dev.getStatus().toolbelt
// {
//   version: "3.54.1",
//   supported: true,
//   supportedRange: "3.52.0 - 3.54.1",
//   targetHelperAvailable: true,
//   schemaCompatibility: "3.54.1-audited"
// }
```

Nelflow still observes only durable
`flags.pf2e-toolbelt.targetHelper` data. It does not patch or fork Toolbelt,
call private Toolbelt APIs, parse rendered chat HTML, recreate saves, or
reimplement PF2e IWR.

See [0.14.14 release notes](docs/RELEASE_NOTES_0.14.14.md) and the
[runtime test plan](docs/NELFLOW_0.14.14_TEST_PLAN.md).

## Nelflow 0.14.13 single-target spell attack auto-apply

After a successful interactive single-target PF2e spell attack (for example Ray
of Frost), pressing Damage auto-applies the exact native DamageRoll to the
**attack-time** target. Ambiguous overlapping casts, misses, and multi-target
cases fail open.

Presentation-neutral feed:

```js
game.nelflow.integrations.spellAttackPresentation
// protocol 1 — damageRolled + damageApplied only
```

Dev:

```js
game.nelflow.dev.getSpellAttackStatus()
game.nelflow.dev.watchSpellAttackFlow()
```

See [SPELL_ATTACK_AUTOMATION.md](docs/SPELL_ATTACK_AUTOMATION.md),
[SPELL_ATTACK_PRESENTATION_CONTRACT.md](docs/SPELL_ATTACK_PRESENTATION_CONTRACT.md),
[0.14.13 release notes](docs/RELEASE_NOTES_0.14.13.md), and
[runtime plan](docs/NELFLOW_0.14.13_TEST_PLAN.md).

## Nelflow 0.14.12 authoritative healing presentation

After PF2e applies healing through `Actor#applyDamage` and creates a
`damage-taken` ChatMessage with `flags.pf2e.appliedDamage.isHealing === true`,
Nelflow emits GM-local:

`nelflow.healingAppliedPresentation`

Primary semantic:

```js
healing.applied // actual normal HP restored (overheal capped by missing HP)
```

Temp-HP grants are not counted. Manual sheet HP edits, Undo, and rest/reset do
not emit. Pre-application ownership is **not** advertised (native PF2e owns the
chat apply path).

```js
game.nelflow.integrations.healingPresentation
// { protocol: 1, appliedHook, stages: { applying: false, applied: true } }
game.nelflow.dev.watchHealingPresentationFeed()
```

See [healing contract](docs/HEALING_PRESENTATION_CONTRACT.md),
[0.14.12 release notes](docs/RELEASE_NOTES_0.14.12.md), and
[runtime plan](docs/NELFLOW_0.14.12_TEST_PLAN.md).

## Nelflow 0.14.11 authoritative Strike damage applied presentation

Strike presentation protocol 4 adds post-application actual damage:

```text
nelflow.strikeDamageAppliedPresentation
```

```js
game.nelflow.integrations.strikePresentation.getStatus()
// {
//   protocol: 4,
//   attackHook: "nelflow.strikeAttackResolvedPresentation",
//   damageRolledHook: "nelflow.strikeDamageRolledPresentation",
//   damageAppliedHook: "nelflow.strikeDamageAppliedPresentation",
//   resolvedHook: "nelflow.strikeResolvedPresentation",
//   hook: "nelflow.strikeResolvedPresentation",
//   actualDamageSource: "hp-temp-snapshots",
//   tempHpAware: true,
//   stages: {
//     attack: true,
//     damageRolled: true,
//     damageApplied: true,
//     resolved: true,
//   }
// }

game.nelflow.dev.watchStrikePresentationFeed()
// STRIKE DAMAGE ROLLED … rolled: 20
// STRIKE DAMAGE APPLIED … rolled: 20 / applied: 30
```

Stage 2 `damage.total` remains the pre-IWR rolled DamageRoll total. Stage 3
`damage.applied` is actual normal + temporary HP loss after PF2e application.
NelFlow does not reimplement IWR.

See [Strike presentation contract](docs/STRIKE_PRESENTATION_CONTRACT.md),
[0.14.11 release notes](docs/RELEASE_NOTES_0.14.11.md), and
[runtime plan](docs/NELFLOW_0.14.11_TEST_PLAN.md).

## Nelflow 0.14.10 basic-save damage ownership reservation

Protocol 3 preserves prior stages and adds a pre-application ownership hook:

```text
nelflow.basicSaveTargetResolvedPresentation
nelflow.basicSaveTargetDamageApplyingPresentation
nelflow.basicSaveTargetDamageAppliedPresentation
```

```js
game.nelflow.integrations.basicSavePresentation
// {
//   protocol: 3,
//   targetResolvedHook: "nelflow.basicSaveTargetResolvedPresentation",
//   targetDamageApplyingHook: "nelflow.basicSaveTargetDamageApplyingPresentation",
//   targetDamageAppliedHook: "nelflow.basicSaveTargetDamageAppliedPresentation",
//   stages: {
//     targetResolved: true,
//     targetDamageApplying: true,
//     targetDamageApplied: true
//   }
// }

game.nelflow.dev.watchBasicSaveDamagePresentationFeed()
```

`targetDamageApplying` fires only after final validation and immediately before
PF2e `applyDamage`. It carries correlation IDs but not `damage.applied`. Critical
success / conclusive no-damage paths that skip `applyDamage` do not emit
applying. Impact-synced NelCine batches wait until delayed commit.

See [the protocol contract](docs/BASIC_SAVE_PRESENTATION_CONTRACT.md),
[0.14.10 release notes](docs/RELEASE_NOTES_0.14.10.md), and
[runtime plan](docs/NELFLOW_0.14.10_TEST_PLAN.md).

## Nelflow 0.14.9 basic-save target damage feed

Protocol 2 preserves the existing target-result hook and adds a second stage:

```text
nelflow.basicSaveTargetResolvedPresentation
nelflow.basicSaveTargetDamageAppliedPresentation
```

```js
game.nelflow.integrations.basicSavePresentation
// {
//   protocol: 2,
//   targetResolvedHook: "nelflow.basicSaveTargetResolvedPresentation",
//   targetDamageAppliedHook: "nelflow.basicSaveTargetDamageAppliedPresentation",
//   stages: { targetResolved: true, targetDamageApplied: true }
// }

game.nelflow.dev.watchBasicSaveDamagePresentationFeed()
game.nelflow.dev.getBasicSavePresentationStatus()
// {
//   appliedDamageSource: "transaction-before-after",
//   tempHpAware: true,
//   damageProducerAvailable: true,
//   ...
// }
```

`damage.applied` is a positive magnitude of actual target normal plus temporary
HP loss. It is observed after PF2e's exact application, so targets sharing one
Fireball roll may correctly report different values after save degree and IWR.
Conclusive critical-success/no-damage and IWR-to-zero results report `0`.

This differs intentionally from Strike Stage 2, which reports the authoritative
rolled damage total before target IWR. Toolbelt, NelCine, NelZones,
`nelflow.damageApplied`, Undo, native PF2e presentation, and Strike protocol 3
remain unchanged.

See [the protocol contract](docs/BASIC_SAVE_PRESENTATION_CONTRACT.md),
[0.14.9 release notes](docs/RELEASE_NOTES_0.14.9.md), and
[runtime plan](docs/NELFLOW_0.14.9_TEST_PLAN.md).

## Nelflow 0.14.8 Toolbelt 3.54.0 compatibility

Supported Target Helper range is **3.52.0–3.54.0**. Toolbelt 3.54.0 retains the
same durable `flags.pf2e-toolbelt.targetHelper` save/result contract used by
0.14.7; NelFlow only extends the verified ceiling after schema audit.

Presentation APIs register at Foundry `init`:

```js
game.nelflow.integrations.strikePresentation // protocol 4
game.nelflow.integrations.basicSavePresentation // protocol 3 (prior fields preserved)
```

Unsupported Toolbelt versions still fail open for Toolbelt automation, but they
cannot remove Strike protocol 4. Basic-save status reports producer health:

```js
game.nelflow.dev.getBasicSavePresentationStatus()
// { protocol: 2, toolbeltVersion, toolbeltSupported, producerAvailable, ... }
```

See [0.14.8 release notes](docs/RELEASE_NOTES_0.14.8.md) and
[runtime plan](docs/NELFLOW_0.14.8_TEST_PLAN.md).

## Nelflow 0.14.7 presentation-neutral basic-save result feed

Toolbelt still owns save execution. When an authoritative per-target Toolbelt
basic-save result becomes READY, NelFlow emits:

```text
nelflow.basicSaveTargetResolvedPresentation
```

```js
game.nelflow.integrations.basicSavePresentation.getStatus()
// {
//   protocol: 2,
//   targetResolvedHook: "nelflow.basicSaveTargetResolvedPresentation",
//   targetDamageAppliedHook: "nelflow.basicSaveTargetDamageAppliedPresentation",
//   available: true,
//   stages: { targetResolved: true, targetDamageApplied: true }
// }

game.nelflow.dev.watchBasicSavePresentationFeed()
```

Each target emits independently in Toolbelt observation order. Natural die and
modifier are included only when Toolbelt’s durable save instance provides them —
never reverse-calculated. Secret/`private` Toolbelt saves do not emit.

NelCine `nelflow.basicSaveBatchResolved` remains a separate, NelCine-gated batch
hook and is not advertised on this integration.

See [BASIC_SAVE_PRESENTATION_CONTRACT.md](docs/BASIC_SAVE_PRESENTATION_CONTRACT.md),
[0.14.7 release notes](docs/RELEASE_NOTES_0.14.7.md), and
[runtime plan](docs/NELFLOW_0.14.7_TEST_PLAN.md).

## Nelflow 0.14.6 three-stage presentation-neutral Strike feed

Stage 1 — attack check resolved:

```text
nelflow.strikeAttackResolvedPresentation
```

Stage 2 — authoritative native DamageRoll exists (pre-application):

```text
nelflow.strikeDamageRolledPresentation
```

Stage 2 `damage.total` is the **rolled** Strike damage result, not post-IWR HP
loss. Later `nelflow.damageApplied` remains the application event.

Stage 3 (0.14.11) — actual applied target damage after PF2e application:

```text
nelflow.strikeDamageAppliedPresentation
```

Stage 4 — existing final resolved feed:

```text
nelflow.strikeResolvedPresentation
```

```js
game.nelflow.integrations.strikePresentation.getStatus()
// {
//   protocol: 4,
//   attackHook: "nelflow.strikeAttackResolvedPresentation",
//   damageRolledHook: "nelflow.strikeDamageRolledPresentation",
//   damageAppliedHook: "nelflow.strikeDamageAppliedPresentation",
//   resolvedHook: "nelflow.strikeResolvedPresentation",
//   hook: "nelflow.strikeResolvedPresentation",
//   available: true,
//   stages: {
//     attack: true,
//     damageRolled: true,
//     damageApplied: true,
//     resolved: true,
//   }
// }

game.nelflow.dev.watchStrikePresentationFeed()
```

All stages share the same `transactionId`. Misses emit Stage 1 (and may
emit resolved on NPC paths) but never Stage 2 or Stage 3. Clicking Damage without a created
roll does not emit Stage 2.

`nelflow.strikeResolved` remains the NelCine-specific delivery hook. The neutral
feed is independent of NelCine and does not compact cards or apply HP.

See [0.14.6 release notes](docs/RELEASE_NOTES_0.14.6.md) and
[runtime plan](docs/NELFLOW_0.14.6_TEST_PLAN.md).

## Nelflow 0.14.5 two-stage presentation-neutral Strike feed

Stage 1 — immediate attack check (new):

```text
nelflow.strikeAttackResolvedPresentation
```

Stage 2 — existing damage / final resolved feed:

```text
nelflow.strikeResolvedPresentation
```

```js
game.nelflow.integrations.strikePresentation.getStatus()
// {
//   protocol: 2,
//   attackHook: "nelflow.strikeAttackResolvedPresentation",
//   resolvedHook: "nelflow.strikeResolvedPresentation",
//   hook: "nelflow.strikeResolvedPresentation",
//   available: true,
//   stages: { attack: true, damage: true }
// }

game.nelflow.dev.watchStrikePresentationFeed()
```

Both stages share `transactionId = nelflow-${attackMessageId}`. PC misses emit
Stage 1 only. Hits emit Stage 1 on attack and Stage 2 after damage. Native PC
cards stay unchanged. `nelflow.strikeResolved` remains NelCine-only.

See [0.14.5 release notes](docs/RELEASE_NOTES_0.14.5.md) and
[runtime plan](docs/NELFLOW_0.14.5_TEST_PLAN.md).

## Nelflow 0.14.3 native character Strikes

Ordinary single-target Strikes by PF2e `character` actors keep PF2e's complete
native attack card, Damage/Critical Damage buttons, roll notes, effects, links,
tooltips, and listeners. Clicking PF2e's native damage control creates the normal
full damage card. Nelflow uses its existing exact click-intent correlation and
PF2e-compatible application path silently, adding only `Applied … HP … · Undo`
to the exact native damage card. Reload reconstructs the footer from durable
flags without rerolling or reapplying damage.

NPC Strikes keep compact Nelflow stacks. Shared-roll multi-target character
Strikes retain their minimum Nelflow batch summary because one native PF2e card
cannot represent their independent target outcomes and guarded Undo operations.
See [0.14.3 release notes](docs/RELEASE_NOTES_0.14.3.md) and
[runtime plan](docs/NELFLOW_0.14.3_TEST_PLAN.md).

## Nelflow 0.14.1 Strike riders & action readability

Compact Strike stacks surface authoritative PF2e RollNotes as a **Riders**
section (critical specialization, conditions, saves, and related follow-ups).
Critical hits auto-expand when riders exist. Supported action checks get a
compact DEMORALIZE → Target / IMMUNE line while Details keeps Workbench
apply-effects controls reachable.
See [0.14.1 release notes](docs/RELEASE_NOTES_0.14.1.md) and
[runtime plan](docs/NELFLOW_0.14.1_TEST_PLAN.md).

```js
game.nelflow.integrations.strikeRiders.inspectMessage(messageId)
game.nelflow.dev.watchStrikeRiders()
game.nelflow.integrations.nelcineActions.inspectPresentation(messageId)
```

## Nelflow 0.14.0 NPC Defeated cinematics

When NelCine **0.10.2+** is active, NelFlow broadcasts one Defeated battlefield
marker when an NPC Combatant in the active combat transitions
`defeated: false → true`. Cause correlation uses exact NelFlow lethal
application notes (Strike / save / damage) when available; manual defeat still
presents. PCs and out-of-combat HP edits are never automated.
See [0.14.0 release notes](docs/RELEASE_NOTES_0.14.0.md) and
[runtime plan](docs/NELFLOW_0.14.0_TEST_PLAN.md).

```js
game.nelflow.integrations.nelcineDefeated.getStatus()
game.nelflow.integrations.nelcineDefeated.getRecent()
game.nelflow.dev.watchDefeatedCinematics()
```

## Nelflow 0.13.0 combat action cinematics

When NelCine **0.10+** is active, NelFlow presents supported PF2e combat action
checks (Trip, Grapple, Demoralize, and related) after they resolve. Child
conditions represented by the action cinematic are not double-presented.
See [0.13.0 release notes](docs/RELEASE_NOTES_0.13.0.md) and
[runtime plan](docs/NELFLOW_0.13.0_TEST_PLAN.md).

```js
game.nelflow.integrations.nelcineActions.getStatus()
game.nelflow.integrations.nelcineActions.inspectCorrelation() // GM-only
```

## Nelflow 0.12.0 buff & debuff cinematics

When NelCine **0.9.1+** is active, NelFlow can present Actor-owned PF2e Effect
Items that are **explicitly** classified as beneficial or harmful (flag,
transaction, or reviewed registry). Unsupported effects are never guessed.
See [0.12.0 release notes](docs/RELEASE_NOTES_0.12.0.md) and
[runtime plan](docs/NELFLOW_0.12.0_TEST_PLAN.md).

```js
game.nelflow.integrations.nelcineEffects.classifyEffect(item) // GM-only
game.nelflow.dev.previewResolvedBeneficialEffect({ actionName: "Heroism", ... })
```

## Nelflow 0.11.0 healing & condition cinematics

When NelCine **0.9.x** is active, NelFlow presents completed healing and
condition changes after mechanics finish. Displayed healing uses the actual HP
recovered (not the raw roll). Valued condition increases present the new value;
routine decrements are suppressed; removal presents only when the condition is
gone. See [0.11.0 release notes](docs/RELEASE_NOTES_0.11.0.md) and
[runtime plan](docs/NELFLOW_0.11.0_TEST_PLAN.md).

```js
game.nelflow.integrations.nelcineEffects.getStatus()
game.nelflow.integrations.nelcineEffects.getRecent() // GM-only
game.nelflow.dev.watchEffectCinematics()
```

## Nelflow 0.10.0 save-batch impact synchronization

When **Synchronize Basic-Save Damage with NelCine Impacts** is enabled together
with basic-save batch cinematics, eligible Toolbelt multi-target basic saves
prepare damage and commit each target when NelCine reaches that result's impact.
See [0.10.0 release notes](docs/RELEASE_NOTES_0.10.0.md) and
[runtime plan](docs/NELFLOW_0.10.0_TEST_PLAN.md).

## Nelflow 0.9.2 actionable PC Strike presentation

Successful character Strikes keep an actionable **Damage** or **Critical
Damage** control in the ordinary chat presentation. Nelflow never hides the
native attack card unless that replacement control exists and can delegate to
PF2e's own `strike-damage` button. 0.9.x NelCine Strike delivery, impact-sync,
and basic-save batch bridges are unchanged. See the
[0.9.2 release notes](docs/RELEASE_NOTES_0.9.2.md) and
[runtime plan](docs/NELFLOW_0.9.2_TEST_PLAN.md).

## Nelflow 0.7.0 attacker stacks and multi-target Strikes

NPC compact stacks now use the explicit originating token, not the active
combatant, as the attacker. The stack key combines combat, round, a durable
turn-window marker, attacker token UUID, authoring GM, and message visibility.
Several attacks by one out-of-turn token share its stack during that window;
another token always receives another stack. The heading adds **Out of Turn**
without assuming the Strike was a Reaction.

Set **Shared-Roll Multi-Target Strikes** to **Off**, **NPC Strikes Only**, or
**Player and NPC Strikes** (the default). Zero or one target continues through
the established workflow. For two or more targets:

1. Target two or more tokens.
2. Click the Strike once.
3. Nelflow retains the immutable ordered target set and the one native attack.
4. The authoritative GM compares that result with each target's prepared AC,
   including natural-die and supported degree adjustments.
5. Nelflow invokes native normal damage once for normal hits and native
   critical damage once for critical hits.
6. Each result is applied independently through PF2e's contextual IWR pathway.

One parent transaction retains an ordered child record per target. A missing,
changed, concealed/hidden-unresolved, or otherwise unsafe target becomes
**Review** without cancelling completed siblings. Each applied child has its
own guarded Undo, and **Undo All** attempts only children whose current HP and
temporary HP still match their exact post-application snapshots. It never
forces a stale rollback or rerolls attack/damage.

NPC batches use one compact parent action row with concise target rows. Player
batches add one summary to the first viewer-visible exact linked native record.
Results are exact-ID and viewer-visibility gated, contain only Attack, Damage,
and Critical Damage rolls, and omit internal application proof. Transaction IDs,
UUIDs, authority data, correlations, HP snapshots, and diagnostic payloads do
not appear in ordinary chat. See the [0.7.0 architecture](docs/NELFLOW_0.7.0_ATTACKER_STACKS_AND_MULTI_TARGET_STRIKES.md),
[test plan](docs/NELFLOW_0.7.0_TEST_PLAN.md), and
[release notes](docs/RELEASE_NOTES_0.7.0.md).

## Slice 3.4 diagnostics and recovery

- Nelflow 0.6.5 never inserts transaction IDs, correlation state, authority
  evidence, audit fields, failure codes, or other transaction internals into
  ordinary chat. This applies to successful, failed, interrupted, recovered,
  and rehydrated NPC Strike, player Strike, basic-save, and Toolbelt records.
- Exceptional transactions add only a concise GM recovery line such as
  **Damage was not applied automatically** or **Application could not be
  verified**, plus **Review**. The review dialog contains guarded recovery
  actions and **Copy Support Info**, not an internal transaction dump.
- **Copy Support Info** exports sanitized JSON; clipboard failure opens a
  manual-copy dialog. Names, formulas, totals, full UUIDs/IDs, target lists,
  raw flags, credentials, URLs, and stack traces are excluded.
- **Re-scan Toolbelt State** reads structured flags without rolling, applying,
  or inspecting HP. **Use Existing Damage Message** requires structural
  compatibility, explicit selection, and confirmation.
- **Use Manual Handling** stops automation but permits ordinary native/manual
  work. **Stop Nelflow Automation** permanently ends Nelflow management for
  that record. **Enable Native Controls** restores presentation controls only.
- Active work records include a client-session marker. Work left claimed,
  rolling, processing, applying, or undoing by a prior session becomes review
  state on ready and is never automatically rerolled, reapplied, or undone.
- Diagnostic flags, audit state, sanitized export, and recovery behavior remain
  available to GMs. The legacy client setting key and stored values remain for
  compatibility but are hidden and no longer control chat rendering.

See [Slice 3.4 architecture](docs/SLICE_003_4_RUNTIME_DIAGNOSTICS_AND_RECOVERY.md)
and the [70-case runtime plan](docs/SLICE_003_4_TEST_PLAN.md). Nelflow 0.6.5
passed Foundry/Forge runtime testing before stable promotion.

## Nelflow 0.6.5 strict chat presentation

Player Strike application status renders once per logical transaction. The
viewer-visible native damage message is the preferred canonical host; if that
message is unavailable, the visible application record is the only ordinary
fallback. The native attack card is never repurposed as an application host in
0.14.3. A normal completed Strike adds one concise line,
for example `Applied 9 damage to Skeletal Mage`, and one guarded GM Undo when
legal. Linked attack/application cards do not repeat Nelflow-owned status or
Undo. Linked NPC application cards use a neutral **PF2e Application Record**
label instead of a second Applied summary.

Host selection uses only exact persisted message IDs and each viewer's native
message visibility. It creates no player-Strike stack, stores no presentation
authority, and never changes native content, rolls, flags, ownership, whispers,
or blind visibility. Reload reconstructs the same projection from existing
transaction flags. Undo still calls the existing exact guarded transaction
path; blocked Undo becomes a concise terminal status on the canonical host.
Non-GMs see the applied HP delta only when they can also see the exact native
application record; otherwise the line confirms application without the amount.
NPC compact stacks remain the principal Nelflow Strike presentation and their
row disclosures contain only exact viewer-entitled native PF2e record links.
Legacy diagnostic DOM is removed synchronously on every live, history, reload,
and reconnect render, with defensive CSS preventing a first-paint flash.

## Nelflow 0.6.3 deterministic character Strike damage

Set **Player Strike Auto-Apply** to **Hostile Targets** or **All Targets**. A
character's player or GM user targets once and rolls the Strike normally.
Nelflow snapshots the exact PF2e attack, source, target, author, action/index,
MAP, and final outcome while leaving PF2e's native attack card and its
**Damage** or **Critical Damage** controls fully visible. It never autorolls
Damage or Critical Damage. A capture-phase listener
records a 30-second pending intent for that exact attack card without stopping
PF2e's handler. The outgoing
native damage message receives an inert exact binding. Binding does not finalize
the intent: one elected GM revalidates and claims that persisted relationship,
then applies its unchanged DamageRoll through PF2e's contextual
`Actor#applyDamage` pathway.

Current targeting cannot redirect damage. Hostile mode requires both the
snapshotted and current exact token disposition to remain hostile; friendly,
neutral, self, changed, missing, and indeterminate targets stay manual. All
Targets still requires the exact original token and every authority/identity
guard. Multiple targets, misses, missing targets, stale transactions, and
structurally ambiguous concurrent attacks stay manual. For a hit, the native
ordinary or critical damage variant selected by the user is authoritative and
is never transformed. Native healing, persistent, splash, category, and
material semantics present in that roll remain PF2e's responsibility.

### Nelflow 0.6.3 changes

- Fixed click intents being finalized before authoritative damage application.
- Exact same-message intent bindings are now idempotent rather than ambiguous.
- Direct click-intent correlation proceeds without requiring structured fallback candidates.
- Bound intents remain valid across processing delays, refreshes, and client disconnects.
- Character Strike damage now reaches native PF2e application after deterministic linking.

Native cards, rolls, roll modes, damage dialogs, controls, and Dice So Nice
animation remain intact. Player requests carry only a damage-message ID; the
GM re-reads all source, target, outcome, setting, ownership, disposition, and
state evidence. GM Undo is the existing guarded HP/temp-HP restoration.

Existing worlds migrate this setting to **Off** once so an update cannot begin
player-authored HP changes silently. Fresh worlds default to **Hostile
Targets**. See [Slice 4.0 architecture](docs/SLICE_004_0_PLAYER_STRIKE_AUTO_APPLY.md)
and the [164-case runtime plan](docs/SLICE_004_0_TEST_PLAN.md).

## Slice 2 behavior

- The first qualifying Strike in an active combatant turn creates one compact
  stack; later qualifying Strikes from that same turn append durable rows.
- Combat, round, combatant, turn marker, authoring GM, and roll visibility all
  participate in identity. Combat-order edits that leave the same combatant
  active do not merge genuinely separate turns.
- Rows are deterministically identified by the existing Slice 1 transaction
  and ordered by native attack-message creation order with an ID tie-breaker.
- Each row records its Strike icon/name, actual structured MAP penalty, recorded
  target references, outcome, structured damage total/types, application
  amount/state, Undo status, and native message references.
- A qualifying out-of-combat Strike receives its own standalone one-row result;
  unrelated attacks never merge.
- Reload renders stacks from ChatMessage flags. It does not reroll or reapply
  terminal transactions. The renderer is registered before Foundry initializes
  chat history, so refreshes, reconnects, tab reopening, and older history
  batches use the same read-only projection as live messages.
- Other GM clients render the stack but cannot project a transaction claimed by
  the authoring GM. Compact-row Undo is offered to that authoring GM.
- A live update to the current active-turn stack may locally move its existing
  rendered node to the bottom of chat. Historical hydration and completed
  earlier-turn stacks retain their normal positions.
- The stack heading can locally collapse its row body while retaining attacker,
  row count, and authorized Results. Disclosure state never changes flags.

The stack is presentation only. The native attack message's canonical
`flags.nelflow.transaction` remains the sole mechanical state.

## Slice 2.1 native-card preservation

- Exact linked PF2e attack, damage, critical-damage, and application messages
  remain intact as private recovery/audit documents.
- When configured, NPC and shared-roll batch cards are suppressed only after an
  exact canonical Nelflow stack or batch summary renders successfully. Ordinary
  single-target character attack and damage cards are never suppressed.
- The visible stack heading identifies the attacker and may say **Out of
  Turn**. Round remains in the internal stack identity but is not displayed.
- Guarded Undo stays on the canonical application summary; application records
  remain internal proof and do not add another viewer-facing control.

Suppression requires exact Nelflow message linkage, viewer-visible message
content, and a working canonical summary. If any check fails, Nelflow leaves
the full native card visible and functional.

## Slice 2.2 stack-first chat and Results

- **Results (N)** counts only exact linked Attack, Damage, and Critical Damage
  messages visible to the current viewer after filtering. Application records
  are excluded, and Results is omitted when the count is zero.
- Hovering or focusing a Results entry opens a compact roll popover built from
  evaluated `message.rolls` and structured PF2e flags, never chat-card HTML.
- Attack inspection includes available d20, modifier/MAP breakdown, total, and
  authorized outcome context. Damage inspection includes evaluated dice,
  static terms, type/category, critical terms, and total.
- The popover closes on pointer/focus exit or Escape and clamps to the viewport.
- Local show/hide state is independent per viewer and resets to the configured
  default after reload. It never mutates transaction or stack mechanics.
- Strike presentation uses **Critical Hit**, **Hit**, **Miss**, and **Critical
  Miss** while preserving PF2e's stored outcome values.
- PF2e NPC Strike `additionalEffects` and melee `attackEffects` produce a
  GM-visible **Actions (N)** advisory indicator without revealing a duplicate
  native card.
- Supplemental awareness is advisory. Nelflow never evaluates legality,
  executes a rider, or recreates an Improved Grab, Knockdown, Push, Whip
  Reposition, or other action.
- Guarded Undo remains the existing Slice 1 operation and is not duplicated by
  Results.

When structured metadata is absent, Nelflow may locally recognize actual PF2e
semantic controls inside visible roll notes on the already-linked attack
message. It does not search prose or persist DOM-derived mechanics.

## Slice 2.2.1 reload rehydration

- Existing schema-1 and schema-2 stack messages rebuild directly from
  `flags.nelflow.stack` whenever Foundry renders them.
- Live messages, initial chat history, reconnects, rerenders, and later
  historical batches all use the same synchronous read-only renderer.
- Rendering is never gated by the authoring GM. Any permitted viewer can render
  the privacy-filtered stack and use local Results controls, without
  gaining transaction or persistent-stack mutation authority.
- Linked native messages reconcile in either order: messages rendered first
  are suppressed when their exact stack appears, and messages rendered later recognize
  an already-rendered exact control.
- New and legitimately updated Nelflow stack messages store semantic fallback
  HTML alongside their stack flag in the same document update. The fallback
  has no fake buttons, UUIDs, raw flags, or native-card duplication.
- Broadly visible fallback content uses a neutral target and omits damage,
  applied HP, and GM-only rider counts. Viewer-specific enhanced rendering may
  show additional information only when Foundry permissions allow it.
- Old placeholder-only messages are not bulk migrated. They still enhance from
  flags after reload; a later legitimate stack update repairs their stored
  fallback.

## Slice 2.2.2 concurrent damage correlation

- Every native `strike.damage` or `strike.critical` invocation receives one
  namespaced option through PF2e's supported damage-roll options parameter.
  PF2e carries that exact option into the created damage message's structured
  context flags.
- One central creation dispatcher resolves that option to an isolated
  transaction scope, then validates author, native DamageRoll, source
  actor/token/item, target actor/token, and success versus critical-success
  context.
- A session-local atomic claim registry prevents one damage message from being
  linked to two transactions. Persisted attack/damage flags remain authority
  and reconstruct terminal claims after reload.
- Concurrent identical Strikes can resolve in either order without name,
  timestamp, prose, or "latest message" matching. No global or actor queue is
  added.
- Before automatic application, Nelflow revalidates transaction state,
  processing-GM authority, claim ownership, exact native context, outcome, and
  target snapshot.
- If a DamageRoll returns but exact message ownership cannot be proven, the row
  shows **Damage rolled · Manual application required**. Nelflow does not
  reroll, link a guess, apply a candidate, or offer Nelflow Undo; native cards
  remain visible and usable.
- Debug mode records concise correlation lifecycle events without message
  content or formulas.

PF2e Workbench can independently autoroll damage on hits. For predictable NPC
automation, disable Workbench damage autoroll for users whose NPC Strikes
Nelflow processes; other Workbench features may remain enabled. Nelflow does
not automatically disable another module or claim its untagged damage cards.
Dice So Nice rendering order does not affect document-level correlation.

## Slice 3.1 Toolbelt basic-save workflow

Enable PF2e Toolbelt's world setting **Target Helper**, then leave Nelflow's
**Basic Save Workflow** on **Toolbelt Target Helper**. Cast or post the spell,
roll its native damage once, and resolve saves through Toolbelt's existing
target rows. Nelflow creates no resolver card and adds no parallel save or
target controls.

Toolbelt's persisted exact targets and finalized save outcomes are authoritative.
One deterministic active GM claims player- or GM-authored damage messages and
uses the existing native DamageRoll:

- Critical Success: no application
- Success: half
- Failure: full
- Critical Failure: double

IWR, typed instances, materials, temporary HP, ephemeral effects, and rounding
remain native. Each target records its actual HP/temp-HP delta and guarded
Undo on the existing damage message. Exact native application records remain
available. Splash rows, persistent damage, healing, non-basic saves, ambiguous
damage cards, and unsupported Toolbelt versions fail open to Toolbelt's manual
controls.

Application timing can wait for every primary save, process each resolved row,
require one compact GM confirmation on the damage card, or remain Off. A reroll
before claim invalidates stale work. A changed result after application becomes
Manual Review Required and never silently changes HP again.

After a conclusive Nelflow or structurally proven external application,
Toolbelt's Damage, Half, Double, and Triple controls are guarded for that exact
message, target token, application, and roll index. Successful Nelflow Undo
restores only Nelflow's restrictions and preserves Toolbelt's original disabled
state. Undo Blocked and Result Changed remain guarded. The processing GM can
explicitly **Enable Manual Damage** after a confirmation warning, or later
**Guard Damage Controls** again; this presentation choice persists without
changing HP or saves. If exact Toolbelt 3.52.x semantic markup cannot be
proven, Nelflow keeps its status and leaves native controls usable.

The original Slice 3 interface remains as **Legacy Nelflow Resolver
(Experimental)** for Toolbelt-free testing. It is not recommended with Target
Helper and cannot process alongside Toolbelt mode.

## Slice 3.2 NPC basic-save abilities

With **Toolbelt Basic Save Sources** set to **Spells and NPC Abilities**, use an
NPC action such as Dragon Breath normally, target creatures, click its native
damage roll once, and resolve saves through Toolbelt. Nelflow observes that
exact Toolbelt-enriched damage message and reuses the existing application
timing, per-target status, Application Record, guarded Undo, and duplicate
damage-control guards. The compact header identifies a viewer-safe ability
name when permissions allow it; otherwise it says **Basic Save Ability**.

Eligibility requires exact agreement between Toolbelt's structured source
actor/item/basic-save data and PF2e's independent NPC action origin and
save-governed damage context. One regular native DamageRoll is supported; a
separate structurally marked splash roll may coexist. Player abilities,
hazards, NPC feats, Strikes, attack-plus-save effects, non-basic or
description-only saves, healing, persistent damage, splash-only rows, and
messages with multiple ambiguous regular rolls remain entirely native/manual.
No action, save, or damage is rerolled and no ability resolver is created.

## Slice 3.3 deterministic damage autoroll

Set **Automatic Basic Save Damage Roll** to **GM-Authored Sources** or **All
Eligible Sources**. For an exact live Toolbelt basic-save spell with targets,
one resolved cast rank/overlay, and one regular choice-free damage action,
Nelflow durably claims the source card and calls that exact reconstructed
`SpellPF2e#rollDamage` once. PF2e creates the normal DamageRoll and
ChatMessage; Toolbelt targets are carried through its public target-flag API,
and the existing save/application timing remains authoritative.

The source card shows Waiting for Targets, Auto-Rolling, Damage Rolled,
External Damage Roll Detected, or a manual/unavailable state. Claimed and
completed controls are presentation-guarded against accidental duplicate
rolls. The author or a GM may explicitly **Enable Manual Damage Roll** after a
warning, then **Guard Damage Roll** again. This override survives reload.

Only the exact active source author invokes the native action. Historical cards
never start work, nonterminal claims become Interrupted after reload, and
terminal cards never retry. A structurally unique external damage card created
first is linked as external; ambiguity cancels autoroll rather than choosing by
name, time, total, or chat position.

PF2e 8.3.0 exposes no native damage invocation method on `AbilityItemPF2e`.
NPC action damage is reachable only through enhanced inline-damage card
listeners. Because Slice 3.3 never clicks DOM controls, calls listeners, parses
HTML/formulas, or creates substitute rolls, NPC ability source cards safely
remain manual. Their already-accepted Slice 3.2 damage application continues
unchanged after the user rolls native damage. Damage dialogs, unresolved
variants, attack spells, healing, persistent/splash-only damage, missing
targets, and ambiguous structures also remain manual.

## Settings

- **Enable NPC Strike Auto-Resolution** — master switch, enabled by default.
- **Automatically Apply Strike Damage** — enabled by default. Disable it to
  roll damage while retaining PF2e's native application controls.
- **Show Undo for Automatically Applied Damage** — enabled by default.
- **Player Strike Auto-Apply** — `Hostile Targets` in a fresh world, with
  `Off` and `All Targets` alternatives. The version-4 migration sets existing
  Nelflow worlds to Off once; a GM must explicitly opt in after updating.
- The legacy **Show Transaction Diagnostics** client key remains registered
  with existing stored values intact, but is hidden from Configure Settings.
  No legacy mode displays transaction internals in chat. Sanitized support
  export, audit data, and guarded recovery remain available through **Review**.
- **Compact Turn Stacks** — `NPC Strikes Only` by default; choose `Off` to keep
  Slice 1 per-message status presentation.
- **Keep Active Turn Stack at Bottom** — client-scoped and enabled by default.
  Live row updates to the current combat turn's canonical stack move only that
  rendered card to the end of its chat container and follow it.
- **Default Turn Stack State** — client-scoped, `Expanded` by default, with a
  `Collapsed` alternative. Per-card toggles remain local and may reset after
  reload.
- **Default Strike Results State** — client-scoped, `Expanded` by default, with
  a `Collapsed` alternative. It controls only the initial visibility of the
  Attack, Damage, and Undo result controls inside visible Strike rows; its
  per-card toggle remains local and independent from whole-stack disclosure.
- **Collapse Linked Native Cards** — enabled by default. When disabled, compact
  stacks remain active, native PF2e cards stay fully expanded, and Nelflow adds
  no replacement collapse controls.
- **Stack-First Results** — `Stack Only` by default; choose `Show Linked Native
  Cards` to keep native PF2e cards visible alongside the compact summary.
  This setting never hides messages when native collapse or compact stacks are
  disabled.
- **Basic Save Workflow** — defaults to `Toolbelt Target Helper`; alternatives
  are `Off` and `Legacy Nelflow Resolver (Experimental)`.
- **Toolbelt Basic Save Application** — defaults to `When All Saves Are
  Resolved`; alternatives are per-target, GM confirmation, and Off.
- **Toolbelt Basic Save Sources** — defaults to `Spells and NPC Abilities`;
  choose `Spells Only` to retain Slice 3.1 behavior and leave non-spell NPC
  abilities manual. Migration updates this once only for existing Toolbelt
  workflow worlds and does not change Off or Legacy selections.
- **Automatic Basic Save Damage Roll** — defaults to `All Eligible Sources`
  for a new world. `GM-Authored Sources` limits invocation to source messages
  authored by an active GM; `Off` preserves the prior manual workflow. The
  version-3 migration sets this setting to Off once for existing worlds and
  does not alter Basic Save Workflow, source modes, or Legacy mode. In PF2e
  8.3.0, deterministic direct spell sources are supported; NPC action sources
  remain manual because the system exposes no native item damage method.
- **Guard Toolbelt Damage Controls** is enabled by default. It guards only
  Damage/Half/Double/Triple for an exactly identified, conclusively handled
  target. Disable it to retain normal Toolbelt controls without changing
  Nelflow application, status, records, or Undo.
- **Synchronize Damage with NelCine Impact** (`nelcineImpactSync`) — disabled by
  default. Mechanical timing option for single-target NPC Strikes: prepare
  damage, then commit HP on `nelcine.strikeImpact` (or NelFlow emergency
  timeout). Requires Strike cinematics; otherwise damage applies immediately.
- **Enable NelCine Strike Cinematics** (`nelcineStrikeCinematics`) — **enabled by
  default**. Presentation only. When NelCine is active, supported Strike results
  are delivered once via `nelflow.strikeResolved` (or via direct impact-sync
  broadcast when impact sync owns the transaction). Does not change HP timing
  unless impact sync is also enabled.
- **Enable NelCine Basic-Save Batches** (`nelcineSaveBatchCinematics`) —
  disabled by default. Presentation after existing save mechanics finish.
- **NelCine Basic-Save Batch Minimum Targets**
  (`nelcineSaveBatchMinimumTargets`) — default `2` (range 2–24).
- **Enable NelCine Healing & Condition Cinematics** (`nelcineEffectCinematics`) —
  **enabled by default**. Master gate for post-mechanic effect presentations.
- **Show Healing Cinematics** / **Show Condition Cinematics** — enabled by
  default; sub-gates under the master effect setting.
- **Show Buff & Debuff Cinematics** (`nelcineGenericEffectCinematics`) —
  **enabled by default**; sub-gate for explicitly classified Effect Items.
- **Enable NelCine Combat Action Cinematics** (`nelcineActionCinematics`) —
  **enabled by default**. Presentation after supported combat action checks resolve.
- The old Basic Save Spell Resolver setting remains hidden for migration only.
- **Enable Debug Logging** — disabled by default.

## NelCine Strike cinematics vs impact synchronization

| Setting | Default | Role |
|---|---|---|
| Enable NelCine Strike Cinematics | **true** | Presentation delivery |
| Synchronize Damage with NelCine Impact | **false** | Optional delayed HP commit |
| Enable NelCine Basic-Save Batches | **false** | Save-batch presentation after HP |

Ordinary presentation path:

```text
Hooks.callAll("nelflow.strikeResolved", rawPayload)
```

Impact-sync path (exclusive — never also emits the ordinary hook):

```text
game.nelcine.integrations.nelflow.broadcastStrike(rawPayload, { authoritativeImpact: true, ... })
```

Supported Strike paths: GM NPC single-target; supported character single-target
after authoritative native damage linking. Shared-roll **multi-target Strikes**
do not emit ordinary per-target Strike cinematics in 0.9.1 (NelCine has no
dedicated multi-target Strike contract yet).

Diagnostics:

```js
game.nelflow.integrations.nelcine.getStatus()
game.nelflow.integrations.nelcine.getStrikeDelivery(transactionId) // GM-only
game.nelflow.dev.watchNelCineStrikes()
```

## NelCine basic-save batch integration (0.9.0)

Optional presentation bridge for completed multi-target NPC basic-save effects
(Toolbelt workflow and legacy resolver). **NelCine remains presentation-only.**
**HP applies through the existing NelFlow path before the cinematic emits.**
There is **no batch impact-commit protocol** in this release.

### Eligibility

Emit only when all are true:

1. `nelcineSaveBatchCinematics` is enabled (default **false**).
2. Current user is a GM.
3. NelCine is installed and active.
4. The effect used NelFlow’s supported NPC basic-save workflow.
5. At least `nelcineSaveBatchMinimumTargets` authoritative target results
   completed (default 2).
6. Save type is Fortitude, Reflex, or Will.
7. A stable batch transaction ID exists.
8. Each included target has an authoritative degree of success.
9. The batch has not already been emitted.
10. The batch is complete enough to present without inventing data.

When any requirement fails, existing NelFlow mechanics continue with no
cinematic and no warning spam for NelCine absence.

### One effect / one batch

One completed spell or ability produces at most one batch cinematic. Targets
aggregate under the existing group ID:

- Toolbelt: `toolbelt-basic-save:<damageMessageId>`
- Legacy resolver: `nelflow-save-<sourceMessageId>`
- Fallback allocation (only when a group ID is missing): `nelflow-save-batch-…`

Per-target `resultId` prefers the existing application ID
(`…:target:<tokenId>` / legacy application ID). Duplicate result IDs prevent
emission.

### Ordering, damage, outcomes

- Target order follows NelFlow’s authoritative `targetOrder` / collection order.
- Shared `damageRoll` is the one authoritative shared roll (formula, dice when
  extractable, modifier, rolled total, components). Basic-save scaling is **not**
  applied to the shared total.
- Per-target `appliedTotal` uses recorded HP delta / applied amount after IWR
  (non-negative magnitude). Explicit zero is valid; missing totals are omitted.
- Outcome labels (`none` / `half` / `full` / `double` / `custom`) map from the
  resolver’s mechanical multiplier.
- Consequences are empty in this slice unless authoritative labels already exist
  (max 6). Descriptions and chat HTML are never parsed for consequences.

### Completion and exactly-once emission

Emission runs only after the Toolbelt/legacy parent reaches a terminal complete
(or legacy partial) phase — after per-target applications and Undo metadata.
`Hooks.callAll("nelflow.basicSaveBatchResolved", payload)` fires once per batch
transaction ID. The batch is marked emitted **before** external listeners run;
a throwing NelCine listener does not retry.

More than 24 targets: the first 24 in authoritative order are presented and the
payload records truncation. Mechanics for omitted targets are unchanged.

### Toolbelt / Workbench / Undo / privacy

Toolbelt application, duplicate guards, Apply/Undo controls, and compact turn
stacks are unchanged. Workbench coexistence is unchanged. Emitting a cinematic
creates no Undo and Undo does not replay the cinematic.

Only the eligible GM client constructs the raw hook payload (including DC).
NelCine owns network privacy and per-client redaction. Secret DCs default to
`dcPublic: false`.

### Diagnostics

```js
game.nelflow.integrations.nelcineSaveBatch.getStatus()
game.nelflow.integrations.nelcineSaveBatch.getBatch(transactionId) // GM-only
game.nelflow.dev.inspectSaveBatches() // GM-only
game.nelflow.dev.watchSaveBatchCinematics()
game.nelflow.dev.stopWatchingSaveBatchCinematics()
```

### Limitations

- Aggregation/emission registries are memory-only. A GM reload during the short
  resolution window may skip the cinematic; mechanics and Undo remain intact.
- Primary-GM failover does not transfer in-memory aggregation between clients.
- Toolbelt save rows may omit natural die / modifier; missing fields remain
  valid when the degree is authoritative.
- EXTERNAL / failed applications may omit `appliedTotal`.
- Independent per-target damage rolls (if ever present) are ineligible.

### Manual Foundry checklist

**Baseline**

1. Install NelFlow 0.9.0 and NelCine 0.7.0.
2. Leave **Enable NelCine Basic-Save Batches** disabled.
3. Resolve a multi-target NPC basic-save spell.
4. Confirm damage and Undo unchanged; no batch cinematic.

**Enable**

5. Enable the setting; confirm `game.nelcine.sync.isPrimaryGM()`.
6. Use an NPC spell/ability with 2–6 targets; resolve saves normally.
7. Confirm HP applies immediately; each applied target has Undo.
8. Confirm one NelCine batch cinematic afterward (one source, one shared roll,
   each target once).

**Mixed / zero / order / dedupe**

9. Cover crit success through crit failure; confirm displayed applied totals
   match HP changes (including resistance/weakness/immunity).
10. Confirm immune / zero / no-damage targets show authoritative zeros or omit
    fabricated damage.
11. Confirm target order matches targeting order despite async completion.
12. Re-trigger completion with the same transaction ID; no duplicate cinematic,
    damage, or Undo.

**Toolbelt / privacy / multi-client / absent NelCine**

13. Confirm one shared roll, one apply/Undo per target, no duplicate Apply
    buttons, turn stacks correct.
14. Player clients: hidden source neutralized; hidden target omitted; secret DC
    not delivered; public DC can display when marked.
15. Full vs Quick vs Off presentation modes do not change NelFlow mechanics.
16. Disable NelCine with the NelFlow setting still on; mechanics remain normal
    with no warning spam.
17. Inspect `getStatus()` / `inspectSaveBatches()`; no mutable documents or
    secret full payloads for players.
18. Strike cinematic + batch close together; NelCine queues FIFO; NelFlow does
    not wait on the queue.
19. Confirm throughout: damage before cinematic; NelCine applies neither HP nor
    conditions; no `nelcine.strikeImpact` for this path.

## Safety and Undo

The attack message receives its transaction and immutable target snapshot
before any damage roll begins. The native PF2e DamageRoll is passed through the
same contextual-clone and `Actor#applyDamage` path used by PF2e's chat controls.
Nelflow does not parse chat HTML for mechanics, reconstruct damage, subtract HP
directly, delete native messages, or monkey-patch PF2e.

Compact-row Undo calls the existing Slice 1 Undo for that exact attack
transaction. Current HP and temporary HP must exactly match the recorded
post-application state. A mismatch refuses restoration and marks only that row
Undo Blocked.

## Known limitations

- NPC automation remains limited to GM-authored single-target Strikes. Character
  automation supports active OWNER player-, assistant-GM-, or GM-authored
  single-target Strikes after the user creates native damage; familiars,
  companions, NPCs, hazards, spell/impulse attacks, and multiple targets stay
  manual.
- Strike auto-apply prompts for Shield Block when the target has Raise a Shield
  active (setting Prompt Shield Block on Strike Auto-Apply). Spell attacks,
  save damage, and other reactions (for example Champion) are still not gated.
- Undo restores only guarded HP and temporary HP, not conditions, persistent
  damage, inventories, shield HP, effects, defeated state, or other resources.
- Manual use of PF2e's damage controls while auto-application is disabled is
  not tracked as an automatic application; the row remains Not Applied.
- A user-deleted native message disappears from Results. The row and canonical
  transaction remain intact, and an empty Results disclosure is not shown.
- PF2e application-card revert remains native and available after expansion,
  but does not reconcile Nelflow's separate transaction or stack state.
- Healing, zero-effect application messages without structured applied-damage
  data, and ambiguous concurrent application captures are left unlinked and
  fully native.
- Reloading while resolution is actively in flight reconstructs the last
  durable row but does not replay it, avoiding a duplicate roll or application.
- Chat modules that replace Foundry's standard message header/body structure
  may prevent visual collapse; Nelflow then leaves the native body visible.
- Supplemental Strike metadata indicates associated options, not whether the
  observed outcome currently makes them legal or useful.
- Custom riders without structured PF2e attack effects or recognizable
  semantic roll-note controls cannot be detected safely.
- Native-message focus requires the exact message element to be present in
  Foundry's rendered chat window; the stored record remains available even when
  it is not currently mounted.
- If enhancement fails on an old placeholder-only stack before it receives a
  legitimate projection update, the client attempts a read-only fallback from
  flags but does not write a migration during page load.
- Refreshing during an in-flight native damage call does not resume or transfer
  its ephemeral correlation scope. Nelflow preserves the last durable state
  and does not risk a second native roll.
- Manual PF2e application after a correlation fallback is intentionally not
  tracked as a Nelflow application and has no Nelflow Undo.
- A third party that copies Nelflow's exact namespaced correlation option can
  force safe ambiguity; Nelflow will not choose between two exact candidates.
- The observed external `preUpdateActor` / unqualified `setProperty` console
  error has no matching call or hook in Nelflow's source.
- Slice 3.1 does not resume an in-flight application after reload.
- Persistent and splash damage remain manual.
- Toolbelt 3.52.x does not export its application function or update queue.
  Nelflow revalidates immediately before applying, but cannot atomically lock a
  truly simultaneous manual Toolbelt button click; GM Confirmation is safest
  when manual and automatic application may be mixed.
- Native PF2e application Undo does not synchronize Nelflow's status projection.
- Damage deliberately applied after Enable Manual Damage is not tracked and
  requires GM judgment; Nelflow does not automatically re-guard it.
- Toolbelt target markup replaced by another module fails open, leaving native
  controls functional and the Nelflow status visible.
- PF2e 8.3.0 NPC abilities are supported only as exact `action` item origins.
  Toolbelt 3.52.x does not preserve the originating action-card message ID or
  an exact save mapping for multiple regular rolls, so those cases stay manual.
- Conditions by degree, forced movement, persistent/splash damage, healing,
  and attack-plus-save ability effects are not automated.
- Slice 3.3 supports direct `SpellPF2e` source cards only. Consumable-embedded
  spells and PF2e 8.3.0 NPC `AbilityItemPF2e` sources lack a proven equivalent
  native invocation path and remain manual.
- A user whose PF2e **Show Damage Roll Dialogs** preference is enabled remains
  manual: Nelflow will not open, bypass, or auto-confirm a choice-capable
  damage dialog.
- External-roll correlation without Nelflow's inert origin marker must be
  structurally unique. Concurrent identical unmarked sources become Ambiguous
  and do not autoroll.
- PF2e 8.4.0 character Strike damage cards do not natively persist their
  originating attack-message ID. Nelflow 0.6.3 and later supply it for normal native
  card clicks. Structurally identical unmarked messages or same-user dialogs
  completed out of causal order can still require recovery rather than a
  time/chat-order guess.
- PF2e exposes no conclusive structured Shield Block eligibility signal for
  this workflow beyond Raise a Shield / shield.raised. Nelflow 0.14.16 prompts
  Shield Block for Strike auto-apply when raised; other reactions remain ungated.
- Private/self-roll documents unavailable to the elected GM cannot be applied.
- NelCine basic-save batch cinematics (0.9.0) are presentation-only. HP still
  applies before the cinematic. A GM reload during the short resolution window
  may prevent batch emission; mechanics and Undo remain unaffected. More than
  24 targets truncate presentation to the first 24. No batch impact-commit
  protocol exists yet.
- Shared-roll multi-target Strikes do not emit ordinary NelCine Strike
  cinematics in 0.9.1 (no dedicated multi-target Strike presentation contract).
- Toolbelt versions outside 3.52.0–3.54.1 remain unverified and fail open to
  manual Target Helper controls without disabling NPC Strike cinematics.

## Testing and design documentation

Static checks validate syntax, JSON/localization, imports, module assets,
settings, and safety invariants. They are not Foundry runtime acceptance.

- [Nelflow 0.13.0 combat action cinematic notes](docs/RELEASE_NOTES_0.13.0.md)
- [Nelflow 0.14.23 chat flow and roll readability](docs/RELEASE_NOTES_0.14.23.md)
- [Nelflow 0.14.22 damage interaction repair](docs/RELEASE_NOTES_0.14.22.md)
- [Nelflow 0.14.21 damage resource accounting](docs/RELEASE_NOTES_0.14.21.md)
- [Nelflow 0.14.20 spell-attack native presentation](docs/RELEASE_NOTES_0.14.20.md)
- [Nelflow 0.14.19 default-expanded Strike Results](docs/NELFLOW_0.14.19_DEFAULT_RESULTS_STATE.md)
- [Nelflow 0.14.18 compact Strike row readability](docs/RELEASE_NOTES_0.14.18.md)
- [Nelflow 0.14.17 stack grouping repair](docs/RELEASE_NOTES_0.14.17.md)
- [Nelflow 0.14.16 Shield Block prompt](docs/RELEASE_NOTES_0.14.16.md)
- [Nelflow 0.14.15 stack follow and collapse controls](docs/NELFLOW_0.14.15_STACK_FOLLOW_AND_COLLAPSE.md)
- [Nelflow 0.14.14 Toolbelt 3.54.1 compatibility](docs/RELEASE_NOTES_0.14.14.md)
- [Nelflow 0.14.11 Strike damage applied presentation](docs/RELEASE_NOTES_0.14.11.md)
- [Nelflow 0.14.10 basic-save damage ownership reservation](docs/RELEASE_NOTES_0.14.10.md)
- [Nelflow 0.14.9 basic-save target damage feed](docs/RELEASE_NOTES_0.14.9.md)
- [Nelflow 0.14.8 Toolbelt 3.54.0 compatibility](docs/RELEASE_NOTES_0.14.8.md)
- [Nelflow 0.14.7 basic-save presentation feed](docs/RELEASE_NOTES_0.14.7.md)
- [Nelflow 0.14.6 immediate Strike damage-rolled feed](docs/RELEASE_NOTES_0.14.6.md)
- [Nelflow 0.14.5 two-stage Strike presentation feed](docs/RELEASE_NOTES_0.14.5.md)
- [Nelflow 0.14.4 presentation-neutral Strike feed](docs/RELEASE_NOTES_0.14.4.md)
- [Nelflow 0.14.3 native character Strike notes](docs/RELEASE_NOTES_0.14.3.md)
- [Nelflow 0.12.0 buff & debuff cinematic notes](docs/RELEASE_NOTES_0.12.0.md)
- [Nelflow 0.11.0 healing & condition cinematic notes](docs/RELEASE_NOTES_0.11.0.md)
- [Nelflow 0.10.0 save-batch impact sync notes](docs/RELEASE_NOTES_0.10.0.md)
- [Nelflow 0.9.2 actionable PC Strike notes](docs/RELEASE_NOTES_0.9.2.md)
- [Nelflow 0.9.1 runtime repair notes](docs/RELEASE_NOTES_0.9.1.md)
- [Nelflow 0.9.0 NelCine basic-save batch notes](docs/RELEASE_NOTES_0.9.0.md)
- [Nelflow 0.8.0 NelCine impact commit notes](docs/RELEASE_NOTES_0.8.0.md)
- [Slice 2 architecture](docs/SLICE_002_COMPACT_TURN_STACKS.md)
- [Slice 2 runtime test plan](docs/SLICE_002_TEST_PLAN.md)
- [Slice 2.1 native-card compaction](docs/SLICE_002_1_NATIVE_CARD_COMPACTION.md)
- [Slice 2.1 runtime test plan](docs/SLICE_002_1_TEST_PLAN.md)
- [Slice 2.2 stack-first chat](docs/SLICE_002_2_STACK_FIRST_CHAT.md)
- [Slice 2.2 runtime test plan](docs/SLICE_002_2_TEST_PLAN.md)
- [Slice 2.2.1 reload rehydration](docs/SLICE_002_2_1_RELOAD_REHYDRATION.md)
- [Slice 2.2.1 runtime test plan](docs/SLICE_002_2_1_TEST_PLAN.md)
- [Slice 2.2.2 concurrent damage correlation](docs/SLICE_002_2_2_CONCURRENT_DAMAGE_CORRELATION.md)
- [Slice 2.2.2 runtime test plan](docs/SLICE_002_2_2_TEST_PLAN.md)
- [Slice 1 API findings](docs/SLICE_001_API_FINDINGS.md)
- [Slice 1 regression plan](docs/SLICE_001_TEST_PLAN.md)
- [Slice 3 NPC basic-save resolver](docs/SLICE_003_BASIC_SAVE_SPELL_RESOLVER.md)
- [Slice 3 runtime test plan](docs/SLICE_003_TEST_PLAN.md)
- [Slice 3.1 Toolbelt auto-application](docs/SLICE_003_1_TOOLBELT_AUTO_APPLICATION.md)
- [Slice 3.1 runtime test plan](docs/SLICE_003_1_TEST_PLAN.md)
- [Slice 3.1.1 Toolbelt control guards](docs/SLICE_003_1_1_TOOLBELT_CONTROL_GUARDS.md)
- [Slice 3.1.1 runtime test plan](docs/SLICE_003_1_1_TEST_PLAN.md)
- [Slice 3.2 Toolbelt NPC basic-save abilities](docs/SLICE_003_2_TOOLBELT_NPC_BASIC_SAVE_ABILITIES.md)
- [Slice 3.2 runtime test plan](docs/SLICE_003_2_TEST_PLAN.md)
- [Slice 3.3 deterministic damage autoroll](docs/SLICE_003_3_DETERMINISTIC_DAMAGE_AUTOROLL.md)
- [Slice 3.3 runtime test plan](docs/SLICE_003_3_TEST_PLAN.md)
- [Slice 4.0 / Nelflow 0.6.3 character Strike auto-apply](docs/SLICE_004_0_PLAYER_STRIKE_AUTO_APPLY.md)
- [Nelflow 0.6.3 character Strike runtime test plan](docs/SLICE_004_0_TEST_PLAN.md)
