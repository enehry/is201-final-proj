# Model Rules, Scoring Rationale, Evidence, and Worked Examples

**Project:** IS 201 Final Group Project: Technology and Society Ethics Simulator  
**Faculty-in-Charge:** Dr. Reinald Adrian Pugoy, Faculty of Information and Communication Studies (FICS), University of the Philippines Open University  
**Scenario:** Content Moderation (AI detection of misinformation, hate speech, and harmful content in the Philippines and Southeast Asia)  
**Purpose:** Documentation of every decision variable, consequence indicator, rule, weight tier, interaction mechanism, evidence source, and worked calculation. This file provides the canonical content for **Page 3 (How the Model Works)** and aligns directly with [research-brief.md](./research-brief.md).

---

## 1. Evidence-Informed Hypothetical Scoring Framework

### Why the Scores Are Hypothetical Indices

Ethical outcomes such as **Equity**, **Governance**, and **Exposure-Related Moderator Wellbeing** cannot be reduced to exact physical or statistical forecasts. Following IS 201 guidelines:

> _"The simulator illustrates ethical trade-offs. It does not predict real outcomes, so label hypothetical values clearly. If you use scores or weights, explain how you set them."_

All scores in this simulator are **researcher-assigned, hypothetical, illustrative indices (0–100)**. Cited empirical studies, statutes, and governance frameworks support the **direction (`+` or `−`)** and **ethical rationale** of each rule, not exact numerical point values. No cited source empirically establishes `+5`, `+10`, `+15`, or `+20` point shifts, and the model is not a validated or predictive platform KPI.

### Scoring Formula and Evaluation Rules

Every indicator starts at a neutral baseline of **50** (providing symmetric upward and downward headroom) and clamps to **`[0, 100]`** once at the end of calculation:

$$\text{Final Score}_i = \text{clamp}\!\left(50 + \sum_{v=1}^{6} \text{MainEffect}_{i}(v, \text{choice}_v) + \sum_{k=1}^{5} \text{Interaction}_{i,k}(\text{state}),\; 0,\; 100\right)$$

1. Exactly one option is active per decision variable (`V1`–`V6`).
2. Each active option contributes its listed main effect once.
3. Each interaction (`Int 1`–`Int 5`) is evaluated against its complete boolean condition and applied **at most once** per configuration.
4. Cross-references in option lists (e.g., `[see Int 1]`) are informational only and never double-count an interaction adjustment.
5. The dashboard displays **six independent scores** with equal visual prominence and deliberately does **not** calculate a single combined ethical score.

### 4-Tier Hypothetical Weight Scale

| Tier                           | Point Shift | Assignment Criterion (Illustrative)                                                   | Example in This Model                                                                                                                                                        |
| :----------------------------- | ----------: | :------------------------------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tier 1 · Minor / Secondary** |        `±5` | Indirect, modest, or secondary documented impact.                                     | Server and storage overhead from Statement of Reasons audit logs (`−5` Env. Sust.).                                                                                          |
| **Tier 2 · Moderate**          |       `±10` | Clear, direct single-factor trade-off grounded in literature or governance standards. | Fully automated moderation removing human contextual review (`−10` Equity).                                                                                                  |
| **Tier 3 · Major**             |       `±15` | Primary structural risk or protection central to the scenario.                        | Network and behavioral profiling raising RA 10173 privacy risks (`−15` Privacy & Speech).                                                                                    |
| **Tier 4 · Dominant**          |       `±20` | Single most decisive architectural driver modeled on an indicator.                    | Always-On Multimodal LLM vs. Lightweight Classifier (`−20` vs. `+20` Env. Sust.), reflecting Luccioni et al.'s (2024) 23.5× text-generation vs. classification energy ratio. |

---

## 2. The 6 Consequence Indicators

| Code   | Indicator                                  | IS 201 Pillar / Dimension                                    | Scope, Subdimensions, and Extremes                                                                                                                                                                                                                                                                                         |
| :----- | :----------------------------------------- | :----------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **I1** | **Linguistic & Demographic Equity**        | Equity & Social Justice _(Mandatory)_                        | Parity of moderation outcomes across English, Taglish, Cebuano, and regional/marginalized speakers. High: low disparate false positives/negatives. Low: non-English and minority speakers disproportionately silenced or unprotected.                                                                                      |
| **I2** | **Governance & Due Process**               | Technology Governance & Responsible Innovation _(Mandatory)_ | Notice specificity, factor-level explainability, public auditability, and meaningful human appeals. High: auditable, contestable decisions. Low: opaque takedowns and uncritical rubber-stamp oversight.                                                                                                                   |
| **I3** | **Environmental Sustainability**           | Computing & Sustainability _(Mandatory: Ecological)_         | **Composite ecological index** combining three non-interchangeable subdimensions: inference electricity demand, grid-dependent carbon emissions, and direct/indirect freshwater consumption. High: restrained compute footprint. Low: heavy continuous inference energy and water demand.                                  |
| **I4** | **Moderator Wellbeing (Exposure-Related)** | Computing & Sustainability _(Mandatory: Social/Labor)_       | **Scoped strictly to psychological exposure risk** among commercial content moderators reviewing graphic/toxic queues. Does _not_ measure job security or automation-driven BPO employment displacement (listed in Limitations). High: minimal graphic exposure. Low: acute exposure and burnout risk.                     |
| **I5** | **Information Safety**                     | Safety & Integrity _(Topics 4 & 5)_                          | Relative mitigation of hate speech, graphic harm, and coordinated disinformation networks. High: strong suppression of harmful and coordinated deceptive activity. Low: harmful content spreads largely unchecked.                                                                                                         |
| **I6** | **Privacy & Free Expression**              | Digital Rights _(Topic 3)_                                   | **Composite digital-rights index** combining (a) informational privacy and data minimization (RA 10173) and (b) protection of legitimate speech, journalism, dissent, and copyright fair use (RA 8293 Sec. 185). Because privacy and expression can diverge in real cases, grouping them is an educational simplification. |

---

## 3. Rule-by-Rule Documentation (All 6 Decision Variables)

Every rule follows the explicit pattern: **IF** _(decision option)_ → **THEN** _(indicator changes)_ → **BECAUSE** _(evidence scope, course concepts, and modeling assumption)_.

### Variable 1 (`V1`): AI Detection Threshold

_Controls both the automated removal cutoff and the borderline escalation threshold used to route uncertain posts._

#### Option 1A: `Lenient` (Minimize False Positives)

- **Effects:** `I1 Equity: +5` _(Minor)_; `I4 Mod. Wellbeing: +5` _(Minor)_; `I5 Info Safety: −10` _(Moderate)_; `I6 Privacy & Speech: +15` _(Major)_.
- **Evidence & Concepts:** Balances harms vs. rights (Topic 2: Consequentialism vs. Deontology); UNESCO (2021) Safety vs. Fairness; RA 8293 Sec. 185 Fair Use (copyrighted criticism/news reporting).
- **Rule Assumption:** Assumes substantial harmful volume online, so a lenient cutoff leaves more hate speech and disinformation visible while reducing wrongful takedowns and escalated queues.

#### Option 1B: `Balanced` (Moderate Confidence Threshold, Reference Option)

- **Effects:** All indicators `0` _(Reference option)_.
- **Evidence & Concepts:** NIST AI RMF 1.0 (NIST, 2023) risk-proportionate controls; Duty of Care (Topic 4).
- **Rule Assumption:** Reference option: the other two thresholds are scored relative to this one. Moderate cutoffs still produce both error types; they are simply not shifted from baseline.

#### Option 1C: `Aggressive Auto-Removal` (Minimize False Negatives)

- **Effects:** `I1 Equity: −5` _(Minor; [see Int 1])_; `I2 Governance: −5` _(Minor)_; `I4 Mod. Wellbeing: −5` _(Minor; [see Int 3])_; `I5 Info Safety: +10` _(Moderate)_; `I6 Privacy & Speech: −15` _(Major)_.
- **Evidence & Concepts:** Davidson et al. (2017) offensive-language vs. hate-speech false positives; Sap et al. (2019) false-positive risk on non-standard dialects (US AAE context motivating local testing); Santa Clara Principles 2.0 (2021); Topic 4 (Availability of public discourse); RA 8293 Sec. 185 (copyright fair-use risk for news/commentary under aggressive media filters).
- **Rule Assumption:** Assumes automated classifiers misread satire, journalism, and local idioms, and that an aggressive posture lowers both auto-removal and borderline escalation thresholds.

---

### Variable 2 (`V2`): Language & Cultural Training Data

_Controls whether models rely mainly on Western English corpora or incorporate Philippine multilingual and dialect datasets._

#### Option 2A: `English-Dominant`

- **Effects:** `I1 Equity: −15` _(Major; [see Int 1])_; `I3 Env. Sust.: +5` _(Minor)_; `I5 Info Safety: −5` _(Minor)_; `I6 Privacy & Speech: −5` _(Minor)_.
- **Evidence & Concepts:** Sap et al. (2019) found AAE-aligned tweets up to 2× as likely to be labeled offensive in US crowdsourced datasets (Davidson et al., 2017; Founta et al., 2018); historical 2020–2021 disclosures reported 87% of Facebook misinformation classification spending on the US (Popli, 2021) or English vs. ~9% English-speaking users (Haugen, 2021); Cabasag et al. (2019) and Cruz & Cheng (2020) document Philippine low-resource dataset gaps; ACM Code 1.4 (ACM, 2018); UNESCO (2021).
- **Rule Assumption:** Models underperformance on Taglish, Cebuano, Ilocano, and Hiligaynon as a high-priority local fairness risk given dataset scarcity and historical global underinvestment, while recognizing public commercial error audits in the Philippines remain scarce. Single-language compute restraint (`+5` Env) is a modeling assumption.

#### Option 2B: `Multilingual + Local Dialects (Taglish/Cebuano)`

- **Effects:** `I1 Equity: +15` _(Major)_; `I3 Env. Sust.: −5` _(Minor)_; `I5 Info Safety: +5` _(Minor)_; `I6 Privacy & Speech: +5` _(Minor)_.
- **Evidence & Concepts:** Sap et al. (2019) dialect-aware annotation; Cabasag et al. (2019), Cruz & Cheng (2020), and Pacaldo & Matias (2025) showing multilingual transformers fine-tuned on Tagalog/Cebuano/English corpora outperform traditional baselines on curated sets; ACM Code 1.4 (2018); Topic 6 (Inclusive Design & Maintenance).
- **Rule Assumption:** Assumes local datasets are annotated by native speakers familiar with Philippine pragmatics rather than relying solely on machine-translated English corpora. Safety is kept at Tier 1 (`+5`) because the accuracy gain overlaps with Equity; multilingual compute overhead (`−5` Env) is a modeling assumption.

---

### Variable 3 (`V3`): Human Oversight & Appeals

_Controls how human reviewers (such as Philippine BPO moderation teams) participate in enforcement and appeals._

#### Option 3A: `Fully Automated` (No Human Review)

- **Effects:** `I1 Equity: −10` _(Moderate)_; `I2 Governance: −15` _(Major)_; `I4 Mod. Wellbeing: +15` _(Major, exposure-related only)_; `I5 Info Safety: −5` _(Minor)_; `I6 Privacy & Speech: −5` _(Minor)_.
- **Evidence & Concepts:** UNESCO (2021) Human Oversight and Determination; Santa Clara Principles 2.0 (2021) Appeal principle; EU DSA Art. 20 (comparative benchmark; European Union, 2022); Roberts (2019) and Steiger et al. (2021).
- **Rule Assumption:** Assumes automated models lack human cultural judgment. The `+15` shift on `I4` reflects solely the removal of traumatic graphic-queue exposure and does _not_ capture employment displacement risks for BPO workers.

#### Option 3B: `Appeals-Only Review`

- **Effects:** `I1 Equity: +5` _(Minor)_; `I2 Governance: +5` _(Minor; [see Int 2])_; `I4 Mod. Wellbeing: −5` _(Minor)_; `I6 Privacy & Speech: +5` _(Minor)_.
- **Evidence & Concepts:** Santa Clara Principles 2.0 (2021); EU DSA Art. 20 (internal complaint-handling with qualified staff; European Union, 2022); Roberts (2019) and Steiger et al. (2021) review-queue exposure.
- **Rule Assumption:** Assumes user appeal volume is smaller than total flagged volume, so BPO reviewer exposure is real (`−5`) but lower than under proactive screening. Appeals restore wrongly removed posts rather than catching missed harm (`0` Safety).

#### Option 3C: `Proactive Borderline Review`

- **Effects:** `I1 Equity: +10` _(Moderate)_; `I2 Governance: +10` _(Moderate; [see Int 2])_; `I4 Mod. Wellbeing: −10` _(Moderate; [see Int 3])_; `I5 Info Safety: +5` _(Minor)_; `I6 Privacy & Speech: +5` _(Minor)_.
- **Evidence & Concepts:** Roberts (2019, Ch. 5) ethnography of Manila commercial content moderation; Steiger et al. (2021, CHI literature review) documenting secondary trauma, emotional labor, anxiety, and PTSD symptom risks (while noting PTSD prevalence has not been scientifically quantified).
- **Rule Assumption:** Assumes commercial BPO moderation involves high exposure to distressing material even when basic workplace wellness programs exist; specific protective interventions (image blurring, counseling, shift caps) are outside the model's discrete states. Safety gain is kept at Tier 1 (`+5`) because borderline review both removes missed harm and spares wrongly flagged benign speech.

---

### Variable 4 (`V4`): Transparency & Explainability

_Controls the specificity of user notices, disclosure of automation, and public reporting._

#### Option 4A: `Opaque Notice` ("Violated Community Guidelines")

- **Effects:** `I2 Governance: −15` _(Major)_; `I5 Info Safety: +5` _(Minor)_; `I6 Privacy & Speech: −10` _(Moderate; [see Int 4])_.
- **Evidence & Concepts:** Burrell (2016) intentional algorithmic opacity as an anti-gaming defense; UNESCO (2021) Transparency and Explainability; Santa Clara Principles 2.0 (2021) Notice & Numbers; EU DSA Art. 17 (benchmark; European Union, 2022); Topic 6 (Dark Patterns: Obstruction).
- **Rule Assumption:** Assumes users cannot meaningfully contest errors or document disparate treatment when notices omit specific policy grounds, while withholding automated-vs.-human signals and rule specifics gives platforms a modest anti-gaming buffer against adversarial probing (Burrell, 2016).

#### Option 4B: `AI Disclosure Only` ("Flagged by Automated System", Reference Option)

- **Effects:** All indicators `0` _(Reference option)_.
- **Evidence & Concepts:** UNESCO (2021) distinguishes informing users of AI involvement (transparency) from explaining why an output occurred (explainability).
- **Rule Assumption:** Reference option: `Opaque Notice` and `Statement of Reasons + Public Audit` are scored relative to this option. Disclosing automation is honest over silence, but remains insufficient for effective appeals without factor-level reasoning.

#### Option 4C: `Statement of Reasons + Public Audit`

- **Effects:** `I2 Governance: +15` _(Major; [see Int 2])_; `I3 Env. Sust.: −5` _(Minor)_; `I6 Privacy & Speech: +10` _(Moderate)_.
- **Evidence & Concepts:** EU DSA Art. 15, 17, and 24(5) (annual reports, Statements of Reasons, anonymized public Transparency Database; comparative benchmark); Santa Clara Principles 2.0 (2021); RA 10173 Sec. 11 & 16 (Transparency and right to be informed; Republic of the Philippines, 2012a).
- **Rule Assumption:** Assumes notices are written in clear local languages rather than dense legal jargon, and that audit logging adds modest storage/compute overhead.

---

### Variable 5 (`V5`): User Data & Behavioral Profiling

_Controls whether moderation evaluates post content alone or links cross-account behavioral and network metadata._

#### Option 5A: `Content-Only Analysis` (Data Minimization)

- **Effects:** `I5 Info Safety: −10` _(Moderate)_; `I6 Privacy & Speech: +15` _(Major)_.
- **Evidence & Concepts:** RA 10173 Sec. 11 (adequacy, proportionality, retention limits; Republic of the Philippines, 2012a); Topic 6 (Privacy by Design); Ong & Cabañes (2018) and Meta CIB reports (Facebook Newsroom, 2019, 2020; Meta, 2022).
- **Rule Assumption:** Assumes organized deceptive networks craft individual posts that often look ordinary in isolation, reducing content-only detection effectiveness.

#### Option 5B: `Network & Behavioral Profiling (CIB Detection)`

- **Effects:** `I1 Equity: −5` _(Minor)_; `I2 Governance: −5` _(Minor)_; `I5 Info Safety: +15` _(Major)_; `I6 Privacy & Speech: −15` _(Major; [see Int 4])_.
- **Evidence & Concepts:** Ong & Cabañes (2018) networked disinformation hierarchy; Meta Philippine CIB enforcement updates (Facebook Newsroom, 2019, 2020; Meta, 2022) showing CIB detection relies on deceptive behavioral patterns (while noting platform attributions are not judicial findings); RA 10173 Sec. 11, 12, 16 (Republic of the Philippines, 2012a); RA 10175 Sec. 4(c)(4) context on targeted statutory offenses rather than general misinformation policing (Republic of the Philippines, 2012b; _Disini v. Secretary of Justice_, 2014).
- **Rule Assumption:** Assumes continuous cross-account metadata logging, linkage, and inference retention raise surveillance, false-association (e.g., shared IPs), and secondary-use risks unless tightly bounded.

---

### Variable 6 (`V6`): AI Model Architecture

_Controls the computational class of AI model scanning platform content._

#### Option 6A: `Lightweight Classifier`

- **Effects:** `I3 Env. Sust.: +20` _(Dominant)_; `I5 Info Safety: −10` _(Moderate)_.
- **Evidence & Concepts:** Luccioni, Jernite, & Strubell (2024, ACM FAccT '24, Table 2): task-specific text classification averaged **0.002 kWh (±0.001)** per 1,000 inferences versus **0.047 kWh (±0.03)** for text generation (`23.5×` ratio of means); UNESCO (2021) Sustainability.
- **Rule Assumption:** Assumes smaller discriminative classifiers are far less energy-intensive, though less capable on complex sarcasm and multimodal memes (`−10` Safety is a modeling assumption).

#### Option 6B: `Hybrid Triage (Classifier → LLM)`

- **Effects:** `I3 Env. Sust.: −5` _(Minor)_; `I5 Info Safety: +5` _(Minor)_.
- **Evidence & Concepts:** Luccioni et al. (2024) task-proportionate model selection and generation vs. classification energy ratio; UNESCO (2021) Sustainability.
- **Rule Assumption:** Assumes a lightweight classifier screens routine posts and escalates only a small uncertain fraction to a generative model; that escalated share still incurs energy overhead (`−5` Env), and the contextual accuracy lift (`+5` Safety) is a modeling assumption.

#### Option 6C: `Always-On Multimodal LLM`

- **Effects:** `I2 Governance: −5` _(Minor)_; `I3 Env. Sust.: −20` _(Dominant; [see Int 5])_; `I5 Info Safety: +10` _(Moderate)_; `I6 Privacy & Speech: −5` _(Minor)_.
- **Evidence & Concepts:** Luccioni et al. (2024) text-generation benchmark (`0.047 ± 0.03 kWh` per 1,000 inferences, `23.5×` text classification; noting multimodal video/image moderation adds further unbenchmarked overhead); Li, Yang, Islam, & Ren (2025, _Communications of the ACM_, 68(7), 54–61): roughly **500 mL** freshwater consumed (direct cooling evaporation + indirect power generation) per **10–50 medium-length GPT-3 responses**, varying by location and grid mix; UNESCO (2021).
- **Rule Assumption:** Assumes running a heavy multimodal model across millions of daily posts makes energy and cooling-water footprints the dominant ecological driver (`−20` Env), while multimodal contextual gains (`+10` Safety) are a modeling assumption.

---

## 4. Interaction Rules (5 Distinct Variable Pairs)

An interaction fires **at most once** per configuration when its full boolean condition holds.

| Interaction                                     | Variable Pair | Full Trigger Condition                                                            | Extra Effect (Tier)                    | Mechanism, Evidence & Course Concepts                                                                                                                                                                                                                                                                                                                                                                                                                | Rule-Specific Assumption                                                                                                                                                                 |
| :---------------------------------------------- | :------------ | :-------------------------------------------------------------------------------- | :------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Int 1 · Compounded Dialect Censorship**       | `V1` × `V2`   | `Aggressive Auto-Removal` **AND** `English-Dominant`                              | **I1 Equity: −15** _(Major)_           | **Philippine Application Hypothesis:** Motivated by US AAE offensive-label disparity (Sap et al., 2019), historical 87%/13% US or English-vs-global resource gaps (Haugen, 2021; Popli, 2021), and local dataset scarcity (Cabasag et al., 2019). Models the plausible risk that aggressive automated removal compounds local-language errors.                                                                                                       | Hypothetical risk interaction requiring local empirical validation; not a measured commercial platform error rate in the Philippines.                                                    |
| **Int 2 · Meaningful Human Oversight**          | `V3` × `V4`   | (`Appeals-Only` **OR** `Proactive`) **AND** `Statement of Reasons + Public Audit` | **I2 Governance: +10** _(Moderate)_    | **Operational Definition:** Meaningful review requires factor-level explanations, bounded queues, and override authority to counter automation bias and rubber-stamping (Parasuraman & Manzey, 2010; Goddard et al., 2012; Green, 2022), aligning with EU DSA Art. 17/20 and Santa Clara Principles 2.0 (2021). EU AI Act Art. 14 sets similar design principles for _high-risk_ AI systems (Annex III effective Dec. 2, 2027 under Reg. 2026/1744). | Hypothetical `+10` bonus assuming reviewers hold genuine authority and time to override AI flags; fires at most once per configuration.                                                  |
| **Int 3 · Proactive Queue Surge**               | `V1` × `V3`   | `Aggressive Auto-Removal` **AND** `Proactive Borderline Review`                   | **I4 Mod. Wellbeing: −15** _(Major)_   | **Explicit Workflow Mechanism:** `Aggressive` lowers both auto-removal and borderline escalation thresholds, widening the volume of graphic/toxic items routed to proactive BPO review queues under fixed staffing (Roberts, 2019; Steiger et al., 2021).                                                                                                                                                                                            | Hypothetical penalty assuming fixed BPO shift capacity and unbuffered queue surges; separate mitigations (blurring, counseling, rotation) are unmodeled.                                 |
| **Int 4 · Opaque Behavioral Profiling Risk**    | `V5` × `V4`   | `Network & Behavioral Profiling` **AND** `Opaque Notice`                          | **I6 Privacy & Speech: −10** _(Moderate)_ | **Privacy & Expression Mechanism:** Undisclosed cross-account tracking, metadata retention, and behavioral scoring paired with opaque enforcement create acute **RA 10173 compliance risks** (Sec. 11 transparency/proportionality, Sec. 12 lawful basis, Sec. 16 right to be informed/object) and chill legitimate expression.                                                                                                                      | Hypothetical penalty modeling compounded rights risk and self-censorship when surveillance and enforcement are both opaque (kept at Moderate because each component is already penalized separately). |
| **Int 5 · Multi-Pass Multimodal Compute Surge** | `V6` × `V1`   | `Always-On Multimodal LLM` **AND** `Aggressive Auto-Removal`                      | **I3 Env. Sust.: −10** _(Moderate)_    | **Explicit Compute Routing Mechanism:** Rather than claiming a threshold cutoff alone changes inference volume, pairing `Always-On Multimodal LLM` with an `Aggressive` detection posture invokes multi-pass verification, expanded thread/reply context windows, and denser media-frame extraction across a wider borderline band (directionally informed by Luccioni et al., 2024; Li et al., 2025).                                               | Hypothetical penalty representing escalated multi-pass compute and freshwater cooling load at platform scale.                                                                            |

---

## 5. Three Worked Examples (Presets A, B, and C)

### Example A: "Full Automation"

**Choices:** `Aggressive` + `English-Dominant` + `Fully Automated` + `Opaque` + `Content-Only` + `Lightweight Classifier`  
**Triggered Interaction:** **Int 1** (`Aggressive` + `English-Dominant` → Equity `−15`)

| Indicator               | Baseline | Main Effects Breakdown                                                          |       Interaction | Raw → Final |
| :---------------------- | -------: | :------------------------------------------------------------------------------ | ----------------: | ----------: |
| **I1 Equity**           |       50 | −5 _(Aggr)_ −15 _(Eng)_ −10 _(Auto)_ +0 _(Opaque)_ +0 _(Content)_ +0 _(Light)_  | **−15** _(Int 1)_ |       **5** |
| **I2 Governance**       |       50 | −5 _(Aggr)_ +0 _(Eng)_ −15 _(Auto)_ −15 _(Opaque)_ +0 _(Content)_ +0 _(Light)_  |                 0 |      **15** |
| **I3 Env. Sust.**       |       50 | +0 _(Aggr)_ +5 _(Eng)_ +0 _(Auto)_ +0 _(Opaque)_ +0 _(Content)_ +20 _(Light)_   |                 0 |      **75** |
| **I4 Mod. Wellbeing**   |       50 | −5 _(Aggr)_ +0 _(Eng)_ +15 _(Auto)_ +0 _(Opaque)_ +0 _(Content)_ +0 _(Light)_   |                 0 |      **60** |
| **I5 Info Safety**      |       50 | +10 _(Aggr)_ −5 _(Eng)_ −5 _(Auto)_ +5 _(Opaque)_ −10 _(Content)_ −10 _(Light)_ |                 0 |      **35** |
| **I6 Privacy & Speech** |       50 | −15 _(Aggr)_ −5 _(Eng)_ −5 _(Auto)_ −10 _(Opaque)_ +15 _(Content)_ +0 _(Light)_ |                 0 |      **30** |

### Example B: "Maximum Safety"

**Choices:** `Aggressive` + `Multilingual` + `Proactive Borderline` + `Opaque` + `Network & Behavioral Profiling` + `Always-On Multimodal LLM`  
**Triggered Interactions:** **Int 3** (`I4 −15`), **Int 4** (`I6 −10`), **Int 5** (`I3 −10`)

| Indicator               | Baseline | Main Effects Breakdown                                                         |       Interaction | Raw → Final |
| :---------------------- | -------: | :----------------------------------------------------------------------------- | ----------------: | ----------: |
| **I1 Equity**           |       50 | −5 _(Aggr)_ +15 _(Multi)_ +10 _(Proact)_ +0 _(Opaque)_ −5 _(Prof)_ +0 _(LLM)_  |                 0 |      **65** |
| **I2 Governance**       |       50 | −5 _(Aggr)_ +0 _(Multi)_ +10 _(Proact)_ −15 _(Opaque)_ −5 _(Prof)_ −5 _(LLM)_  |                 0 |      **30** |
| **I3 Env. Sust.**       |       50 | +0 _(Aggr)_ −5 _(Multi)_ +0 _(Proact)_ +0 _(Opaque)_ +0 _(Prof)_ −20 _(LLM)_   | **−10** _(Int 5)_ |      **15** |
| **I4 Mod. Wellbeing**   |       50 | −5 _(Aggr)_ +0 _(Multi)_ −10 _(Proact)_ +0 _(Opaque)_ +0 _(Prof)_ +0 _(LLM)_   | **−15** _(Int 3)_ |      **20** |
| **I5 Info Safety**      |       50 | +10 _(Aggr)_ +5 _(Multi)_ +5 _(Proact)_ +5 _(Opaque)_ +15 _(Prof)_ +10 _(LLM)_ |                 0 |     **100** |
| **I6 Privacy & Speech** |       50 | −15 _(Aggr)_ +5 _(Multi)_ +5 _(Proact)_ −10 _(Opaque)_ −15 _(Prof)_ −5 _(LLM)_ | **−10** _(Int 4)_ |       **5** |

### Example C: "Privacy & Due Process"

**Choices:** `Balanced` + `Multilingual` + `Appeals-Only` + `Statement of Reasons + Audit` + `Content-Only` + `Hybrid Triage`  
**Triggered Interaction:** **Int 2** (`Appeals-Only` + `Statement of Reasons + Audit` → Governance `+10`)

| Indicator               | Baseline | Main Effects Breakdown                                                          |       Interaction | Raw → Final |
| :---------------------- | -------: | :------------------------------------------------------------------------------ | ----------------: | ----------: |
| **I1 Equity**           |       50 | +0 _(Bal)_ +15 _(Multi)_ +5 _(Appeals)_ +0 _(SoR)_ +0 _(Content)_ +0 _(Hybrid)_ |                 0 |      **70** |
| **I2 Governance**       |       50 | +0 _(Bal)_ +0 _(Multi)_ +5 _(Appeals)_ +15 _(SoR)_ +0 _(Content)_ +0 _(Hybrid)_ | **+10** _(Int 2)_ |      **80** |
| **I3 Env. Sust.**       |       50 | +0 _(Bal)_ −5 _(Multi)_ +0 _(Appeals)_ −5 _(SoR)_ +0 _(Content)_ −5 _(Hybrid)_  |                 0 |      **35** |
| **I4 Mod. Wellbeing**   |       50 | +0 _(Bal)_ +0 _(Multi)_ −5 _(Appeals)_ +0 _(SoR)_ +0 _(Content)_ +0 _(Hybrid)_  |                 0 |      **45** |
| **I5 Info Safety**      |       50 | +0 _(Bal)_ +5 _(Multi)_ +0 _(Appeals)_ +0 _(SoR)_ −10 _(Content)_ +5 _(Hybrid)_ |                 0 |      **50** |
| **I6 Privacy & Speech** |       50 | +0 _(Bal)_ +5 _(Multi)_ +5 _(Appeals)_ +10 _(SoR)_ +15 _(Content)_ +0 _(Hybrid)_ |                0 |      **85** |

---

## 6. Mathematical Verification Across All 324 Combinations

Every configuration ($3 \times 2 \times 3 \times 3 \times 2 \times 3 = 324$) was verified computationally (`node scripts/audit-model.mjs`) to confirm zero interaction double-counting, minimal clamping (6 of 324 combinations; zero presets clamp), and persistent trade-offs:

| Indicator                        | Min | Max | Average | Range Behavior                                                       |
| :------------------------------- | --: | --: | ------: | :------------------------------------------------------------------- |
| **I1 Equity**                    |   0 |  80 |    46.7 | Responds strongly to language coverage and threshold interaction.    |
| **I2 Governance**                |   5 |  85 |    46.4 | Rewards explainable human oversight; penalizes opaque automation.    |
| **I3 Env. Sustainability**       |  10 |  75 |    45.6 | Reflects model architecture energy/water gap and multi-pass routing. |
| **I4 Mod. Wellbeing (Exposure)** |  20 |  70 |    48.3 | Reflects graphic-queue exposure and proactive queue surges.          |
| **I5 Information Safety**        |  10 | 100 |    55.8 | Trades off directly against privacy, speech, and compute restraint.  |
| **I6 Privacy & Speech**          |   0 | 100 |    48.5 | Tracks profiling proportionality, opacity, and aggressive removals.  |

**Key Trade-Off Proof:** Across all 324 possible configurations, the highest possible minimum score across all six indicators is **50**. No configuration scores above baseline on every dimension at once.
