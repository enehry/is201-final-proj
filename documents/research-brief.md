# IS 201 Final Project Research Brief: AI Content Moderation Ethics Simulator

## 1. Project Title, Course, Scenario, and Purpose

**Project Title:** AI Content Moderation Ethics Simulator  
**Course:** IS 201: Computer Ethics (AY 2026–2027)  
**Faculty-in-Charge:** Dr. Reinald Adrian Pugoy, Faculty of Information and Communication Studies (FICS), University of the Philippines Open University  
**Scenario:** #10, Content Moderation (AI detection of misinformation, hate speech, and harmful content)  
**Context Focus:** Social Media Platform Operating in the Philippines and Southeast Asia  
**Purpose:** Establish a verified evidence base, course-concept alignment, and transparent hypothetical scoring methodology for a rule-based Ethics Simulator.

---

## 2. Scenario Context and Affected Stakeholders

Social media platforms operating in the Philippines and Southeast Asia deploy automated AI classifiers alongside human reviewers to moderate hate speech, graphic harm, and coordinated disinformation at scale. Three documented features of the Philippine context make this scenario informative for computer ethics analysis:

1. **Multilingual and Code-Switched Discourse:** Everyday Filipino online speech combines English, Tagalog (including Taglish code-switching), Cebuano, Ilocano, Hiligaynon, and other regional languages alongside evolving slang. Local natural language processing (NLP) benchmarks remain scarce relative to English corpora (Cabasag et al., 2019; Cruz & Cheng, 2020), making linguistic fairness a critical local evaluation risk.
2. **Networked Disinformation Operations:** Qualitative research documents a professionalized, hierarchical political disinformation ecosystem in the Philippines involving communications strategists, digital influencers, and fake-account operators (Ong & Cabañes, 2018). Platform enforcement updates from Meta (formerly Facebook) likewise report takedowns of domestic and foreign networks for Coordinated Inauthentic Behavior (CIB) targeting the Philippines (Facebook Newsroom, 2019, 2020).
3. **Outsourced Commercial Content Moderation Labor:** Ethnographic research shows that major platforms outsource commercial content moderation (CCM) to business process outsourcing (BPO) facilities in the Philippines, particularly in Metro Manila, drawing on English proficiency and lower labor costs (Roberts, 2019). Review conditions and exposure levels vary across contracts and queues, yet outsourced moderators absorb substantial occupational stress when screening graphic violence, hate speech, and abuse (Roberts, 2019; Steiger et al., 2021).

### Affected Stakeholders

- **Everyday Users and Marginalized Language Communities:** Exposed to viral harassment and falsehoods when harmful content escapes filters (false negatives), and vulnerable to wrongful takedowns when Taglish, regional languages, satire, or political criticism are misclassified (false positives).
- **Filipino BPO Content Moderators:** Face psychological risks, including secondary trauma, anxiety, emotional exhaustion, and PTSD symptoms, when reviewing graphic or abusive queues under strict throughput metrics (Roberts, 2019; Steiger et al., 2021), while also facing job-displacement risks if platforms shift to full automation.
- **Platform Operators and Engineers:** Balance content safety, scalability, compute expenses, BPO budgets, regulatory compliance, and professional obligations to prioritize the public interest (ACM, 2018; ACM & IEEE-CS, 1999).
- **Journalists, Activists, and Civil Society:** Depend on platform availability, transparent notices, meaningful human appeals, and public records to participate in public discourse and contest wrongful automated enforcement.
- **Regulators and Oversight Bodies:** Enforce Philippine statutory mandates, including data privacy safeguards under Republic Act No. 10173 (Data Privacy Act of 2012) and specific cybercrime provisions under Republic Act No. 10175 (Cybercrime Prevention Act of 2012), while evaluating international governance benchmarks such as the EU Digital Services Act (European Union, 2022).
- **The Environment and Public Power Grid:** Absorb electricity demand, grid-dependent greenhouse gas emissions, and direct and indirect freshwater consumption tied to data-center AI inference at scale (Luccioni et al., 2024; Li et al., 2025).

---

## 3. Evidence Base Organized by Mandatory Pillars and Course Concepts

### 3.1 Equity and Social Justice

_Course Alignment: Topic 2 (Justice & Fairness lens; ACM Code Principle 1.4), Topic 5 (UNESCO Fairness & Non-Discrimination; AI Bias)._

- **Dialect and Racial Bias in Hate-Speech Classification (Sap et al., 2019):** In _The Risk of Racial Bias in Hate Speech Detection_ (ACL 2019, pp. 1668–1678), Sap et al. analyzed crowdsourced toxicity datasets DWMW17 (Davidson et al., 2017) and FDCL18 (Founta et al., 2018) alongside tweets aligned with African American English (AAE) and tweets by self-identified African American authors. The study found that classifiers trained on crowdsourced annotations inherited annotator bias: AAE-aligned tweets and tweets by self-identified African American authors were **up to twice as likely** to be labeled "offensive" or "abusive" compared with control tweets. Explicit dialect and race priming during annotation reduced offensive mislabeling (Sap et al., 2019). **Scope limit:** This evidence comes strictly from a U.S. English and AAE context. It does not prove equivalent false-positive disparities for Taglish, Cebuano, Ilocano, or Hiligaynon, but it provides empirical grounds to require local per-language fairness audits in the Philippines.
- **Historical Global Resource Allocation Disparities (Haugen, 2021; Popli, 2021):** Disclosures from whistleblower Frances Haugen in October 2021 highlighted stark asymmetries in how Facebook historically allocated anti-misinformation resources. Two closely related formulations appear in the public record and should be attributed distinctly:
  - In her October 5, 2021 testimony before the U.S. Senate Commerce Subcommittee, Haugen stated that roughly **87% of Facebook's misinformation spending was spent on English**, while only about **9% of users were English speakers** (Haugen, 2021).
  - Secondary press reporting on leaked 2020 internal Facebook documents (_The Facebook Papers_, e.g., Popli, 2021) reported that **87% of Facebook's global budget for time spent classifying misinformation** went to the **United States**, leaving **13%** for the rest of the world.
  - **Scope limit:** These figures reflect historical 2020–2021 disclosures about a specific misinformation-classification budget category, not current Meta spending. Neither figure directly establishes the cause of specific Philippine moderation errors, though both illustrate structural underinvestment in non-English safety systems.
- **Philippine Multilingual and Code-Switched NLP Evidence (Cabasag et al., 2019; Cruz & Cheng, 2020; Pacaldo & Matias, 2025):** Local NLP research documents both progress and persistent evaluation gaps. Cabasag et al. (2019) built an early Filipino election-tweet hate-speech corpus (later benchmarked by Cruz & Cheng, 2020), noting limited labeled resources and structural dataset quirks. More recently, Pacaldo and Matias (2025) trained classifiers across Cebuano, Tagalog, and English social media posts using TF-IDF, Chi-Square feature selection, and Synthetic Minority Over-sampling Technique (SMOTE), reporting aggregate accuracy of **96.1%** (F1 = 0.97) for mBERT and **95.4%** (F1 = 0.96) for XLM-RoBERTa versus 92.1% for tuned SVM and 93.3% for Random Forest. **Scope limit:** Academic benchmarks on small, SMOTE-balanced corpora reporting aggregate metrics do not prove how commercial platform models perform across live Taglish code-switching or underrepresented languages such as Ilocano and Hiligaynon. In the absence of public commercial per-language error audits in the Philippines, linguistic disparity remains an important fairness risk requiring local testing rather than an already-measured commercial failure rate.
- **Normative Grounding:** Under the **ACM Code of Ethics and Professional Conduct** (ACM, 2018, Principle 1.4), computing professionals must "be fair and take action not to discriminate." Similarly, the **UNESCO Recommendation on the Ethics of Artificial Intelligence** (UNESCO, 2021) establishes _Fairness and Non-Discrimination_ as a core principle across the AI lifecycle. Both are voluntary ethical and normative standards rather than binding statutes.

### 3.2 Technology Governance and Responsible Innovation

_Course Alignment: Topic 2 (Deontology; ACM/IEEE-CS Public Interest), Topic 5 (UNESCO Responsibility & Accountability, Human Oversight, Transparency & Explainability; NIST AI RMF), Topic 6 (Dark Patterns / Obstruction; Documentation)._

- **Santa Clara Principles 2.0 (2021):** Published by civil-society and human-rights organizations, the Santa Clara Principles 2.0 are **voluntary, non-binding** recommendations for platform moderation governance (Santa Clara Principles, 2021). Version 2.0 adds five **Foundational Principles** (_Human Rights and Due Process_, _Understandable Rules and Policies_, _Cultural Competence_, _State Involvement in Content Moderation_, and _Integrity and Explainability_) alongside three expanded **Operational Principles**: **Numbers** (regular public enforcement metrics disaggregated by rule, format, and flag source), **Notice** (timely, specific user notification explaining reasons for enforcement), and **Appeal** (accessible, meaningful human review to correct errors).
- **EU Digital Services Act (Regulation (EU) 2022/2065):** As a binding European Union statute applicable to covered intermediary services operating in the EU market, the DSA provides a comparative regulatory benchmark for this Philippine scenario (European Union, 2022):
  - **Article 15:** Requires intermediary service providers to publish annual transparency reports on content moderation activities.
  - **Article 17:** Requires hosting providers (including online platforms) to give affected users a clear, specific _Statement of Reasons_ for content or account restrictions, including facts, legal or policy grounds, automated tool use, and redress options.
  - **Article 20:** Requires online platforms to provide a free, accessible internal complaint-handling system where decisions are not taken solely by automated means and are handled by qualified staff.
  - **Article 24 and Article 24(5):** Establishes additional online-platform reporting duties and requires platforms under **Article 24(5)** to submit anonymized Statements of Reasons without undue delay to the European Commission's publicly accessible, machine-readable **DSA Transparency Database**. (These provisions do not mandate public auditing of every internal model error rate across all service tiers, nor do they legally bind platforms outside EU territorial jurisdiction.)
- **EU Artificial Intelligence Act (Regulation (EU) 2024/1689, Article 14):** Article 14 requires **high-risk AI systems** under the AI Act to be designed for effective human oversight, enabling human overseers to interpret outputs, remain aware of automation bias, override or reverse decisions, and intervene or stop operation (European Union, 2024). It is _not_ a universal mandate for all social media content moderation models, and it is a legal framework rather than empirical evidence of reviewer behavior. Following amendments introduced by the Digital Omnibus on AI (Regulation (EU) 2026/1744, entered into force July 27, 2026), applicability dates under Article 113 were updated to **December 2, 2027** for Annex III high-risk AI systems and **August 2, 2028** for Annex I embedded high-risk systems.
- **Automation Bias and Oversight Failure (Parasuraman & Manzey, 2010; Goddard et al., 2012; Green, 2022):** Human-factors and algorithmic-governance research shows that placing a human reviewer inside an automated workflow does not guarantee independent oversight. Parasuraman and Manzey (2010) synthesized empirical evidence on **automation bias** (errors of omission when alerts are absent and errors of commission when operators accept incorrect automated outputs) and **automation complacency** under high workload and reliable automation. Goddard et al. (2012) systematically reviewed clinical decision-support studies showing that high workload and perceived tool reliability increase uncritical reliance on erroneous suggestions. Extending these insights to public algorithmic governance, Green (2022) argued that policies mandating human oversight routinely fail when reviewers lack explainable context, time, or institutional authority to disagree, turning review into passive "rubber-stamping." **Scope limit:** Much of the experimental automation-bias literature originates in aviation and clinical decision support rather than commercial content moderation; the simulator applies these findings as a documented cognitive risk factor rather than a quantified content-moderation error percentage.
- **Algorithmic Opacity and Anti-Gaming Defenses (Burrell, 2016):** In _How the Machine 'Thinks': Understanding Opacity in Machine Learning Algorithms_ (_Big Data & Society_, 3(1), 1–12), Burrell distinguishes three sources of algorithmic opacity: intentional corporate or institutional secrecy, technical illiteracy, and the scale/complexity of machine learning models. Under intentional secrecy, platforms routinely withhold classifier signals and specific enforcement grounds to stop spammers and coordinated networks from probing and "gaming the system" to evade detection. **Scope limit:** Burrell frames anti-gaming as a real operational reason platforms defend opacity rather than proof that opaque user notices stop all evasion; the simulator models this as a modest `+5` Information Safety trade-off against major Governance (`−15`) and Privacy/Speech (`−10`) losses.
- **Voluntary Risk and Professional Standards:** The **NIST AI Risk Management Framework 1.0** (NIST, 2023) offers a voluntary structure organized around four functions: **GOVERN** (organizational policies and accountability), **MAP** (context and risk identification), **MEASURE** (quantitative and qualitative risk evaluation), and **MANAGE** (prioritized risk mitigation and monitoring). The **ACM/IEEE-CS Software Engineering Code of Ethics and Professional Practice** (Version 5.2; ACM & IEEE-CS, 1999) establishes eight principles placing the **public interest** first across engineering judgment, product quality, and management.

### 3.3 Computing and Sustainability (Ecological and Social/Labor)

_Course Alignment: Topic 5 (4IR to 5IR shift; UNESCO Sustainability covering environmental and social impacts), Topic 6 (Software Maintenance & Sustainability)._

- **Ecological Footprint: Inference Energy (Luccioni, Jernite, & Strubell, 2024):** In _Power Hungry Processing: Watts Driving the Cost of AI Deployment?_ (ACM FAccT '24, pp. 85–99), Luccioni et al. measured electricity use across 10 AI tasks per 1,000 inferences (Table 2):
  - **Text classification:** mean **0.002 kWh** (±0.001) per 1,000 inferences.
  - **Text generation:** mean **0.047 kWh** (±0.03) per 1,000 inferences.
  - **Verified ratio of means:** $0.047 / 0.002 = 23.5\times$ (over 20× more energy per 1,000 inferences for generative text models than task-specific text classifiers).
  - **Scope limit:** These are study-specific benchmark averages across selected open models under fixed hardware, batch, and output-length conditions. They are not universal energy constants across all commercial deployments, and the `0.047 kWh` figure reflects _text generation_ rather than directly benchmarking multimodal video/image moderation models (which typically add vision/audio processing overhead).
- **Ecological Footprint: Freshwater Consumption (Li, Yang, Islam, & Ren, 2025):** In _Making AI Less "Thirsty": Uncovering and Addressing the Secret Water Footprint of AI Models_ (_Communications of the ACM_, 68(7), 54–61), Li et al. modeled both on-site and off-site water footprints of AI inference. The authors estimated that generating roughly **10 to 50 medium-length GPT-3 responses** consumes approximately **500 mL** of freshwater, depending on data-center location and time of operation. Specifically, the study distinguishes:
  - **Water consumption** (water permanently evaporated or lost during cooling and power generation) vs. **water withdrawal** (total water drawn from a source, much of which may return).
  - **Direct water** (on-site evaporative cooling towers in data centers) vs. **indirect water** (off-site thermoelectric electricity generation powering the data center).
  - **Scope limit:** Per-query water use varies widely by model size, cooling architecture, local climate, and regional electricity mix; this estimate does not represent a fixed per-prompt constant across all models or providers.
- **Social/Labor Sustainability: Outsourced Content Moderation (Roberts, 2019; Steiger et al., 2021):**
  - Sarah T. Roberts' _Behind the Screen_ (2019, Yale University Press, Chapter 5) provides an ethnographic account of outsourced commercial content moderation in Manila, showing how global platforms rely on Filipino BPO infrastructure, non-disclosure agreements, and low relative wages to screen graphic violence, child sexual abuse material, self-harm, and hate speech. Working conditions vary across vendors and queues, so no single account describes every Filipino BPO worker.
  - Steiger et al. (2021, ACM CHI '21, Article 341, pp. 1–14) conducted a **literature review and synthesis** of research, legal complaints, and reporting on commercial content moderators' psychological well-being. They framed moderation as emotionally taxing labor linked to secondary trauma, anxiety, depression, emotional numbing, and PTSD symptoms, while evaluating programmatic supports (counseling, peer support) and technological safeguards (image blurring, greyscale viewing, audio muting). Notably, Steiger et al. explicitly noted that **"no scientific studies have been conducted quantifying the prevalence of PTSD among moderators"** at the time of publication. Accordingly, this simulator treats moderator psychological harm as a well-documented occupational risk rather than a clinically quantified national prevalence rate.

### 3.4 Information Safety, Privacy, and Digital Rights

_Course Alignment: Topic 3 (RA 10173 Data Privacy Act; Data Minimization; Profiling; RA 8293 Fair Use), Topic 4 (CIA Triad; Duty of Care; RA 10175 Cybercrime Prevention Act)._

- **Networked Disinformation and Meta CIB Enforcement (Ong & Cabañes, 2018; Facebook Newsroom, 2019, 2020):** Ong and Cabañes (2018) documented a professionalized, networked disinformation production model in Philippine politics linking PR strategists, influencers, and fake-account operators. Separately, Meta's public enforcement reports documented removals of networks operating in or targeting the Philippines for **Coordinated Inauthentic Behavior (CIB)**:
  - **March 28, 2019:** Removed 67 Facebook Pages, 68 Facebook accounts, 40 Groups, and 25 Instagram accounts linked to a domestic communications strategist network (Facebook Newsroom, 2019).
  - **September 22, 2020:** Removed two separate networks: a domestic network linked to individuals associated with Philippine military and police (57 Facebook accounts, 31 Pages, 20 Instagram accounts) and a China-originated network targeting Southeast Asia including the Philippines (155 Facebook accounts, 11 Pages, 9 Groups, 6 Instagram accounts) (Facebook Newsroom, 2020).
  - **April 7, 2022:** Ahead of the May 2022 Philippine elections, Meta reported removing over 400 accounts, pages, and groups for inauthentic behavior, "name-flipping," and dangerous-organization policy violations (Meta, 2022).
  - **Scope limit:** CIB enforcement targets coordinated deceptive _behavior_ (fake accounts and covert coordination), not text falsity alone. Platform CIB attributions are company-level enforcement decisions rather than independent judicial rulings and do not establish that every post published by a removed account contained false information. Nor does Ong and Cabañes (2018) prove that every false post in the Philippines comes from an organized campaign.
- **Philippine Data Privacy Act of 2012 (Republic Act No. 10173):** Under **Section 11**, processing of personal information must adhere to **transparency, legitimate purpose, and proportionality**, and data must be collected for specified legitimate purposes, adequate and not excessive, retained only as long as necessary, and protected by organizational, technical, and physical safeguards (Republic of the Philippines, 2012a). **Section 12** sets criteria for lawful processing (such as consent, contract necessity, or legal obligation), and **Section 16** enumerates data-subject rights including the right to be informed, to object, to access, and to rectify or block personal data. Behavioral profiling is not automatically unlawful under RA 10173; legal compliance depends on lawful basis, notice, scope, retention limits, and safeguards. Opaque cross-account profiling without notice or proportionality creates significant compliance and rights risks.
- **Cybercrime Prevention Act of 2012 (Republic Act No. 10175):** RA 10175 criminalizes specific ICT-related offenses, including content-related offenses such as online child pornography and **cyber libel** under **Section 4(c)(4)** (incorporating Article 353 of the Revised Penal Code, with penalties one degree higher under Section 6) (Republic of the Philippines, 2012b). In _Disini v. Secretary of Justice_ (G.R. No. 203335, February 11, 2014), the Philippine Supreme Court upheld cyber libel only as to original authors and struck down provisions penalizing third-party liking, commenting, or sharing. RA 10175 is **not** a general AI content moderation or misinformation law; it is relevant only where moderated content implicates enumerated statutory cybercrimes.
- **Intellectual Property Code of the Philippines (Republic Act No. 8293, as amended by RA 10372):** **Section 185** establishes **Fair Use** strictly as an exception to **copyright** infringement (covering criticism, comment, news reporting, teaching, scholarship, research, and accessible formats added by RA 10372) evaluated under four statutory factors: purpose and character of use, nature of the copyrighted work, amount and substantiality used, and market effect (Republic of the Philippines, 1997). Fair use is relevant when aggressive automated copyright/media filters remove journalism, criticism, or satire; it is **not** a legal defense or general standard for hate speech, harassment, or disinformation.
- **CIA Triad Mapping (IS 201 Topic 4):**
  - _Confidentiality:_ Restricting unauthorized internal or third-party access to private flagged content and behavioral metadata.
  - _Integrity:_ Protecting platform discourse and moderation pipelines against coordinated manipulation and adversarial evasion.
  - _Availability:_ Preventing mass false-positive suspensions from cutting citizens, journalists, and civil society off from public speech channels.

---

## 4. Proposed Simulator Architecture

### 4.1 Six Decision Variables

Every simulation selects **exactly one option** from each categorical variable (`3 × 2 × 3 × 3 × 2 × 3 = 324` total configurations):

| Code   | Decision Variable                     | Options                                                                                    | Core Ethical Tension                                                                                                                          |
| :----- | :------------------------------------ | :----------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| **V1** | **AI Detection Threshold**            | `Lenient` / `Balanced` / `Aggressive Auto-Removal`                                         | False negatives (missed harm) vs. false positives (wrongful takedowns of satire, dissent, or local idioms) and escalated review/compute load. |
| **V2** | **Language & Cultural Training Data** | `English-Dominant` / `Multilingual + Local Dialects (Taglish/Cebuano)`                     | Lower training cost and faster rollout vs. linguistic equity and local context fidelity in the Philippines.                                   |
| **V3** | **Human Oversight & Appeals**         | `Fully Automated` / `Appeals-Only Review` / `Proactive Borderline Review`                  | Contestability and contextual judgment vs. BPO moderator exposure to graphic/toxic content.                                                   |
| **V4** | **Transparency & Explainability**     | `Opaque Notice` / `AI Disclosure Only` / `Statement of Reasons + Public Audit`             | User due process and public accountability vs. engineering, storage, and compliance overhead.                                                 |
| **V5** | **User Data & Behavioral Profiling**  | `Content-Only Analysis` / `Network & Behavioral Profiling (CIB)`                           | Detecting coordinated deceptive networks vs. data minimization, RA 10173 proportionality, and speech chilling.                                |
| **V6** | **AI Model Architecture**             | `Lightweight Classifier` / `Hybrid Triage (Classifier → LLM)` / `Always-On Multimodal LLM` | Multimodal and contextual detection capability vs. >20× inference energy gap and freshwater cooling footprint.                                |

### 4.2 Six Consequence Indicators (Independent 0–100 Scales, Baseline = 50)

The simulator outputs **six independent scores** rather than collapsing them into one overall ethical score, because stakeholders weigh competing values differently.

| Code   | Indicator                                  | Pillar / Dimension                                           | Defined Scope and Subdimensions                                                                                                                                                                                                                                                                                                                                                |
| :----- | :----------------------------------------- | :----------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **I1** | **Linguistic & Demographic Equity**        | Equity & Social Justice _(Mandatory)_                        | Relative parity of moderation accuracy across English, Taglish, Cebuano, and regional/marginalized speakers (minimizing disparate false positives and false negatives).                                                                                                                                                                                                        |
| **I2** | **Governance & Due Process**               | Technology Governance & Responsible Innovation _(Mandatory)_ | Notice clarity, factor-level explainability, public auditability, and meaningful human appeal pathways.                                                                                                                                                                                                                                                                        |
| **I3** | **Environmental Sustainability**           | Computing & Sustainability _(Mandatory: Ecological)_         | Composite directional ecological index grouping three distinct, non-interchangeable subdimensions: (a) inference electricity demand, (b) grid-dependent carbon emissions, and (c) direct/indirect freshwater consumption. Lower resource intensity scores higher.                                                                                                              |
| **I4** | **Moderator Wellbeing (Exposure-Related)** | Computing & Sustainability _(Mandatory: Social/Labor)_       | **Scoped strictly to psychological exposure risk** among commercial content moderators reviewing graphic violence, abuse, and toxic queues. Does _not_ measure job security or automation-driven employment displacement (disclosed in Section 6).                                                                                                                             |
| **I5** | **Information Safety**                     | Safety & Integrity _(Course Topics 4 & 5)_                   | Relative effectiveness at mitigating hate speech, graphic harm, and coordinated disinformation networks.                                                                                                                                                                                                                                                                       |
| **I6** | **Privacy & Free Expression**              | Digital Rights _(Course Topic 3)_                            | Composite digital-rights index combining two distinct subdimensions: (a) informational privacy and data minimization (RA 10173 principles) and (b) protection of legitimate expression, journalism, dissent, and copyright fair use (RA 8293 Sec. 185). Because privacy and expression can diverge in real disputes, grouping them is a deliberate educational simplification. |

---

## 5. Evidence-Informed Hypothetical Scoring and Weighting Methodology

### 5.1 Nature and Limits of the Scoring Framework

This simulator uses an **Evidence-Informed Hypothetical Scoring Framework** designed to demonstrate ethical trade-offs transparently:

- Cited empirical studies, statutes, and governance standards inform the **direction (`+` or `−`)** and **ethical rationale** of each rule.
- The discrete point magnitudes (`±5`, `±10`, `±15`, `±20`) are **researcher-assigned illustrative values** for an educational rule-based model.
- **No cited study establishes exact `+5`, `+10`, `+15`, or `+20` point values.**
- Scores are **unvalidated, non-predictive**, and must never be interpreted as real-world platform KPIs, clinical prevalence rates, or statistical error percentages.
- Starting every indicator at **baseline 50** leaves equal upward and downward headroom (`±50`), while **clamping to `[0, 100]`** keeps all six indicators visually comparable on the dashboard.
- Showing all six bars and radar axes at equal scale reflects **equal visual presentation**, not a mathematically weighted overall score.

| Weight Tier                    | Point Shift | Assignment Criterion (Illustrative)                                                    | Example in Model                                                                                                                                                                        |
| :----------------------------- | ----------: | :------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tier 1 · Minor / Secondary** |        `±5` | Indirect, modest, or secondary documented impact.                                      | Audit-log storage and compute overhead (`I3: −5` under `V4 = Statement of Reasons + Audit`).                                                                                            |
| **Tier 2 · Moderate**          |       `±10` | Clear, direct single-factor trade-off supported by literature or governance standards. | Fully automated moderation removing human contextual checks (`I1: −10`).                                                                                                                |
| **Tier 3 · Major**             |       `±15` | Primary structural risk or protection central to the scenario's ethical tension.       | Network behavioral profiling raising surveillance/privacy risks (`I6: −15`).                                                                                                            |
| **Tier 4 · Dominant**          |       `±20` | Single most decisive architectural driver modeled on an indicator.                     | Always-On Multimodal LLM vs. Lightweight Classifier (`I3: −20` vs. `+20`), directionally reflecting Luccioni et al.'s (2024) 23.5× text-generation vs. classification energy benchmark. |

### 5.2 Unambiguous Scoring Formula

For every indicator $i \in \{I1, I2, I3, I4, I5, I6\}$:

$$\text{Final Score}_i = \text{clamp}\!\left(50 + \sum_{v=1}^{6} \text{MainEffect}_{i}(v, \text{choice}_v) + \sum_{k=1}^{5} \text{Interaction}_{i,k}(\text{state}),\; 0,\; 100\right)$$

**Strict Evaluation Rules:**

1. Exactly one option is active for each variable $V1$–$V6$.
2. Each active option contributes its listed main effect to indicator $i$ **once**.
3. Each interaction $k \in \{1..5\}$ is evaluated against its full boolean condition and applied **at most once** per configuration.
4. Parenthetical interaction notes in the main-effect table below (e.g., `[see Int 1]`) are **cross-references only** and never cause an interaction penalty or bonus to be added twice.
5. Clamping to `[0, 100]` is performed once after summing the baseline, all main effects, and all active interactions.

### 5.3 Main-Effect Rule Matrix

| Decision Variable & Option                                 |        I1: Equity |    I2: Governance |    I3: Env. Sust. | I4: Mod. Wellbeing | I5: Info Safety | I6: Privacy & Speech |
| :--------------------------------------------------------- | ----------------: | ----------------: | ----------------: | -----------------: | --------------: | -------------------: |
| **V1 · Threshold:** Lenient                                |                +5 |                 0 |                 0 |                 +5 |             −10 |                  +15 |
| **V1 · Threshold:** Balanced _(Reference)_                 |                 0 |                 0 |                 0 |                  0 |               0 |                    0 |
| **V1 · Threshold:** Aggressive Auto-Removal                |  −5 _[see Int 1]_ |                −5 |   0 _[see Int 5]_ |   −5 _[see Int 3]_ |             +10 |                  −15 |
| **V2 · Language Data:** English-Dominant                   | −15 _[see Int 1]_ |                 0 |                +5 |                  0 |              −5 |                   −5 |
| **V2 · Language Data:** Multilingual + Local Dialects      |               +15 |                 0 |                −5 |                  0 |              +5 |                   +5 |
| **V3 · Human Oversight:** Fully Automated                  |               −10 |               −15 |                 0 |                +15 |              −5 |                   −5 |
| **V3 · Human Oversight:** Appeals-Only Review              |                +5 |  +5 _[see Int 2]_ |                 0 |                 −5 |               0 |                   +5 |
| **V3 · Human Oversight:** Proactive Borderline Review      |               +10 | +10 _[see Int 2]_ |                 0 |  −10 _[see Int 3]_ |              +5 |                   +5 |
| **V4 · Transparency:** Opaque Notice                       |                 0 |               −15 |                 0 |                  0 |              +5 |    −10 _[see Int 4]_ |
| **V4 · Transparency:** AI Disclosure Only _(Reference)_    |                 0 |                 0 |                 0 |                  0 |               0 |                    0 |
| **V4 · Transparency:** Statement of Reasons + Public Audit |                 0 | +15 _[see Int 2]_ |                −5 |                  0 |               0 |                  +10 |
| **V5 · Profiling:** Content-Only Analysis                  |                 0 |                 0 |                 0 |                  0 |             −10 |                  +15 |
| **V5 · Profiling:** Network & Behavioral Profiling (CIB)   |                −5 |                −5 |                 0 |                  0 |             +15 |    −15 _[see Int 4]_ |
| **V6 · Architecture:** Lightweight Classifier              |                 0 |                 0 |               +20 |                  0 |             −10 |                    0 |
| **V6 · Architecture:** Hybrid Triage (Classifier → LLM)    |                 0 |                 0 |                −5 |                  0 |              +5 |                    0 |
| **V6 · Architecture:** Always-On Multimodal LLM            |                 0 |                −5 | −20 _[see Int 5]_ |                  0 |             +10 |                   −5 |

### 5.4 Interaction Rules (5 Distinct Variable Pairs)

Each interaction fires **at most once** when its complete boolean condition is true. Every delta is a hypothetical modeling adjustment distinct from main effects.

| Code & Name                                     | Variable Pair | Full Boolean Condition                                                                              | Extra Effect (Tier)                          | Mechanism, Evidence Scope & Modeling Assumption                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| :---------------------------------------------- | :------------ | :-------------------------------------------------------------------------------------------------- | :------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Int 1 · Compounded Dialect Censorship**       | `V1` × `V2`   | `V1 == Aggressive` **AND** `V2 == English-Dominant`                                                 | **I1 Equity: −15** _(Major)_                 | **Philippine Application Hypothesis:** Motivated by US AAE offensive-label disparity (Sap et al., 2019), historical non-English resource disparities (Haugen, 2021; Popli, 2021), and local dataset scarcity (Cabasag et al., 2019). Models the plausible equity risk that aggressive auto-removal compounds misclassification when Philippine languages lack adequate training data; not a measured Philippine platform rate.                                                                   |
| **Int 2 · Meaningful Human Oversight**          | `V3` × `V4`   | (`V3 == Appeals-Only` **OR** `V3 == Proactive`) **AND** `V4 == Statement of Reasons + Public Audit` | **I2 Governance: +10** _(Moderate)_          | **Operational Definition:** Defines "meaningful human review" as review backed by factor-level explanations, bounded queues, and override authority, mitigating automation bias and rubber-stamping (Parasuraman & Manzey, 2010; Goddard et al., 2012; Green, 2022) and aligning with EU DSA Art. 17/20 and Santa Clara Principles 2.0. The `+10` bonus is a hypothetical modeling adjustment, not a legally or empirically measured effect; because `V3` takes one value, it never fires twice. |
| **Int 3 · Proactive Queue Surge**               | `V1` × `V3`   | `V1 == Aggressive` **AND** `V3 == Proactive Borderline`                                             | **I4 Mod. Wellbeing: −15** _(Major)_         | **Explicit Workflow Mechanism:** In this modeled workflow, `Aggressive` lowers both the auto-removal cutoff _and_ the borderline escalation cutoff, widening the stream of graphic/toxic borderline items routed to proactive human reviewers under fixed BPO staffing. Grounded directionally in occupational exposure risks (Roberts, 2019; Steiger et al., 2021). Separate workplace mitigations (blurring, breaks, counseling) are unmodeled; `−15` is a hypothetical design assumption.     |
| **Int 4 · Opaque Behavioral Profiling Risk**    | `V5` × `V4`   | `V5 == Network & Behavioral (CIB)` **AND** `V4 == Opaque Notice`                                    | **I6 Privacy & Speech: −10** _(Moderate)_    | **Privacy & Expression Mechanism:** Combines continuous cross-account behavioral inference, metadata retention, and linkage with zero user notice or appeal visibility. Creates acute **compliance risks** under RA 10173 Sections 11, 12, and 16 (transparency, proportionality, lawful basis, right to be informed/object) and chills legitimate speech because users cannot know or contest hidden risk scores. Kept at Moderate because each component is already penalized separately. |
| **Int 5 · Multi-Pass Multimodal Compute Surge** | `V6` × `V1`   | `V6 == Always-On Multimodal LLM` **AND** `V1 == Aggressive`                                         | **I3 Env. Sustainability: −10** _(Moderate)_ | **Explicit Routing Mechanism:** Changing a cutoff alone does not change inference count in a single-pass classifier. Here, pairing `Always-On Multimodal LLM` with an `Aggressive` detection posture triggers multi-pass verification, expanded thread/reply context windows, and denser media-frame extraction across a widened band of borderline posts, compounding electricity and freshwater cooling demands (directionally informed by Luccioni et al., 2024; Li et al., 2025).            |

### 5.5 Worked Examples (Reproducible Manual Calculations)

All 324 combinations were verified computationally. Across all 324 setups, the highest possible minimum score across all six indicators is **50** (no configuration scores above baseline on every dimension simultaneously), and none of the three worked presets clamp at 0 or 100.

#### Worked Example A: "Full Automation"

_Choices:_ `V1 = Aggressive`, `V2 = English-Dominant`, `V3 = Fully Automated`, `V4 = Opaque`, `V5 = Content-Only`, `V6 = Lightweight Classifier`  
_Triggered Interaction:_ **Int 1** (`I1: −15`)

- **I1 Equity:** `50 − 5 − 15 − 10 + 0 + 0 + 0 − 15 (Int 1) = 5`
- **I2 Governance:** `50 − 5 + 0 − 15 − 15 + 0 + 0 = 15`
- **I3 Env. Sustainability:** `50 + 0 + 5 + 0 + 0 + 0 + 20 = 75`
- **I4 Mod. Wellbeing (Exposure-Related):** `50 − 5 + 0 + 15 + 0 + 0 + 0 = 60` _(note: reflects zero graphic-queue exposure, not job security)_
- **I5 Info Safety:** `50 + 10 − 5 − 5 + 5 − 10 − 10 = 35`
- **I6 Privacy & Speech:** `50 − 15 − 5 − 5 − 10 + 15 + 0 = 30`

#### Worked Example B: "Maximum Safety"

_Choices:_ `V1 = Aggressive`, `V2 = Multilingual`, `V3 = Proactive Borderline`, `V4 = Opaque`, `V5 = Behavioral Profiling`, `V6 = Always-On Multimodal LLM`  
_Triggered Interactions:_ **Int 3** (`I4: −15`), **Int 4** (`I6: −10`), **Int 5** (`I3: −10`)

- **I1 Equity:** `50 − 5 + 15 + 10 + 0 − 5 + 0 = 65`
- **I2 Governance:** `50 − 5 + 0 + 10 − 15 − 5 − 5 = 30`
- **I3 Env. Sustainability:** `50 + 0 − 5 + 0 + 0 + 0 − 20 − 10 (Int 5) = 15`
- **I4 Mod. Wellbeing (Exposure-Related):** `50 − 5 + 0 − 10 + 0 + 0 + 0 − 15 (Int 3) = 20`
- **I5 Info Safety:** `50 + 10 + 5 + 5 + 5 + 15 + 10 = 100`
- **I6 Privacy & Speech:** `50 − 15 + 5 + 5 − 10 − 15 − 5 − 10 (Int 4) = 5`

#### Worked Example C: "Privacy & Due Process"

_Choices:_ `V1 = Balanced`, `V2 = Multilingual`, `V3 = Appeals-Only`, `V4 = Statement of Reasons + Audit`, `V5 = Content-Only`, `V6 = Hybrid Triage`  
_Triggered Interaction:_ **Int 2** (`I2: +10`)

- **I1 Equity:** `50 + 0 + 15 + 5 + 0 + 0 + 0 = 70`
- **I2 Governance:** `50 + 0 + 0 + 5 + 15 + 0 + 0 + 10 (Int 2) = 80`
- **I3 Env. Sustainability:** `50 + 0 − 5 + 0 − 5 + 0 − 5 = 35`
- **I4 Mod. Wellbeing (Exposure-Related):** `50 + 0 + 0 − 5 + 0 + 0 + 0 = 45`
- **I5 Info Safety:** `50 + 0 + 5 + 0 + 0 − 10 + 5 = 50`
- **I6 Privacy & Speech:** `50 + 0 + 5 + 5 + 10 + 15 + 0 = 85`

---

## 6. Model-Wide Assumptions and Limitations

1. **Hypothetical, Non-Predictive Index:** All 0–100 values are researcher-assigned illustrative indices showing relative trade-offs, not validated measurements or forecasts.
2. **Equal Visual Presentation vs. Stakeholder Priorities:** The dashboard displays six independent scores equally without computing an overall ethical score; real stakeholders prioritize dimensions differently (e.g., BPO workers vs. regulators vs. platform operators).
3. **Composite Indicator Simplifications:** Grouping electricity, carbon emissions, and freshwater consumption inside `I3`, and grouping informational privacy and free expression inside `I6`, simplifies subdimensions that can diverge in practice.
4. **Exposure-Only Scope of Moderator Wellbeing (`I4`):** `I4` tracks exposure-related psychological risk only. It does **not** capture BPO job security or wage displacement caused by full automation, nor does it model workplace mitigations such as trauma-informed counseling, mandatory rotation, or graphic-media blurring tools.
5. **Philippine Empirical Evidence Gaps:** Public per-language error audits of commercial platforms across Taglish, Cebuano, Ilocano, and Hiligaynon, as well as clinical PTSD prevalence studies among Filipino BPO moderators, remain scarce. Where local empirical data are absent, the model relies on international findings as testable risk hypotheses.
6. **Static Snapshot:** Real-world disinformation campaigns, adversarial evasion, and regulatory regimes evolve over time, whereas the simulator evaluates discrete configurations at a single point in time.

---

## 7. Complete References

### Academic and Empirical Literature

- Burrell, J. (2016). How the machine 'thinks': Understanding opacity in machine learning algorithms. _Big Data & Society_, 3(1), 1–12. https://doi.org/10.1177/2053951715622512
- Cabasag, N. V. P., Chan, V. R. C., Lim, S. C. Y., Gonzales, M. E. M., & Cheng, C. K. (2019). Hate speech in Philippine election-related tweets: Automatic detection and classification using natural language processing. _Philippine Computing Journal_, 14(1), 1–14. https://www.researchgate.net/publication/375911232_Hate_Speech_in_Philippine_Election-Related_Tweets_Automatic_Detection_and_Classification_Using_Natural_Language_Processing (Archived dataset: https://huggingface.co/datasets/SEACrowd/filipino_hatespeech_election)
- Cruz, J. C. B., & Cheng, C. (2020). Establishing baselines for text classification in low-resource languages. _arXiv preprint arXiv:2005.02068_. https://arxiv.org/abs/2005.02068
- Davidson, T., Warmsley, D., Macy, M., & Weber, I. (2017). Automated hate speech detection and the problem of offensive language. In _Proceedings of the International AAAI Conference on Web and Social Media (ICWSM 2017)_, 11(1), 512–515. https://doi.org/10.1609/icwsm.v11i1.14955
- Founta, A. M., Djouvas, C., Chatzakou, D., Leontiadis, I., Blackburn, J., Stringhini, G., Vakali, A., Sirivianos, M., & Kourtellis, N. (2018). Large scale crowdsourcing and characterization of Twitter abusive behavior. In _Proceedings of the International AAAI Conference on Web and Social Media (ICWSM 2018)_, 12(1), 491–500. https://doi.org/10.1609/icwsm.v12i1.14991
- Goddard, K., Roudsari, A., & Wyatt, J. C. (2012). Automation bias: A systematic review of frequency, effect mediators, and mitigators. _Journal of the American Medical Informatics Association_, 19(1), 121–127. https://doi.org/10.1136/amiajnl-2011-000089
- Green, B. (2022). The flaws of policies requiring human oversight of government algorithms. _Computer Law & Security Review_, 45, 105681. https://doi.org/10.1016/j.clsr.2022.105681
- Li, P., Yang, J., Islam, M. A., & Ren, S. (2025). Making AI less "thirsty": Uncovering and addressing the secret water footprint of AI models. _Communications of the ACM_, 68(7), 54–61. https://doi.org/10.1145/3724499
- Luccioni, A. S., Jernite, Y., & Strubell, E. (2024). Power hungry processing: Watts driving the cost of AI deployment? In _Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency (FAccT '24)_ (pp. 85–99). Association for Computing Machinery. https://doi.org/10.1145/3630106.3658542
- Ong, J. C., & Cabañes, J. V. A. (2018). _Architects of networked disinformation: Behind the scenes of troll accounts and fake news production in the Philippines_. Newton Tech4Dev Network; University of Leeds; University of Massachusetts Amherst. https://eprints.whiterose.ac.uk/127312/
- Pacaldo, P. L., & Matias, J. B. (2025). Leveraging machine learning models in developing a web-based multilingual hate speech detection system for Cebuano, Tagalog, and English on social media. _Advances in Engineering and Information Sciences_, 1(1), 1–12. https://doi.org/10.54610/aeis.v1i1.177 (Journal: https://journals.carsu.edu.ph/AEIS)
- Parasuraman, R., & Manzey, D. H. (2010). Complacency and bias in human use of automation: An attentional integration. _Human Factors_, 52(3), 381–410. https://doi.org/10.1177/0018720810376055
- Roberts, S. T. (2019). _Behind the screen: Content moderation in the shadows of social media_. Yale University Press. https://doi.org/10.12987/9780300245318
- Sap, M., Card, D., Gabriel, S., Choi, Y., & Smith, N. A. (2019). The risk of racial bias in hate speech detection. In _Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics (ACL 2019)_ (pp. 1668–1678). Association for Computational Linguistics. https://doi.org/10.18653/v1/P19-1163
- Steiger, M., Bharucha, T. J., Venkatagiri, S., Riedl, M. J., & Lease, M. (2021). The psychological well-being of content moderators: The emotional labor of commercial moderation and avenues for improving support. In _Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems (CHI '21)_ (Article 341, pp. 1–14). Association for Computing Machinery. https://doi.org/10.1145/3411764.3445092

### Official Testimony, Platform Enforcement Reports, and Secondary Reporting

- Facebook Newsroom. (2019, March 28). _Removing coordinated inauthentic behavior from the Philippines_. Meta. https://about.fb.com/news/2019/03/cib-from-the-philippines/
- Facebook Newsroom. (2020, September 22). _Removing coordinated inauthentic behavior_. Meta. https://about.fb.com/news/2020/09/removing-coordinated-inauthentic-behavior-china-philippines/
- Haugen, F. (2021, October 5). _Testimony before the U.S. Senate Committee on Commerce, Science, and Transportation, Subcommittee on Consumer Protection, Product Safety, and Data Security_. U.S. Senate. https://www.commerce.senate.gov/2021/10/protecting-kids-online-testimony-from-a-facebook-whistleblower
- Meta. (2022, April 7). _Meta's adversarial threat report, first quarter 2022_. Meta Platforms. https://about.fb.com/news/2022/04/metas-adversarial-threat-report-q1-2022/
- Popli, N. (2021, October 26). The 5 most important revelations from the "Facebook Papers." _TIME_ [Secondary reporting on leaked 2020 internal Facebook documents]. https://time.com/6110234/facebook-papers-testimony-explained/

### Laws, Jurisprudence, Governance Frameworks, and Professional Codes

- Association for Computing Machinery (ACM). (2018). _ACM Code of Ethics and Professional Conduct_ (Adopted June 22, 2018). https://www.acm.org/code-of-ethics
- Association for Computing Machinery & IEEE Computer Society Joint Task Force on Software Engineering Ethics and Professional Practices. (1999). _Software Engineering Code of Ethics and Professional Practice (Version 5.2)_. https://ethics.acm.org/code-of-ethics/software-engineering-code/
- _Disini v. Secretary of Justice_, G.R. No. 203335 (Supreme Court of the Philippines, February 11, 2014). Lawphil Project. https://lawphil.net/judjuris/juri2014/feb2014/gr_203335_2014.html
- European Union. (2022). _Regulation (EU) 2022/2065 of the European Parliament and of the Council of 19 October 2022 on a Single Market for Digital Services and amending Directive 2000/31/EC (Digital Services Act)_. Official Journal of the European Union. https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R2065
- European Union. (2024). _Regulation (EU) 2024/1689 of the European Parliament and of the Council of 13 June 2024 laying down harmonised rules on artificial intelligence (Artificial Intelligence Act)_ (as amended by Regulation (EU) 2026/1744, Digital Omnibus on AI, entered into force July 27, 2026). Official Journal of the European Union. https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- National Institute of Standards and Technology (NIST). (2023). _Artificial Intelligence Risk Management Framework (AI RMF 1.0)_ (NIST AI 100-1). U.S. Department of Commerce. https://doi.org/10.6028/NIST.AI.100-1
- Republic of the Philippines. (1997). _Republic Act No. 8293: Intellectual Property Code of the Philippines_ (as amended by Republic Act No. 10372, 2013). Official Gazette of the Republic of the Philippines. https://www.officialgazette.gov.ph/1997/06/06/republic-act-no-8293/
- Republic of the Philippines. (2012a). _Republic Act No. 10173: Data Privacy Act of 2012_. Official Gazette of the Republic of the Philippines. https://www.officialgazette.gov.ph/2012/08/15/republic-act-no-10173/
- Republic of the Philippines. (2012b). _Republic Act No. 10175: Cybercrime Prevention Act of 2012_. Official Gazette of the Republic of the Philippines. https://www.officialgazette.gov.ph/2012/09/12/republic-act-no-10175/
- Santa Clara Principles. (2021). _The Santa Clara Principles on Transparency and Accountability in Content Moderation (2.0)_. https://santaclaraprinciples.org/
- UNESCO. (2021). _Recommendation on the Ethics of Artificial Intelligence_ (Adopted November 23, 2021). United Nations Educational, Scientific and Cultural Organization. https://unesdoc.unesco.org/ark:/48223/pf0000381137
