# AI Content Moderation Ethics Simulator

**Course:** IS 201: Computer Ethics (AY 2026–2027)  
**Faculty-in-Charge:** Dr. Reinald Adrian Pugoy, Faculty of Information and Communication Studies (FICS), University of the Philippines Open University  
**Scenario:** #10, Content Moderation (AI detection of misinformation, hate speech, and harmful content in the Philippines and Southeast Asia)

## Overview

This repository contains a rule-based Ethics Simulator built in plain HTML, CSS, and JavaScript for direct hosting on GitHub Pages with zero build steps. It models how six platform design decisions distribute ethical benefits and burdens across six independent indicators grounded in IS 201 pillars, empirical literature, and Philippine and international governance standards.

> **Hypothetical Index Notice:** All `0–100` scores in this simulator are researcher-assigned, illustrative trade-off indices starting from a neutral baseline of `50`. Cited literature informs rule direction and rationale rather than exact numerical point values (`±5`, `±10`, `±15`, `±20`). Scores are not validated empirical predictions or platform KPIs.

## Website Pages

1. **[index.html](./index.html) (Home):** Project overview, team details, Philippine and Southeast Asian context, affected stakeholders, and recorded presentation embed.
2. **[simulator.html](./simulator.html) (Interactive Simulator):** Six decision variables (`324` total configurations), three contrasting presets, six independent `0–100` consequence indicators with a live six-axis SVG radar chart, inline arithmetic traces, a live bottom score dock on mobile/tablet viewports, triggered interaction alerts, stakeholder analysis, and dynamic mapping to four ethical lenses (Consequentialism, Deontology, Virtue Ethics, and Justice & Fairness).
3. **[model.html](./model.html) (How the Model Works):** Evidence-Informed Hypothetical Scoring Framework, filterable 16-rule main-effect matrix, all five variable interactions with explicit workflow mechanisms, worked scenarios (Presets A, B, and C), 324-combination range summary, and model-wide assumptions and limitations.
4. **[references.html](./references.html) (References & Info):** Complete APA 7 bibliography (`30` verified academic, testimony, statutory, and governance references with links/DOIs), Declaration of AI Use, and Who Did What contribution table.

## Model Summary

### Six Decision Variables

| Code   | Variable                          | Options                                                                                    |
| :----- | :-------------------------------- | :----------------------------------------------------------------------------------------- |
| **V1** | AI Detection Threshold            | `Lenient` / `Balanced` / `Aggressive Auto-Removal`                                         |
| **V2** | Language & Cultural Training Data | `English-Dominant` / `Multilingual + Local Dialects`                                       |
| **V3** | Human Oversight & Appeals         | `Fully Automated` / `Appeals-Only Review` / `Proactive Borderline Review`                  |
| **V4** | Transparency & Explainability     | `Opaque Notice` / `AI Disclosure Only` / `Statement of Reasons + Audit`                    |
| **V5** | User Data & Behavioral Profiling  | `Content-Only Analysis` / `Network & Behavioral (CIB)`                                     |
| **V6** | AI Model Architecture             | `Lightweight Classifier` / `Hybrid Triage (Classifier → LLM)` / `Always-On Multimodal LLM` |

### Six Independent Consequence Indicators

- **I1:** Linguistic & Demographic Equity _(Equity & Social Justice)_
- **I2:** Governance & Due Process _(Technology Governance & Responsible Innovation)_
- **I3:** Environmental Sustainability _(Computing & Sustainability: Ecological)_
- **I4:** Moderator Wellbeing, Exposure-Related _(Computing & Sustainability: Social/Labor)_
- **I5:** Information Safety _(Safety & Integrity)_
- **I6:** Privacy & Free Expression _(Digital Rights)_

### Scoring Formula and 4-Tier Weight Scale

Each indicator starts at a neutral baseline of `50` (giving symmetric room to move up or down), adds active main effects once and each triggered interaction at most once, and clamps once to `[0, 100]`:

```text
Final Score_i = clamp(50 + sum(active main effects for i) + sum(active interactions for i), 0, 100)
```

**Why scores use fixed steps (`±5`, `±10`, `±15`, `±20`) instead of exact predictions:**

- Ethical outcomes such as linguistic equity, due process, and occupational trauma exposure cannot be reduced to exact statistical forecasts. Cited studies, Philippine statutes, and international governance standards justify the **direction (`+` or `−`)** and **relative severity** of each rule, not exact point numbers.
- Using four clean, discrete steps keeps every score change auditable and easy to compare by hand, avoiding false precision (such as arbitrary weights like `+7` or `−13`).
- The dashboard reports six independent scores with equal visual weight and does not compute a single combined total, so gains on one value cannot hide losses on another.

| Weight Tier | Point Shift | Assignment Criterion | Example in This Model |
| :--- | ---: | :--- | :--- |
| **Tier 1: Minor / Secondary** | `±5` | Indirect, modest, or secondary documented impact. | Server and storage overhead from Statement of Reasons audit logs (`−5` Environmental Sustainability). |
| **Tier 2: Moderate** | `±10` | Clear, direct single-factor trade-off grounded in literature or governance standards. | Fully automated moderation removing human contextual review (`−10` Equity). |
| **Tier 3: Major** | `±15` | Primary structural risk or protection central to the scenario. | Network and behavioral profiling raising RA 10173 privacy risks (`−15` Privacy & Free Expression). |
| **Tier 4: Dominant** | `±20` | Single most decisive architectural driver modeled on an indicator. | Always-On Multimodal LLM vs. Lightweight Classifier (`−20` vs. `+20` Environmental Sustainability), reflecting Luccioni et al.'s (2024) 23.5× text-generation vs. classification energy ratio. |

In addition to main effects, **five variable interactions** apply an extra Tier 2 (`±10`) or Tier 3 (`−15`) shift at most once when two specific choices occur together (such as `Aggressive Auto-Removal` paired with `English-Dominant` data triggering `Int 1: −15` Equity). Across all `3 × 2 × 3 × 3 × 2 × 3 = 324` combinations, the highest possible minimum score across all six indicators is `50`, confirming that every configuration involves genuine trade-offs. See [documents/model-rules-and-evidence.md](./documents/model-rules-and-evidence.md) for the full rule-by-rule rationale and [CHANGELOG.md](./CHANGELOG.md) for model revision history.

## Repository Structure

```text
.
├── index.html                           # Page 1: Home & scenario context
├── simulator.html                       # Page 2: Interactive simulator
├── model.html                           # Page 3: Rules, interactions & worked examples
├── references.html                      # Page 4: APA 7 references, AI use & contributions
├── favicon.svg                          # Sharp 0px UP Maroon "IS 201" browser tab icon
├── CHANGELOG.md                         # Release history and review decision matrix
├── css/
│   └── styles.css                       # Shared vanilla CSS design system (0px geometry, responsive layout, Light & VS Code Dark+)
├── js/
│   ├── theme.js                         # Light / VS Code Dark+ theme switcher & localStorage persistence
│   ├── nav.js                           # Responsive mobile navigation drawer (<= 860px)
│   ├── model-data.js                    # Canonical variables, indicators, rules, interactions & presets
│   ├── engine.js                        # Rule-based scoring engine & explanation generator
│   ├── simulator-ui.js                  # Interactive dashboard, mobile score dock, radar SVG & rule traces
│   └── model-page.js                    # Dynamic renderer for model.html tables, stats & worked scenarios
├── scripts/
│   ├── audit-model.mjs                  # Exhaustive 324-combination model audit script
│   └── check-refs.mjs                   # Reference coverage and citation verification script
└── documents/
    ├── research-brief.md                # Verified evidence base, architecture summary & APA 7 references
    ├── model-rules-and-evidence.md      # Full rule-by-rule rationale, interactions & worked arithmetic
    └── qa-checklist.md                  # Pre-release QA checklist and remaining placeholder tracker
```

## Running Locally

No package installation or build step is required. Open `index.html` directly in a browser, or start a local static preview server from the repository root using Node.js (or Python 3 as an alternative):

```bash
# Using Node.js
npx serve -l 8000

# Or using Python 3 (built-in, if Node.js is not installed)
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`. These commands are only for local previewing; the site itself is 100% static HTML, CSS, and JavaScript and runs directly on GitHub Pages with no server.

## Verifying Model Logic

Run both Node.js verification scripts from the repository root to audit all `324` combinations, confirm preset scores, and check citation coverage across all pages:

```bash
node scripts/audit-model.mjs
node scripts/check-refs.mjs
```

## GitHub Pages Deployment

All internal links and asset paths are relative (`./css/styles.css`, `./js/...`, `./simulator.html`). To publish on GitHub Pages:

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select your default branch (`main`) and `/ (root)`, then save.
