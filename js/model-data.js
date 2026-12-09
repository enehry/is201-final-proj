/* ==========================================================================
   Canonical Model Data: IS 201 AI Content Moderation Ethics Simulator
   Single source of truth matching documents/research-brief.md
   and documents/model-rules-and-evidence.md
   ========================================================================== */

(function (global) {
  const BASELINE = 50;

  // Indicator colors identify indicators only. They are a color-blind-safe set with
  // no red or green, so a color never reads as a good/bad verdict. Light-theme
  // values here; css/styles.css overrides them per theme via --pillar-<id>.
  const INDICATORS = [
    {
      id: "eq",
      code: "I1",
      name: "Linguistic & Demographic Equity",
      shortName: "Equity",
      pillar: "Equity & Social Justice",
      mandatory: true,
      color: "#2b7bd6", // identity color only (no good/bad meaning); was #7b1113
      highDesc: "Relative parity across English, Taglish, Cebuano, and regional/marginalized speakers with low disparate error rates.",
      lowDesc: "Non-English and marginalized communities face disproportionate false positives or missed harmful speech."
    },
    {
      id: "gov",
      code: "I2",
      name: "Governance & Due Process",
      shortName: "Governance",
      pillar: "Technology Governance",
      mandatory: true,
      color: "#2a2f8f", // identity color only (no good/bad meaning); was #18181b
      highDesc: "Clear notices, factor-level explainability, public audit records, and meaningful human appeal pathways.",
      lowDesc: "Opaque takedowns, rubber-stamp oversight without override authority, and obstructed user redress."
    },
    {
      id: "env",
      code: "I3",
      name: "Environmental Sustainability",
      shortName: "Env. Sust.",
      pillar: "Sustainability (Ecological)",
      mandatory: true,
      color: "#7a6200", // identity color only (no good/bad meaning); was #014421
      highDesc: "Restrained inference electricity, grid-dependent carbon emissions, and direct/indirect freshwater consumption.",
      lowDesc: "Heavy continuous compute electricity and evaporative cooling water demand at platform scale."
    },
    {
      id: "mod",
      code: "I4",
      name: "Moderator Wellbeing (Exposure)",
      shortName: "Mod. Wellbeing",
      pillar: "Sustainability (Labor Exposure)",
      mandatory: true,
      color: "#c76a00", // identity color only (no good/bad meaning); was #92400e
      highDesc: "Minimal psychological exposure to graphic violence, abuse, and toxic queues (does not measure job security or automation displacement).",
      lowDesc: "Acute occupational exposure to distressing content, emotional exhaustion, and PTSD symptom risk under high queue volume."
    },
    {
      id: "saf",
      code: "I5",
      name: "Information Safety",
      shortName: "Info Safety",
      pillar: "Safety & Integrity",
      mandatory: false,
      color: "#a0267a", // identity color only (no good/bad meaning); was #14532d
      highDesc: "Strong relative mitigation of hate speech, graphic harm, and coordinated deceptive networks.",
      lowDesc: "Harmful content and organized disinformation campaigns spread largely unchecked."
    },
    {
      id: "priv",
      code: "I6",
      name: "Privacy & Free Expression",
      shortName: "Privacy & Speech",
      pillar: "Digital Rights",
      mandatory: false,
      color: "#5c3d1e", // identity color only (no good/bad meaning); was #3f3f46
      highDesc: "Data minimization aligned with RA 10173 principles alongside protection of legitimate speech, journalism, and copyright fair use (RA 8293 Sec. 185).",
      lowDesc: "Opaque behavioral profiling, heightened RA 10173 compliance risks, speech chilling, and heavy wrongful removals."
    }
  ];

  /* --------------------------------------------------------------------------
     PROPOSED WEIGHT CHANGES (review/improvements branch)
     Every changed effect carries a "CHANGE Cn" comment with its previous value.
     Cn ids match PROPOSED_MODEL_CHANGES.md. To revert a single change, restore
     the "was" value shown in the comment. effectNotes holds a one-line reason
     for each nonzero effect, keyed by indicator id (optional field).
     -------------------------------------------------------------------------- */
  const VARIABLES = [
    {
      id: "v1",
      code: "V1",
      name: "AI Detection Threshold",
      description: "Controls both the automated removal cutoff and the borderline escalation threshold.",
      options: [
        {
          id: "lenient",
          label: "Lenient",
          shortLabel: "Lenient",
          // CHANGE C11: env was +5. C13: saf was -15.
          effects: { eq: 5, gov: 0, env: 0, mod: 5, saf: -10, priv: 15 },
          effectNotes: {
            eq: "Higher cutoffs mean fewer wrongful removals of non-standard dialect speech (Sap et al., 2019).",
            mod: "Fewer items cross the borderline escalation cutoff, so human review queues are smaller.",
            saf: "More harmful posts stay below the removal cutoff and remain visible (UNESCO, 2021: Safety vs. Fairness).",
            priv: "Fewer wrongful takedowns of criticism, news, and fair-use commentary (RA 8293 Sec. 185)."
          },
          evidence: "Balances harm reduction vs. rights (Topic 2); UNESCO (2021) Safety vs. Fairness; RA 8293 Sec. 185 copyright fair use for criticism/news.",
          concepts: "Topic 2 (Ethical Lenses), Topic 3 (RA 8293 Sec. 185), Topic 5 (Safety vs. Fairness)",
          assumption: "Assumes substantial harmful traffic online, so lenient cutoffs leave more abuse visible while lowering wrongful removals and queue volume."
        },
        {
          id: "balanced",
          label: "Balanced",
          shortLabel: "Balanced",
          // CHANGE C1: now the reference option (all zeros). Was gov +5, saf +5.
          effects: { eq: 0, gov: 0, env: 0, mod: 0, saf: 0, priv: 0 },
          effectNotes: {},
          evidence: "NIST AI RMF 1.0 (NIST, 2023) voluntary risk-proportionate controls; Duty of Care (Topic 4).",
          concepts: "Topic 4 (Duty of Care), Topic 5 (NIST AI RMF 1.0)",
          assumption: "Reference option: the other two thresholds are scored relative to this one. Moderate cutoffs still produce both error types; they are simply not shifted from baseline."
        },
        {
          id: "aggressive",
          label: "Aggressive Auto-Removal",
          shortLabel: "Aggressive",
          // CHANGE C10: eq was -10. C11: env was -5. C13: saf was +15.
          effects: { eq: -5, gov: -5, env: 0, mod: -5, saf: 10, priv: -15 },
          effectNotes: {
            eq: "Lower cutoffs raise false positives on non-standard dialects (Sap et al., 2019); the compounded English-only case is carried by Int 1.",
            gov: "More automated removals issued without the human review the Santa Clara Principles 2.0 (2021) call for.",
            mod: "The lower borderline cutoff routes more items into human review queues.",
            saf: "More harmful posts cross the removal cutoff and are taken down.",
            priv: "Satire, journalism, and local idioms are removed more often, chilling legitimate speech."
          },
          evidence: "Sap et al. (2019) non-standard dialect false-positive risk (US AAE context motivating local testing); Santa Clara Principles 2.0 (2021); Topic 4 Availability.",
          concepts: "Topic 2 (Consequentialism vs. Rights), Topic 4 (Availability)",
          assumption: "Assumes automated classifiers misread satire, journalism, and local idioms, and that an aggressive posture lowers both removal and borderline escalation cutoffs."
        }
      ]
    },
    {
      id: "v2",
      code: "V2",
      name: "Language & Cultural Training Data",
      description: "Whether training corpora cover Philippine languages, Taglish code-switching, and regional dialects.",
      options: [
        {
          id: "english",
          label: "English-Dominant",
          shortLabel: "English-Only",
          // CHANGE C5: gov was -5. C13: saf was -10.
          effects: { eq: -15, gov: 0, env: 5, mod: 0, saf: -5, priv: -5 },
          effectNotes: {
            eq: "Philippine-language speech is misclassified more often when training data are English-dominant (Sap et al., 2019; Haugen, 2021; Popli, 2021).",
            env: "Hypothesis: a single-language model needs less capacity and inference compute than multilingual coverage (NEEDS SOURCE for a multilingual-specific figure).",
            saf: "Hate speech written in Tagalog, Taglish, or Cebuano is missed more often (Cabasag et al., 2019; Cruz & Cheng, 2020).",
            priv: "Wrongful removals of Taglish and regional speech chill legitimate expression (speech side of I6)."
          },
          evidence: "Sap et al. (2019) up to 2x offensive/abusive labeling on US AAE; 2020–2021 disclosures of 87% Facebook misinformation classification spending on US (Popli, 2021) or English vs. ~9% English users (Haugen, 2021); Cabasag et al. (2019) & Cruz & Cheng (2020) local dataset gaps.",
          concepts: "Topic 2 (Justice & Fairness; ACM 1.4), Topic 5 (UNESCO Fairness)",
          assumption: "Models Philippine underperformance as a high-priority local fairness risk given dataset scarcity and historical global underinvestment, while noting public commercial platform audits are scarce."
        },
        {
          id: "multilingual",
          label: "Multilingual + Local Dialects",
          shortLabel: "Multilingual",
          // CHANGE C5: gov was +5. C6: mod was +5. C13: saf was +10.
          effects: { eq: 15, gov: 0, env: -5, mod: 0, saf: 5, priv: 5 },
          effectNotes: {
            eq: "Local Tagalog/Cebuano/English benchmarks show dialect-aware training narrows the accuracy gap (Cabasag et al., 2019; Cruz & Cheng, 2020; Pacaldo & Matias, 2025).",
            env: "Hypothesis: broader language coverage adds model capacity and inference compute (NEEDS SOURCE for a multilingual-specific figure).",
            saf: "Hate speech in Philippine languages is caught more often; kept at Tier 1 because the same accuracy gain is already counted on Equity.",
            priv: "Fewer wrongful removals of Taglish and regional speech (speech side of I6)."
          },
          evidence: "Sap et al. (2019) dialect-aware annotation; Cabasag et al. (2019), Cruz & Cheng (2020), & Pacaldo & Matias (2025) multilingual Tagalog/Cebuano/English transformer benchmarks; ACM Code 1.4 (2018).",
          concepts: "Topic 5 (Fairness), Topic 6 (Inclusive Design & Maintenance)",
          assumption: "Assumes local datasets are curated with native speakers familiar with Philippine pragmatics rather than relying only on translated English labels."
        }
      ]
    },
    {
      id: "v3",
      code: "V3",
      name: "Human Oversight & Appeals",
      description: "Role of human BPO content moderators in reviewing flagged posts and user appeals.",
      options: [
        {
          id: "auto",
          label: "Fully Automated",
          shortLabel: "Automated",
          effects: { eq: -10, gov: -15, env: 0, mod: 15, saf: -5, priv: -5 },
          effectNotes: {
            eq: "No human cultural judgment to correct dialect and context errors (UNESCO, 2021: Human Oversight).",
            gov: "No human appeal path, contrary to the Santa Clara Principles 2.0 (2021) and EU DSA Art. 20 (benchmark).",
            mod: "Removes graphic-queue exposure for BPO moderators (Roberts, 2019; Steiger et al., 2021); job displacement is outside I4.",
            saf: "Context-dependent harm that automation misreads is not caught by a human second look.",
            priv: "Wrongful removals cannot be reversed through human appeal, so legitimate speech stays down."
          },
          evidence: "UNESCO (2021) Human Oversight; Santa Clara Principles 2.0 (2021) Appeal; EU DSA Art. 20 (comparative benchmark); Roberts (2019) & Steiger et al. (2021).",
          concepts: "Topic 5 (Human Oversight, 4IR vs. 5IR)",
          assumption: "Assumes algorithms lack human cultural judgment. The +15 on I4 tracks removed graphic-queue exposure only and does not capture BPO job displacement."
        },
        {
          id: "appeals",
          label: "Appeals-Only Review",
          shortLabel: "Appeals-Only",
          // CHANGE C2: mod was 0 (appeal review queue cost). C7: saf was +5.
          effects: { eq: 5, gov: 5, env: 0, mod: -5, saf: 0, priv: 5 },
          effectNotes: {
            eq: "Dialect speakers can contest wrongful removals through a human appeal.",
            gov: "Provides the human appeal path required by the Santa Clara Principles 2.0 (2021) and EU DSA Art. 20 (benchmark).",
            mod: "Appeal queues still expose BPO reviewers to contested graphic and abusive content (Roberts, 2019; Steiger et al., 2021).",
            priv: "Wrongly removed posts can be restored on appeal."
          },
          evidence: "Santa Clara Principles 2.0 (2021) voluntary Appeal standard; EU DSA Art. 20 internal complaint-handling with qualified staff (EU benchmark); Roberts (2019) & Steiger et al. (2021) review-queue exposure.",
          concepts: "Topic 5 (Responsibility & Accountability), Topic 5 (Sustainability: Labor Exposure)",
          assumption: "Assumes user appeal volume is substantially lower than total flagged volume, so moderator exposure is real but smaller than under proactive review."
        },
        {
          id: "proactive",
          label: "Proactive Borderline Review",
          shortLabel: "Proactive",
          // CHANGE C2b: env was -5. C14: saf was +10.
          effects: { eq: 10, gov: 10, env: 0, mod: -10, saf: 0, priv: 5 },
          effectNotes: {
            eq: "Human reviewers apply local cultural context to borderline Taglish and regional posts before removal.",
            gov: "Borderline decisions get human review before enforcement, not only after an appeal.",
            mod: "Large proactive queues raise secondary trauma, anxiety, and PTSD symptom risk (Roberts, 2019, Ch. 5; Steiger et al., 2021).",
            priv: "Fewer wrongful removals of legitimate borderline speech."
          },
          evidence: "Roberts (2019, Ch. 5) Manila outsourced moderation ethnography; Steiger et al. (2021, CHI review) secondary trauma, anxiety, and PTSD symptom risks (PTSD prevalence unquantified).",
          concepts: "Topic 5 (Sustainability: Labor Exposure), Topic 2 (ACM Well-Being)",
          assumption: "Assumes commercial BPO queues involve significant distressing exposure; workplace mitigations (blurring, counseling, shift caps) are outside the model. Net safety effect set to 0: borderline review both restores wrongly removed posts and catches missed harm."
        }
      ]
    },
    {
      id: "v4",
      code: "V4",
      name: "Transparency & Explainability",
      description: "Specificity of user notices, automation disclosure, and public reporting.",
      options: [
        {
          id: "opaque",
          label: "Opaque Notice",
          shortLabel: "Opaque",
          // CHANGE C3: saf was 0 (evasion-resistance hypothesis, NEEDS SOURCE). C8: eq was -5.
          effects: { eq: 0, gov: -15, env: 0, mod: 0, saf: 5, priv: -10 },
          effectNotes: {
            gov: "Users cannot see which rule was applied, so they cannot meaningfully contest it (Santa Clara Principles 2.0, 2021: Notice).",
            saf: "Hypothesis: withholding specific grounds makes it harder for coordinated networks to probe and evade detection rules (NEEDS SOURCE).",
            priv: "Users cannot contest wrongful removals or learn what data drove them (Topic 6: Dark Patterns, Obstruction)."
          },
          evidence: "UNESCO (2021) Transparency & Explainability; Santa Clara Principles 2.0 (2021) Notice & Numbers; EU DSA Art. 17 (benchmark); Topic 6 Dark Patterns.",
          concepts: "Topic 5 (Transparency), Topic 6 (Dark Patterns: Obstruction)",
          assumption: "Assumes users cannot meaningfully contest errors or document disparate impact when notices omit specific policy grounds. The +5 Safety effect is an unverified evasion-resistance hypothesis awaiting group approval."
        },
        {
          id: "disclosure",
          label: "AI Disclosure Only",
          shortLabel: "AI Disclosure",
          // CHANGE C4: now the reference option (all zeros). Was gov +5.
          effects: { eq: 0, gov: 0, env: 0, mod: 0, saf: 0, priv: 0 },
          effectNotes: {},
          evidence: "UNESCO (2021) distinguishes informing users of AI involvement (transparency) from explaining why an action occurred (explainability).",
          concepts: "Topic 5 (Transparency vs. Explainability)",
          assumption: "Reference option: Opaque Notice and Statement of Reasons are scored relative to this one. Disclosing automated involvement is honest but insufficient for effective appeals."
        },
        {
          id: "sor",
          label: "Statement of Reasons + Audit",
          shortLabel: "Statement + Audit",
          // CHANGE C8: eq was +5. C9: saf was +5.
          effects: { eq: 0, gov: 15, env: -5, mod: 0, saf: 0, priv: 10 },
          effectNotes: {
            gov: "Factor-level Statements of Reasons and public transparency reporting (EU DSA Art. 15, 17, 24(5) benchmark; Santa Clara Principles 2.0, 2021).",
            env: "Every decision is logged to a public transparency database (EU DSA Art. 24(5)), adding storage and compute overhead (size of overhead is an assumption).",
            priv: "Users are told the grounds and data behind decisions, supporting RA 10173 Sec. 11 & 16 transparency and the right to be informed."
          },
          evidence: "EU DSA Art. 15, 17, & 24(5) (annual reports, Statements of Reasons, anonymized public Transparency Database; EU benchmark); Santa Clara Principles 2.0 (2021); RA 10173 Sec. 11 & 16.",
          concepts: "Topic 3 (RA 10173 Transparency), Topic 5 (Explainability), Topic 6 (Documentation)",
          assumption: "Assumes notices are written in clear local language rather than dense legal jargon, and audit logging adds modest storage/compute overhead."
        }
      ]
    },
    {
      id: "v5",
      code: "V5",
      name: "User Data & Behavioral Profiling",
      description: "Whether moderation inspects post content only or links cross-account behavioral networks.",
      options: [
        {
          id: "content",
          label: "Content-Only Analysis",
          shortLabel: "Content-Only",
          // CHANGE C12: gov was +5, env was +5.
          effects: { eq: 0, gov: 0, env: 0, mod: 0, saf: -10, priv: 15 },
          effectNotes: {
            saf: "Coordinated networks craft posts that look benign one at a time, so text-only checks miss them (Ong & Cabañes, 2018; Meta CIB reports).",
            priv: "Processes only the post itself, matching RA 10173 Sec. 11 proportionality and data minimization (Topic 6: Privacy by Design)."
          },
          evidence: "RA 10173 Sec. 11 (proportionality, adequacy, retention limits); Topic 6 Privacy by Design; Ong & Cabañes (2018) & Meta Philippine CIB reports (2019, 2020, 2022).",
          concepts: "Topic 3 (Data Minimization, RA 10173), Topic 6 (Privacy by Design)",
          assumption: "Assumes organized deceptive networks craft individual posts that appear benign in isolation, limiting text-only detection."
        },
        {
          id: "profiling",
          label: "Network & Behavioral (CIB)",
          shortLabel: "Behavioral Profiling",
          // CHANGE C12: env was -5.
          effects: { eq: -5, gov: -5, env: 0, mod: 0, saf: 15, priv: -15 },
          effectNotes: {
            eq: "Shared-IP and shared-device signals can misattribute ordinary users (e.g. shared households, internet cafés) to networks.",
            gov: "Hidden behavioral inferences are hard for users to see or contest (RA 10173 Sec. 16, right to be informed).",
            saf: "Cross-account signals expose coordinated inauthentic behavior (Ong & Cabañes, 2018; Meta CIB reports 2019, 2020, 2022).",
            priv: "Continuous cross-account tracking raises RA 10173 Sec. 11 & 12 proportionality and lawful-basis risks."
          },
          evidence: "Ong & Cabañes (2018) Philippine networked disinformation; Meta CIB reports (2019, 2020, 2022; company enforcement actions, not judicial rulings); RA 10173 Sec. 11, 12, 16; RA 10175 Sec. 4(c)(4) narrow statutory scope.",
          concepts: "Topic 3 (Profiling & RA 10173), Topic 4 (Proportionality & CIA Integrity)",
          assumption: "Assumes continuous cross-account metadata logging and behavioral inference retention create surveillance, shared-IP misattribution, and secondary-use risks."
        }
      ]
    },
    {
      id: "v6",
      code: "V6",
      name: "AI Model Architecture",
      description: "Computational class of AI model deployed to screen text, images, and video at scale.",
      options: [
        {
          id: "light",
          label: "Lightweight Classifier",
          shortLabel: "Lightweight",
          // CHANGE C15: eq was -5, gov was +5.
          effects: { eq: 0, gov: 0, env: 20, mod: 0, saf: -10, priv: 0 },
          effectNotes: {
            env: "Task-specific classification used ~0.002 kWh per 1,000 inferences vs. ~0.047 kWh for text generation (Luccioni et al., 2024, Table 2).",
            saf: "Assumption: small classifiers struggle with sarcasm and multimodal memes (detection-accuracy gap NEEDS SOURCE)."
          },
          evidence: "Luccioni, Jernite, & Strubell (2024, FAccT Table 2): task-specific text classification averaged 0.002 (±0.001) kWh per 1,000 inferences vs. 0.047 (±0.03) kWh for text generation (23.5x ratio of means).",
          concepts: "Topic 5 (Sustainability: Ecological)",
          assumption: "Assumes discriminative classifiers handle straightforward text well while struggling with sarcasm and multimodal memes."
        },
        {
          id: "hybrid",
          label: "Hybrid Triage (Classifier → LLM)",
          shortLabel: "Hybrid Triage",
          // CHANGE C15: eq was +5. C16: mod was +5. C17: env was 0 (escalation compute). C13: saf was +10.
          effects: { eq: 0, gov: 0, env: -5, mod: 0, saf: 5, priv: 0 },
          effectNotes: {
            env: "The escalated share runs on a generative model costing ~23.5x a classifier per inference (Luccioni et al., 2024), on top of classifying every post.",
            saf: "Uncertain posts get a second, context-aware pass (assumption; accuracy gain NEEDS SOURCE)."
          },
          evidence: "Luccioni et al. (2024) task-proportionate model selection and generation vs. classification energy ratio; UNESCO (2021) Sustainability.",
          concepts: "Topic 5 (5IR Sustainability & Safety)",
          assumption: "Assumes lightweight classifiers screen routine posts and escalate only a small uncertain share to a larger model; that share sets the size of the energy cost."
        },
        {
          id: "llm",
          label: "Always-On Multimodal LLM",
          shortLabel: "Multimodal LLM",
          // CHANGE C15: eq was +5. C16: mod was +5. C13: saf was +15.
          effects: { eq: 0, gov: -5, env: -20, mod: 0, saf: 10, priv: -5 },
          effectNotes: {
            gov: "Generative outputs can hallucinate rationales that are hard to audit or explain to users (Topic 5: Hallucination).",
            env: "~0.047 kWh per 1,000 generation inferences (Luccioni et al., 2024) plus ~500 mL freshwater per 10–50 responses (Li et al., 2025).",
            saf: "Assumption: multimodal models read memes, images, and sarcasm in context (accuracy gain NEEDS SOURCE).",
            priv: "Every post, image, and video is processed by a large general-purpose model (Topic 5: Data Privacy)."
          },
          evidence: "Luccioni et al. (2024): 0.047 (±0.03) kWh per 1,000 text-generation inferences (23.5x text classifiers; multimodal adds further unbenchmarked load); Li et al. (2025, CACM): ~500 mL freshwater consumed per 10–50 medium-length GPT-3 responses.",
          concepts: "Topic 5 (Sustainability, Hallucination, Data Privacy)",
          assumption: "Assumes continuous multimodal inference across millions of daily posts makes electricity and cooling water the dominant ecological driver."
        }
      ]
    }
  ];

  const INTERACTIONS = [
    {
      id: "int1",
      code: "Int 1",
      name: "Compounded Dialect Censorship",
      pair: ["v1", "v2"],
      pairLabel: "V1 (Threshold) × V2 (Language Data)",
      conditionText: "Aggressive Auto-Removal AND English-Dominant",
      indicator: "eq",
      delta: -15,
      tier: "Major",
      test: function (st) { return st.v1 === "aggressive" && st.v2 === "english"; },
      why: "Philippine application hypothesis: combining aggressive automated removal with English-dominant training risks compounding false positives on Taglish, Cebuano, and regional speech, motivated by US AAE bias findings (Sap et al., 2019) and historical non-English resource gaps (Haugen, 2021; Popli, 2021).",
      evidence: "Sap et al. (2019, ACL) US AAE offensive-label disparity; Haugen (2021) & Popli (2021) 87%/13% historical resource gap; Cabasag et al. (2019).",
      concepts: "Topic 2 (Justice & Fairness), Topic 5 (Fairness & Non-Discrimination)",
      assumption: "Hypothetical local risk interaction requiring per-language commercial evaluation in the Philippines; applied at most once."
    },
    {
      id: "int2",
      code: "Int 2",
      name: "Meaningful Human Oversight",
      pair: ["v3", "v4"],
      pairLabel: "V3 (Human Oversight) × V4 (Transparency)",
      conditionText: "(Appeals-Only OR Proactive) AND Statement of Reasons + Audit",
      indicator: "gov",
      delta: 10,
      tier: "Moderate",
      test: function (st) { return (st.v3 === "appeals" || st.v3 === "proactive") && st.v4 === "sor"; },
      why: "Human review delivers meaningful accountability only when backed by factor-level explanations, manageable queues, and override authority, helping counter automation bias and rubber-stamping (Parasuraman & Manzey, 2010; Goddard et al., 2012; Green, 2022).",
      evidence: "Parasuraman & Manzey (2010); Goddard et al. (2012); Green (2022); EU DSA Art. 17 & 20; Santa Clara Principles 2.0 (2021); EU AI Act Art. 14 (high-risk AI benchmark, effective Dec. 2027 under Reg. 2026/1744).",
      concepts: "Topic 5 (Human Oversight & Explainability), Topic 2 (Deontology)",
      assumption: "Hypothetical +10 bonus assuming reviewers hold genuine authority and time to override AI flags; fires at most once per configuration."
    },
    {
      id: "int3",
      code: "Int 3",
      name: "Proactive Queue Surge",
      pair: ["v1", "v3"],
      pairLabel: "V1 (Threshold) × V3 (Human Oversight)",
      conditionText: "Aggressive Auto-Removal AND Proactive Borderline Review",
      indicator: "mod",
      delta: -15,
      tier: "Major",
      test: function (st) { return st.v1 === "aggressive" && st.v3 === "proactive"; },
      why: "In this workflow, an aggressive posture lowers both auto-removal and borderline escalation cutoffs, routing a surge of graphic and toxic borderline items into proactive BPO queues under fixed staffing (Roberts, 2019; Steiger et al., 2021).",
      evidence: "Roberts (2019, Ch. 5) Manila BPO moderation; Steiger et al. (2021, CHI review) occupational trauma risks (clinical PTSD prevalence unquantified).",
      concepts: "Topic 5 (Sustainability: Labor Exposure), Topic 2 (ACM Avoid Harm)",
      assumption: "Hypothetical penalty assuming fixed BPO staffing and unbuffered queue surges; separate mitigations (blurring, breaks, counseling) are unmodeled."
    },
    {
      id: "int4",
      code: "Int 4",
      name: "Opaque Behavioral Profiling Risk",
      pair: ["v5", "v4"],
      pairLabel: "V5 (Profiling) × V4 (Transparency)",
      conditionText: "Network & Behavioral Profiling AND Opaque Notice",
      indicator: "priv",
      // CHANGE C18: was -15 (Major). Profiling (-15) and Opaque (-10) already score each risk on its own.
      delta: -10,
      tier: "Moderate",
      test: function (st) { return st.v5 === "profiling" && st.v4 === "opaque"; },
      why: "Undisclosed cross-account behavioral tracking paired with opaque notices creates acute compliance risks under RA 10173 (Sec. 11 transparency/proportionality, Sec. 12 lawful basis, Sec. 16 right to be informed/object) and chills legitimate speech because users cannot contest hidden inferences.",
      evidence: "Republic Act No. 10173 (Data Privacy Act of 2012, Sec. 11, 12, 16); IS 201 Topic 3 (Profiling) & Topic 4 (Proportionality).",
      concepts: "Topic 3 (RA 10173, Profiling), Topic 4 (Security is Not the Only Value)",
      assumption: "Hypothetical rights-risk penalty modeling combined surveillance and enforcement opacity rather than asserting automatic per se illegality. Kept at Moderate because each component is already penalized separately."
    },
    {
      id: "int5",
      code: "Int 5",
      name: "Multi-Pass Multimodal Compute Surge",
      pair: ["v6", "v1"],
      pairLabel: "V6 (Architecture) × V1 (Threshold)",
      conditionText: "Always-On Multimodal LLM AND Aggressive Auto-Removal",
      indicator: "env",
      delta: -10,
      tier: "Moderate",
      test: function (st) { return st.v6 === "llm" && st.v1 === "aggressive"; },
      why: "Under this routing policy, pairing an Always-On Multimodal LLM with an aggressive posture triggers multi-pass verification, expanded thread context windows, and denser media-frame analysis on a wider borderline band, compounding electricity and freshwater cooling demand (Luccioni et al., 2024; Li et al., 2025).",
      evidence: "Luccioni et al. (2024, FAccT Table 2: 23.5x text-generation vs. classification energy ratio); Li et al. (2025, CACM: ~500 mL per 10–50 GPT-3 responses).",
      concepts: "Topic 5 (Sustainability: Ecological)",
      assumption: "Hypothetical compute-surge penalty driven by explicit multi-pass re-evaluation routing rather than a cutoff change alone."
    }
  ];

  const PRESETS = [
    {
      id: "presetA",
      // CHANGE C19: preset names made neutral. Was "Preset A: Cost-Cutting Automated".
      name: "Preset A: Automation-First",
      summary: "Aggressive + English-Dominant + Automated + Opaque + Content-Only + Lightweight",
      state: { v1: "aggressive", v2: "english", v3: "auto", v4: "opaque", v5: "content", v6: "light" }
    },
    {
      id: "presetB",
      // Was "Preset B: Max Surveillance & Safety".
      name: "Preset B: Safety-Maximizing",
      summary: "Aggressive + Multilingual + Proactive + Opaque + Behavioral Profiling + Multimodal LLM",
      state: { v1: "aggressive", v2: "multilingual", v3: "proactive", v4: "opaque", v5: "profiling", v6: "llm" }
    },
    {
      id: "presetC",
      // Was "Preset C: Human-Centered 5IR / DSA".
      name: "Preset C: Rights-Forward",
      summary: "Balanced + Multilingual + Appeals-Only + Statement of Reasons + Content-Only + Hybrid",
      state: { v1: "balanced", v2: "multilingual", v3: "appeals", v4: "sor", v5: "content", v6: "hybrid" }
    }
  ];

  const DEFAULT_STATE = {
    v1: "balanced",
    v2: "english",
    v3: "appeals",
    v4: "disclosure",
    v5: "content",
    v6: "hybrid"
  };

  const ModelData = {
    BASELINE: BASELINE,
    INDICATORS: INDICATORS,
    VARIABLES: VARIABLES,
    INTERACTIONS: INTERACTIONS,
    PRESETS: PRESETS,
    DEFAULT_STATE: DEFAULT_STATE
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = ModelData;
  } else {
    global.ModelData = ModelData;
  }
})(typeof window !== "undefined" ? window : globalThis);
