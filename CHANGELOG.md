# Changelog

Project update log for the IS 201 AI Content Moderation Ethics Simulator.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.4] - 2026-12-19

### Changed

- Embedded the recorded YouTube presentation (`c09Om0Bgxds`) in `index.html`, replacing the pending-upload placeholder, and removed the completed placeholder row from `documents/qa-checklist.md`.
- Updated `Darlene E. Opena` to `Darlene E. Opeña` in `index.html` and `references.html`.

## [0.2.3] - 2026-12-19

### Changed

- Replaced `[Group Name Placeholder]` with `git push origin main` in `index.html` and expanded the Recorded Presentation outline from 4 items to 5 parts matching the team video assignments in `references.html`.
- Replaced the `[TO FILL]` rows in the Declaration of AI Use table in `references.html` with a verified `Google Gemini` entry covering research expansion, variable-fit checking, and HTML/CSS/JS coding assistance while documenting team ownership of scope, primary research, final rules, and automated script verification.
- Added non-visual accessibility attributes on the simulator (`aria-pressed` on `.preset-btn` buttons in `js/simulator-ui.js`; `aria-live="polite"` on `#whyList`, `#whoList`, and `#tradeSummary` in `simulator.html`) without changing visible copy or layout.
- Synced the `README.md` reference count from `30` to `31`, corrected the Rule Matrix column comment in `css/styles.css` (`10-column` to `11-column`), and updated `documents/qa-checklist.md` to track the remaining YouTube embed and final teammate AI-use sign-off.

## [0.2.2] - 2026-12-17

### Changed

- Added team member names (Brigida Balane, Fatima B. Villaremo, and Darlene E. Opena) to the Project Team list in `index.html` and the Who Did What table in `references.html`, replacing the remaining `[Member 3–5 Full Name]` placeholders.
- Removed the completed member-name placeholder rows from `documents/qa-checklist.md`.

## [0.2.1] - 2026-12-10

Merged `review/improvements` (James's PR, `2fe41e5`) into `main` with a follow-up pass resolving the open items from `PROPOSED_MODEL_CHANGES.md`. Of the 20 proposed model changes (`C1-C19` and `C2b`), 17 were accepted as-is, `C3` was kept with a verified citation (`Burrell, 2016`), `C14` was revised from `0` to `+5`, and `C19` neutral labels were refined into plain IS 201 wording.

### Added

- `Burrell (2016)` (_Big Data & Society_, 3(1), 1-12, `https://doi.org/10.1177/2053951715622512`) in `references.html`, `documents/research-brief.md`, and `js/model-data.js` to support `C3` (`V4 Opaque Notice`, `+5` Info Safety).
- In-model citations in `js/model-data.js` for the three references flagged as unused by `scripts/check-refs.mjs`:
  - `Davidson et al. (2017)` in `V1 Aggressive` and `V2 English-Dominant`.
  - `Founta et al. (2018)` in `V2 English-Dominant` alongside `Sap et al. (2019)`.
  - `Disini v. Secretary of Justice (2014)` in `V5 Behavioral Profiling` next to `RA 10175 Sec. 4(c)(4)`.
- This `CHANGELOG.md` with the review matrix for `review/improvements` (James's PR).

### Changed

- Revised `C14` (`V3 Proactive Borderline Review` Info Safety) from `0` to `+5` (Tier 1 Minor) so proactive screening stays distinct from `Appeals-Only` (`0`) and matches the stakeholder explanation in `js/engine.js`.
- Refined `C19` scenario labels into plain IS 201 terminology: `Scenario A: Full Automation`, `Scenario B: Maximum Safety`, and `Scenario C: Privacy & Due Process`.
- Removed the 6 raw `NEEDS SOURCE` labels from `js/model-data.js` and the `model.html` Rule Matrix intro, rewriting them as plain modeling assumptions where commercial platform benchmarks are unavailable.
- Updated `"IEEE-CS/ACM Code"` in `js/engine.js` to `"ACM/IEEE-CS SE Code (1999)"`.
- Synced `documents/model-rules-and-evidence.md`, `documents/research-brief.md`, `documents/qa-checklist.md`, and `README.md` to match the final weights, `Int 4 (-10)`, preset names, worked examples, `Burrell (2016)`, and the `50` highest-minimum check.
- Moved `QA_CHECKLIST.md` to `documents/qa-checklist.md` (matching the lowercase-hyphenated naming in `documents/`) and marked completed automated and documentation checks.

### Removed

- Removed temporary `PROPOSED_MODEL_CHANGES.md` from `main` after recording all `C1-C19` decisions in this changelog.

### Fixed

- Updated the year parser in `scripts/check-refs.mjs` so Supreme Court case entries formatted as `(Supreme Court of the Philippines, February 11, 2014)` extract `2014` properly. All 31 references now pass with 0 unused and 0 unmatched entries.

### Review Matrix: `review/improvements` (James's PR)

#### Model Weights and Presets (`C1-C19`, `C2b`)

| ID  | Rule / Item                                          | `main`                                               | James's PR (`2fe41e5`)                                | Final                 | Decision         | Reason                                                                                                                              |
| :-- | :--------------------------------------------------- | :--------------------------------------------------- | :---------------------------------------------------- | :-------------------- | :--------------- | :---------------------------------------------------------------------------------------------------------------------------------- |
| C1  | `V1 Balanced` (`gov, saf`)                           | `+5, +5`                                             | `0, 0`                                                | `0, 0`                | Accepted         | Makes `Balanced` a true all-zero reference choice instead of a free middle setting.                                                 |
| C2  | `V3 Appeals-Only` (`mod`)                            | `0`                                                  | `-5`                                                  | `-5`                  | Accepted         | Appeal queues still expose BPO reviewers to graphic content (Roberts, 2019; Steiger et al., 2021).                                  |
| C2b | `V3 Proactive` (`env`)                               | `-5`                                                 | `0`                                                   | `0`                   | Accepted         | Human review adds no meaningful AI compute load.                                                                                    |
| C3  | `V4 Opaque Notice` (`saf`)                           | `0`                                                  | `+5` (`NEEDS SOURCE`)                                 | `+5` (Burrell, 2016)  | Accepted + Cited | Kept `+5` so no option dominates another, backed by Burrell (2016) on opacity as an anti-gaming defense.                            |
| C4  | `V4 AI Disclosure` (`gov`)                           | `+5`                                                 | `0`                                                   | `0`                   | Accepted         | Makes `AI Disclosure Only` the all-zero reference choice for `V4`.                                                                  |
| C5  | `V2 English / Multi` (`gov`)                         | `-5 / +5`                                            | `0 / 0`                                               | `0 / 0`               | Accepted         | Language coverage affects error rates, not notices or appeals.                                                                      |
| C6  | `V2 Multilingual` (`mod`)                            | `+5`                                                 | `0`                                                   | `0`                   | Accepted         | Training-data language does not reduce BPO graphic-queue exposure.                                                                  |
| C7  | `V3 Appeals-Only` (`saf`)                            | `+5`                                                 | `0`                                                   | `0`                   | Accepted         | Appeals restore wrongly removed posts; they do not catch missed harmful content.                                                    |
| C8  | `V4 Opaque / SoR` (`eq`)                             | `-5 / +5`                                            | `0 / 0`                                               | `0 / 0`               | Accepted         | Transparency helps document bias (already counted in Governance) rather than changing classifier accuracy.                          |
| C9  | `V4 Statement of Reasons` (`saf`)                    | `+5`                                                 | `0`                                                   | `0`                   | Accepted         | EU DSA Art. 17 and Santa Clara Principles are due-process standards, not harm-reduction tools.                                      |
| C10 | `V1 Aggressive` (`eq`)                               | `-10`                                                | `-5`                                                  | `-5`                  | Accepted         | `Int 1` (`-15`) already covers the compounded English-only dialect penalty; removes double-counting and stops Preset A clamping.    |
| C11 | `V1 Lenient / Aggressive` (`env`)                    | `+5 / -5`                                            | `0 / 0`                                               | `0 / 0`               | Accepted         | A cutoff threshold alone does not change inference compute (multi-pass LLM load is already in `Int 5`).                             |
| C12 | `V5 Content-Only` (`gov, env`) / `Profiling` (`env`) | `+5, +5` / `-5`                                      | `0, 0` / `0`                                          | `0, 0` / `0`          | Accepted         | Stops double-counting RA 10173 privacy under Governance and drops unsourced `env` shifts.                                           |
| C13 | Safety stack (`V1, V2, V6`)                          | `+-15 / +-10 / +10,+15`                              | `+-10 / +-5 / +5,+10`                                 | `+-10 / +-5 / +5,+10` | Accepted         | Stops Preset B Safety from overflowing past 100 (`raw 115 -> 100`); keeps Profiling (`+15`) as the main safety lever.               |
| C14 | `V3 Proactive` (`saf`)                               | `+10`                                                | `0` (`NEEDS SOURCE`)                                  | `+5` (Minor)          | Revised          | Keeps a modest safety lift over `Appeals-Only` (`0`) because proactive review catches coded harm before it spreads (Roberts, 2019). |
| C15 | `V6` (`eq` all 3; `Light gov`)                       | `-5,+5,+5`; `+5`                                     | `0, 0, 0`; `0`                                        | `0, 0, 0`; `0`        | Accepted         | No listed source compares dialect accuracy across architectures; `Light gov +5` had no stated mechanism.                            |
| C16 | `V6 Hybrid / LLM` (`mod`)                            | `+5 / +5`                                            | `0 / 0`                                               | `0 / 0`               | Accepted         | Moderator exposure is set by `V3`, not model architecture.                                                                          |
| C17 | `V6 Hybrid` (`env`)                                  | `0`                                                  | `-5`                                                  | `-5`                  | Accepted         | Escalated posts run on a generative LLM (~23.5x classifier energy; Luccioni et al., 2024).                                          |
| C18 | `Int 4` (`Profiling x Opaque`, `priv`)               | `-15` (Major)                                        | `-10` (Moderate)                                      | `-10` (Moderate)      | Accepted         | Profiling (`-15`) and Opaque (`-10`) already penalize each risk on its own; keeps Preset B Privacy at `5`.                          |
| C19 | Preset names                                         | Cost-Cutting / Max Surveillance / Human-Centered 5IR | Automation-First / Safety-Maximizing / Rights-Forward | Full Automation / Maximum Safety / Privacy & Due Process | Accepted + Refined | Kept neutral naming while replacing hyphenated terms with plain IS 201 wording.                                                     |

#### Code, UI, Accessibility, References, and Docs

| Area                                                                                                 | James's PR (`2fe41e5`)                                                                                                 | Decision              | Follow-Up Done                                                                                                                                              |
| :--------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------- | :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Per-effect notes and "Why Scores Changed" (`js/model-data.js`, `js/engine.js`, `js/simulator-ui.js`) | Replaced hardcoded explanation snippets with auto-generated per-option deltas and `effectNotes`.                       | Accepted + Revised    | Removed raw `NEEDS SOURCE` text from live notes, cited Burrell (2016) on `V4 Opaque`, and added the `C14` note.                                             |
| Live stats and Rule Matrix (`model.html`, `js/model-page.js`)                                        | Added "Why Each Effect" column and computed 324-combo min/max/mean and highest minimum live in browser.                | Accepted + Minor Edit | Removed the `NEEDS SOURCE` sentence from the `model.html` intro.                                                                                            |
| Accessibility and indicator palette (`css/styles.css`, `simulator.html`, `js/simulator-ui.js`)       | Switched indicator bars to a 6-hue color-blind-safe palette (no red/green), added radar caption and live `aria-label`. | Accepted              | None needed.                                                                                                                                                |
| AI-use declaration (`references.html`)                                                               | Added deterministic-scoring note and replaced AI-use rows with `[TO FILL]` placeholders.                               | Accepted              | Kept as-is so the group fills in real tool usage before submission.                                                                                         |
| Reference check (`references.html`, `scripts/check-refs.mjs`)                                        | Added `check-refs.mjs` and flagged 3 uncited entries plus an undated ACM/IEEE-CS mention.                              | Accepted + Completed  | Cited Davidson (2017), Founta (2018), Disini (2014), added `(1999)` to ACM/IEEE-CS, added Burrell (2016), and fixed court-date parsing in `check-refs.mjs`. |
| Audit and QA files (`scripts/audit-model.mjs`, `PROPOSED_MODEL_CHANGES.md`, `QA_CHECKLIST.md`)       | Added 324-combo audit script, change proposal doc, and release QA checklist.                                           | Accepted + Reorganized | Retired `PROPOSED_MODEL_CHANGES.md` into `CHANGELOG.md`; moved `QA_CHECKLIST.md` to `documents/qa-checklist.md` and marked completed checks.                 |
| Canonical docs (`documents/model-rules-and-evidence.md`, `documents/research-brief.md`)              | Left unedited pending group sign-off on weights.                                                                       | Completed             | Synced all rule tables, `Int 4`, worked examples, Burrell (2016), and `50` highest-minimum stats.                                                           |

#### Audit Comparison

| Check                                   | `main`                        | James's PR (`2fe41e5`)        | Final                         |
| :-------------------------------------- | :---------------------------- | :---------------------------- | :---------------------------- |
| Dominated options                       | 1                             | 0 (unsourced `C3`)            | 0 (Burrell, 2016)             |
| Zero-cost non-reference options         | 4                             | 0                             | 0                             |
| Clamped combinations (of 324)           | 36                            | 6                             | 6                             |
| Presets that clamp                      | 2 (`presetA`, `presetB`)      | 0                             | 0                             |
| Scenario A (`Full Automation`)          | `0 / 20 / 75 / 60 / 30 / 30`  | `5 / 15 / 75 / 60 / 35 / 30`  | `5 / 15 / 75 / 60 / 35 / 30`  |
| Scenario B (`Maximum Safety`)           | `60 / 35 / 0 / 30 / 100 / 0`  | `65 / 30 / 15 / 20 / 95 / 5`  | `65 / 30 / 15 / 20 / 100 / 5` |
| Scenario C (`Privacy & Due Process`)    | `80 / 95 / 45 / 60 / 75 / 85` | `70 / 80 / 35 / 45 / 50 / 85` | `70 / 80 / 35 / 45 / 50 / 85` |
| Highest minimum across all 6 indicators | 60                            | 50                            | 50                            |
| `NEEDS SOURCE` labels in live UI        | 0                             | 6                             | 0                             |
| Reference check (`check-refs.mjs`)      | 3 uncited                     | 3 uncited                     | 0 unused, 0 unmatched (31/31) |

## [0.2.0] - 2026-12-09

Initial pull request on `review/improvements` (`2fe41e5`, authored by `jamescodey`).

### Added

- Per-effect `effectNotes` in `js/model-data.js`, rendered in `simulator.html` ("Why Scores Changed") and `model.html` ("Why Each Effect").
- Browser-side 324-combination stats calculation (`renderStats`) in `js/model-page.js`.
- Dynamic `role="img"` and `aria-label` updates on the radar SVG in `js/simulator-ui.js`.
- Audit and QA tooling: `scripts/audit-model.mjs`, `scripts/check-refs.mjs`, `PROPOSED_MODEL_CHANGES.md`, and `QA_CHECKLIST.md`.

### Changed

- Rebalanced model weights (`C1-C19`, `C2b`) to remove golden-mean bias, zero unsupported secondary effects, and cut clamping from 36 to 6 of 324 combinations.
- Renamed presets neutrally (`Automation-First`, `Safety-Maximizing`, `Rights-Forward`).
- Replaced indicator bar colors in `css/styles.css` with a 6-hue color-blind-safe palette and added a clarifying caption under the radar chart in `simulator.html`.
- Replaced pre-filled AI-use rows in `references.html` with `[TO FILL]` placeholders and added an explicit note that scores are rule-based rather than AI-generated.

## [0.1.0] - 2026-12-08

Initial release on `main` (`054c252` to `a146a93`, 2026-12-02 to 2026-12-08).

### Added

- Four-page vanilla HTML/CSS/JS site (`index.html`, `simulator.html`, `model.html`, `references.html`) with 6 decision variables, 6 consequence indicators, 5 variable interactions, and 3 worked presets (`054c252`).
- Light/dark theme toggle, JS cleanup, and mobile responsive layout (`0c29a18`).
- Four-tier weight scale table (`957d87f`) and SVG favicon (`a146a93`).

### Changed

- Replaced simulator option toggles with segmented sliders and updated simulator button styling (`7dea99b`, `dccde37`).
- Updated `README.md` and page copy (`0910000`, `d4ad56d`).

### Fixed

- Radar chart SVG text legend overflow (`6fbf0da`).
- Markdown formatting in `documents/` (`3731f68`).
