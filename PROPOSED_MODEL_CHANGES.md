# Proposed Model Changes (branch `review/improvements`)

**Status: proposals for the group to approve. Nothing here is committed.**
Weights are the group's ethical judgments. Every change below is already applied in
`js/model-data.js` so you can see the effect in the simulator. Each one is tagged in
the code with a `// CHANGE Cn: was ...` comment, so you can revert it on its own by
restoring the old value. To revert all model changes at once:
`git checkout main -- js/model-data.js`.

Citations only use sources already in `references.html`. Where no listed source
supports an effect, the entry says **NEEDS SOURCE**.

## Goals and results

| Target | Before | After |
| :--- | :--- | :--- |
| Dominated options (same variable, ≥ on all 6) | 1 (Disclosure dominates Opaque) | 0 |
| Options with no cost (excluding all-zero reference options) | 4 | 0 (Balanced and AI Disclosure are all-zero references) |
| Presets with ≥ 2 indicators below 50 | A, B (C had 1) | A, B, C |
| Combinations that clamp at 0 or 100 | 36 of 324 | 6 of 324 |
| Presets that clamp | A (Equity), B (Safety) | none (range 5–95) |
| Highest possible minimum across all 6 indicators | 60 | 50 |

## Weight changes

Indicator ids: eq = I1 Equity, gov = I2 Governance, env = I3 Environment,
mod = I4 Moderator Wellbeing, saf = I5 Information Safety, priv = I6 Privacy & Speech.

### Step 1: remove the "golden mean" bias

| ID | Rule | Before → After | Reason | Citation |
| :--- | :--- | :--- | :--- | :--- |
| C1 | V1 Balanced gov, saf | +5 → 0, +5 → 0 | Make Balanced the true reference option (all zeros) so the middle setting is not free. | Structural (no citation needed) |
| C2 | V3 Appeals-Only mod | 0 → −5 | Appeal queues still expose BPO reviewers to contested graphic content. | Roberts (2019); Steiger et al. (2021) |
| C3 | V4 Opaque Notice saf | 0 → +5 | Gives Opaque a stated advantage: withholding specific grounds may make it harder for coordinated networks to probe and evade rules. Without this, AI Disclosure dominates Opaque. | **NEEDS SOURCE.** Alternative: keep 0 and document that Opaque is dominated on purpose. |
| C4 | V4 AI Disclosure gov | +5 → 0 | Make Disclosure the V4 reference option (all zeros), as with Balanced. | Structural |
| C17 | V6 Hybrid env | 0 → −5 | The escalated share runs on a generative model (~23.5× a classifier per inference), on top of classifying every post. | Luccioni et al. (2024, Table 2) |
| C19 | Preset names | A "Cost-Cutting Automated" → "Automation-First"; B "Max Surveillance & Safety" → "Safety-Maximizing"; C "Human-Centered 5IR / DSA" → "Rights-Forward" | Neutral labels, so no name signals the right answer. | n/a |

### Step 2: effects with no supportable per-effect reason (set to 0)

| ID | Rule | Before → After | Reason | Citation |
| :--- | :--- | :--- | :--- | :--- |
| C5 | V2 English gov / Multilingual gov | −5 / +5 → 0 / 0 | Evidence is about classification accuracy, not notices, appeals, or audits. | none found |
| C6 | V2 Multilingual mod | +5 → 0 | No mechanism by which training-data language reduces moderator exposure. | none found |
| C7 | V3 Appeals-Only saf | +5 → 0 | Appeals restore wrongly removed posts. They do not reduce harmful content. | none found |
| C8 | V4 Opaque eq / SoR eq | −5 / +5 → 0 / 0 | Transparency helps people document disparate impact but does not change error rates. The effect is indirect and already counted on Governance. | none found |
| C9 | V4 Statement of Reasons saf | +5 → 0 | EU DSA and the Santa Clara Principles are due-process standards, not harm-reduction ones. | none found |
| C11 | V1 Lenient env / Aggressive env | +5 / −5 → 0 / 0 | A cutoff by itself does not change compute. The LLM multi-pass case is already Int 5. | none found |
| C12 | V5 Content-Only gov, env / Profiling env | +5, +5 / −5 → 0, 0 / 0 | Content-Only gov double-counts the RA 10173 effect already on Privacy. Neither env effect has a source (Profiling zeroed too, for symmetry). | none found |
| C14 | V3 Proactive saf | +10 → 0 | Borderline review both restores wrongly removed posts and catches missed harm, so the net direction is unknown. | **NEEDS SOURCE** if the group wants a nonzero value |
| C15 | V6 eq (Light −5, Hybrid +5, LLM +5) and Light gov +5 | → 0 | No listed source compares dialect accuracy across architectures. Light's governance bonus had no stated reason. | **NEEDS SOURCE** to restore |
| C16 | V6 Hybrid mod / LLM mod | +5 / +5 → 0 / 0 | Human exposure is set by V3 (oversight), not by model architecture. | none found |
| C2b | V3 Proactive env | −5 → 0 | Human review adds no meaningful compute. | none found |

Effects **kept** with a note in `effectNotes`, but they rest on assumptions the group should be aware of:
- V2 English env +5 / Multilingual env −5 (wider language coverage adds compute): **NEEDS SOURCE** for a multilingual-specific figure.
- V6 Light saf −10, Hybrid saf +5, LLM saf +10 (accuracy differences between architectures): **NEEDS SOURCE**. Luccioni et al. (2024) cover energy only.
- V2 Multilingual priv +5 / English priv −5: justified through the speech part of I6 (fewer wrongful removals). It overlaps with Equity, so the group may prefer 0.

### Step 3: reduce clamping

| ID | Rule | Before → After | Reason | Citation |
| :--- | :--- | :--- | :--- | :--- |
| C10 | V1 Aggressive eq | −10 → −5 | Int 1 already carries the compounded dialect penalty, so −10 double-counted it. Now symmetric with Lenient +5. Fixes Preset A Equity (raw −10 → 5). | Sap et al. (2019) |
| C13 | Safety stack: Lenient −15→−10, Aggressive +15→+10, English −10→−5, Multilingual +10→+5, Hybrid +10→+5, LLM +15→+10 | see left | Six of six variables pushed Safety the same way, so Preset B reached raw 115, clamped to 100 (now 95). V2's safety gain overlaps with its Equity gain, and V6's accuracy gains are unsourced. Profiling keeps +15, the best-evidenced safety lever. | Ong & Cabañes (2018); Meta CIB reports (kept at +15) |
| C18 | Int 4 (Profiling × Opaque) priv | −15 (Major) → −10 (Moderate) | Profiling (−15) and Opaque (−10) already penalize each risk on its own. At −15, Preset B Privacy hit 0. | RA 10173 (unchanged) |

Tier wording is unchanged: every effect is still 0, ±5, ±10, ±15 or ±20. The four tier examples on
`model.html` (SoR env −5, Automated eq −10, Profiling priv −15, LLM/Light env ∓20) are all still true.

### Remaining clamping (6 of 324)
All 6 are Privacy below 0 when Aggressive + Opaque + Profiling (+ Int 4) combine with Automated or
English-only or the LLM. No preset is affected. If the group wants 0 clamping, the smallest fix is
Opaque priv −10 → −5. That isn't applied, because Opaque's privacy cost is well supported.

## Audit: Before

```text
========================================================================
MODEL AUDIT  (324 combinations, baseline 50)
========================================================================

(a) Options that weakly dominate another option of the same variable
    (>= on all 6 indicators, > on at least one; main effects only)
    - V4 "AI Disclosure Only" dominates "Opaque Notice"

    Including interactions + clamping across all other-variable contexts:
    - V4 "AI Disclosure Only" dominates "Opaque Notice" in every context

(b) Options with no negative main effect on any indicator
    - V1 "Balanced"
    - V3 "Appeals-Only Review"
    - V4 "AI Disclosure Only"
    - V6 "Hybrid Triage (Classifier → LLM)"

(c) Clamping at 0 or 100
    Combinations with any clamped indicator: 36 of 324  (40 clamped indicator values)
    presetA CLAMPS: eq raw -10 -> 0
    presetB CLAMPS: saf raw 115 -> 100
    presetC no clamping

(d) Indicator scores per preset
    preset        eq   gov   env   mod   saf  priv   name
    presetA        0    20    75    60    30    30   Preset A: Cost-Cutting Automated
    presetB       60    35     0    30   100     0   Preset B: Max Surveillance & Safety
    presetC       80    95    45    60    75    85   Preset C: Human-Centered 5IR / DSA
    default       45    65    60    55    50    65   DEFAULT_STATE

(e) Indicators scoring >= 60 (and < 50) per preset
    presetA >=60: 2 [env, mod]   <50: 4 [eq, gov, saf, priv]
    presetB >=60: 2 [eq, saf]   <50: 4 [gov, env, mod, priv]
    presetC >=60: 5 [eq, gov, mod, saf, priv]   <50: 1 [env]

(f) Per-indicator range across all combinations (final scores; raw range in brackets)
    eq    min   0  max  90  mean  46.8   [raw -15 .. 90]
    gov   min   0  max 100  mean  53.9   [raw 0 .. 105]
    env   min   0  max  85  mean  45.6   [raw -5 .. 85]
    mod   min  20  max  80  mean  55.8   [raw 20 .. 80]
    saf   min   0  max 100  mean  63.6   [raw 0 .. 120]
    priv  min   0  max 100  mean  47.9   [raw -20 .. 100]
    Highest possible minimum across all six indicators: 60
```

## Audit: After

```text
========================================================================
MODEL AUDIT  (324 combinations, baseline 50)
========================================================================

(a) Options that weakly dominate another option of the same variable
    (>= on all 6 indicators, > on at least one; main effects only)
    none

    Including interactions + clamping across all other-variable contexts:
    none

(b) Options with no negative main effect on any indicator
    - V1 "Balanced"  (all zeros: reference option)
    - V4 "AI Disclosure Only"  (all zeros: reference option)

(c) Clamping at 0 or 100
    Combinations with any clamped indicator: 6 of 324  (6 clamped indicator values)
    presetA no clamping
    presetB no clamping
    presetC no clamping

(d) Indicator scores per preset
    preset        eq   gov   env   mod   saf  priv   name
    presetA        5    15    75    60    35    30   Preset A: Automation-First
    presetB       65    30    15    20    95     5   Preset B: Safety-Maximizing
    presetC       70    80    35    45    50    85   Preset C: Rights-Forward
    default       40    55    50    45    40    65   DEFAULT_STATE

(e) Indicators scoring >= 60 (and < 50) per preset
    presetA >=60: 2 [env, mod]   <50: 4 [eq, gov, saf, priv]
    presetB >=60: 2 [eq, saf]   <50: 4 [gov, env, mod, priv]
    presetC >=60: 3 [eq, gov, priv]   <50: 2 [env, mod]

(f) Per-indicator range across all combinations (final scores; raw range in brackets)
    eq    min   0  max  80  mean  46.7   [raw 0 .. 80]
    gov   min   5  max  85  mean  46.4   [raw 5 .. 85]
    env   min  10  max  75  mean  45.6   [raw 10 .. 75]
    mod   min  20  max  70  mean  48.3   [raw 20 .. 70]
    saf   min  10  max  95  mean  54.2   [raw 10 .. 95]
    priv  min   0  max 100  mean  48.5   [raw -15 .. 100]
    Highest possible minimum across all six indicators: 50
```

## Cite or remove

Output of `node scripts/check-refs.mjs` after the changes:

```text
========================================================================
REFERENCE CHECK  (30 entries in references.html)
========================================================================

(a) References never cited in the model or on any page:
    - Davidson, T., Warmsley, D., Macy, M., & Weber, I. (2017). Automated hate speech detection ...
    - Founta, A. M., Djouvas, C., Chatzakou, D., Leontiadis, I., Blackburn, J., Stringhini, G., ...
    - Disini v. Secretary of Justice , G.R. No. 203335 (Supreme Court of the Philippines, Februa...

    References cited on pages but never in the model (model-data.js / engine.js):
    none

(b) Author/year citations with no matching reference entry:
    none
```

None of these entries were deleted. Options for each:

| Reference | Current use | Rule it could support |
| :--- | :--- | :--- |
| Davidson et al. (2017) | Not cited anywhere | V1 Aggressive priv −15 / eq −5: classifiers confuse offensive language with hate speech, which drives over-removal. Could be added to V1 Aggressive evidence. |
| Founta et al. (2018) | Not cited anywhere | V2 Multilingual assumption (annotation quality and label taxonomy for abusive speech). Group to check it supports the claim before citing. |
| Disini v. Secretary of Justice (2014) | Not cited anywhere | V5 Profiling priv −15 and the RA 10175 scope note: the Court's ruling on RA 10175 (including warrantless real-time traffic-data collection) bears on behavioral profiling. Group to verify the exact holdings before citing. |
| ACM/IEEE-CS SE Code (1999) | index.html stakeholder table, plus an un-dated "IEEE-CS/ACM Code" mention in the engine's virtue-lens text | Add "(1999)" to the virtue-lens text in `js/engine.js`, or cite it in V6/V4 concepts (product quality, honesty about system limits). Otherwise remove it. |

## Decisions the group needs to make
1. Approve or reject each change C1–C19 above.
2. **C3 (Opaque saf +5) needs a source.** If you can't find one, revert C3 and state on `model.html` that Opaque is dominated on purpose. That would leave one dominated option.
3. Whether to restore any zeroed effect (C5–C16) once you have a source for it.
4. Whether Preset C (Rights-Forward: 70/80/35/45/50/85) still reads as "the answer". It now has two indicators below 50, and Safety sits at baseline.
5. Cite or remove the four references above.
6. After approval, sync `documents/model-rules-and-evidence.md` and `documents/research-brief.md`. They still list the old weights, the old preset names, worked examples and the "highest minimum = 60" claim. They were not edited on this branch.
