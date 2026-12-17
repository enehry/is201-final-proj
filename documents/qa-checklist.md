# QA Checklist

Manual checks to run before each release. Serve the site locally first (for example
`python -m http.server 8765`, then open `http://127.0.0.1:8765/`), or test the live
GitHub Pages URL. Run both scripts first:

```bash
node scripts/audit-model.mjs   # expected scores below come from this
node scripts/check-refs.mjs    # unused / missing references
```

Expected values below match the approved weights on `main` (see `CHANGELOG.md` for change history).

## 0. Automated and Documentation Checks (Completed)

- [x] `node scripts/audit-model.mjs` passes: 0 dominated options, 0 zero-cost non-reference options, 6 of 324 combinations clamp, 0 presets clamp, highest possible minimum is `50`.
- [x] `node scripts/check-refs.mjs` passes: all 31 references in `references.html` are cited in the model with 0 unused and 0 unmatched entries.
- [x] Raw `NEEDS SOURCE` labels removed from `js/model-data.js` and `model.html` (C3 cited to Burrell, 2016; remaining unbenchmarked estimates labeled as modeling assumptions).
- [x] `documents/model-rules-and-evidence.md` and `documents/research-brief.md` synced with `js/model-data.js` weights, `Int 4 (-10)`, preset names, worked examples, and `50` highest-minimum proof.
- [x] `PROPOSED_MODEL_CHANGES.md` retired into `CHANGELOG.md`; checklist standardized as `documents/qa-checklist.md`.

## 1. Presets load

Open `simulator.html`, click each preset button, and confirm that the button is highlighted
and the six scores match. Then open `simulator.html?preset=<id>` directly and check again.

| Preset                            | URL id    | I1 Eq | I2 Gov | I3 Env | I4 Mod | I5 Saf | I6 Priv | Interactions shown  |
| :-------------------------------- | :-------- | ----: | -----: | -----: | -----: | -----: | ------: | :------------------ |
| Scenario A: Full Automation       | `presetA` |     5 |     15 |     75 |     60 |     35 |      30 | Int 1               |
| Scenario B: Maximum Safety        | `presetB` |    65 |     30 |     15 |     20 |    100 |       5 | Int 3, Int 4, Int 5 |
| Scenario C: Privacy & Due Process | `presetC` |    70 |     80 |     35 |     45 |     50 |      85 | Int 2               |
| Reset Default                     | (none)    |    40 |     55 |     50 |     45 |     40 |      65 | none                |

- [ ] Each preset matches the table.
- [ ] "Reset Default" returns to the default row.
- [ ] No indicator trace says "clamped" for any preset.

## 2. Each interaction triggers under its condition

Start from **Reset Default** (Balanced, English-Dominant, Appeals-Only, AI Disclosure,
Content-Only, Hybrid). Change only what is listed, check the result, then reset.

| Interaction                               | Change from default                    | Expect                                                         | Negative check (should NOT trigger) |
| :---------------------------------------- | :------------------------------------- | :------------------------------------------------------------- | :---------------------------------- |
| Int 1 Compounded Dialect Censorship       | V1 → Aggressive                        | Equity trace shows `−15 [Int 1]`; card in "Why Scores Changed" | V1 Aggressive + V2 Multilingual     |
| Int 2 Meaningful Human Oversight          | V4 → Statement of Reasons + Audit      | Governance trace shows `+10 [Int 2]`                           | V4 SoR + V3 Fully Automated         |
| Int 3 Proactive Queue Surge               | V1 → Aggressive, V3 → Proactive        | Mod. Wellbeing trace shows `−15 [Int 3]`                       | V3 Proactive + V1 Balanced          |
| Int 4 Opaque Behavioral Profiling Risk    | V4 → Opaque, V5 → Network & Behavioral | Privacy trace shows `−10 [Int 4]`                              | V5 Profiling + V4 AI Disclosure     |
| Int 5 Multi-Pass Multimodal Compute Surge | V1 → Aggressive, V6 → Multimodal LLM   | Env. Sust. trace shows `−10 [Int 5]`                           | V6 LLM + V1 Lenient                 |

Note: any row that sets V1 → Aggressive also fires Int 1, because the default is English-Dominant.
That is expected.

- [ ] All five trigger, and all five negative checks do not.
- [ ] The mobile dock (≤ 960 px) shows the right "N interactions active" count.

## 3. "Why scores changed" and effect notes

- [ ] Each of the six selected options appears with its nonzero effects and a one-line note.
- [ ] Balanced and AI Disclosure show "Reference option: no shift from baseline".
- [ ] The numbers in the list match each indicator's trace line.

## 4. model.html numbers match the simulator

- [ ] Worked Scenarios A, B and C show the same final scores as section 1.
- [ ] Each "Load in Simulator" button opens the simulator with the matching preset highlighted.
- [ ] The rule matrix values for one option per variable match the trace values in the simulator for that option.
- [x] Every nonzero rule-matrix value has a line in "Why Each Effect", with no raw `NEEDS SOURCE` tags remaining.
- [x] Interaction table: Int 4 shows Moderate, −10.
- [x] Stats table: min/max/mean match `node scripts/audit-model.mjs` section (f). The "highest possible minimum" sentence shows 50.

## 5. Links

- [ ] Header nav on all 4 pages: Home, Simulator, How the Model Works, References & Info (the active page is marked).
- [ ] Home: "Launch Simulator" and "Inspect Rules & Evidence" buttons.
- [ ] Simulator: "Inspect Rule Weights" goes to `model.html#rules`.
- [ ] References: every external link (DOIs, eur-lex, officialgazette, lawphil, etc.) opens in a new tab and resolves.
- [ ] References: the "How the Model Works" link in the AI-use declaration works.

## 6. Accessibility and layout

- [ ] Tab through each page: every link, button and slider shows a visible focus outline (light and dark theme). Slider focus shows on the slider thumb.
- [ ] Radar chart: inspect the SVG. `role="img"` is present, and its `aria-label` lists all six current scores and changes when you move a slider.
- [ ] Indicator colors: six distinct hues (blue, indigo, gold, orange, magenta, brown) and no red or green. The line under the dashboard says colors only identify indicators.
- [ ] At 375 px wide (DevTools device toolbar), no horizontal scrolling on index, simulator, model and references, in both themes. Wide tables become stacked cards.
- [ ] DevTools console shows no errors on any of the 4 pages.
- [ ] Theme toggle switches and persists across pages.

## 7. Placeholders still to fill (do not ship with these)

| Placeholder                           | File              | Section / location                                                                                                                                                                  |
| :------------------------------------ | :---------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Group name `[Group Name Placeholder]` | `index.html`      | Hero aside "Project Team", panel header (around line 91)                                                                                                                            |
| YouTube embed                         | `index.html`      | "Recorded Presentation and Demo" → `.video-frame`. Replace the placeholder heading and caption with the commented `<iframe>` and set `YOUR_YOUTUBE_VIDEO_ID` (around lines 232–249) |
| AI-use rows `[TO FILL]`               | `references.html` | "Declaration of AI Use" table. The previous ChatGPT / Gemini wording is kept in an HTML comment above the table for reference                                                       |
