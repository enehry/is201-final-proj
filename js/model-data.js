/* ==========================================================================
   Canonical Model Data: IS 201 AI Content Moderation Ethics Simulator
   Single source of truth matching documents/research-brief.md
   and documents/model-rules-and-evidence.md
   ========================================================================== */

(function (global) {
  const BASELINE = 50;

  const INDICATORS = [
    {
      id: "eq",
      code: "I1",
      name: "Linguistic & Demographic Equity",
      shortName: "Equity",
      pillar: "Equity & Social Justice",
      mandatory: true,
      color: "#7b1113",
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
      color: "#18181b",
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
      color: "#014421",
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
      color: "#92400e",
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
      color: "#14532d",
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
      color: "#3f3f46",
      highDesc: "Data minimization aligned with RA 10173 principles alongside protection of legitimate speech, journalism, and copyright fair use (RA 8293 Sec. 185).",
      lowDesc: "Opaque behavioral profiling, heightened RA 10173 compliance risks, speech chilling, and heavy wrongful removals."
    }
  ];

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
          effects: { eq: 5, gov: 0, env: 5, mod: 5, saf: -15, priv: 15 },
          evidence: "Balances harm reduction vs. rights (Topic 2); UNESCO (2021) Safety vs. Fairness; RA 8293 Sec. 185 copyright fair use for criticism/news.",
          concepts: "Topic 2 (Ethical Lenses), Topic 3 (RA 8293 Sec. 185), Topic 5 (Safety vs. Fairness)",
          assumption: "Assumes substantial harmful traffic online, so lenient cutoffs leave more abuse visible while lowering wrongful removals and queue volume."
        },
        {
          id: "balanced",
          label: "Balanced",
          shortLabel: "Balanced",
          effects: { eq: 0, gov: 5, env: 0, mod: 0, saf: 5, priv: 0 },
          evidence: "NIST AI RMF 1.0 (NIST, 2023) voluntary risk-proportionate controls; Duty of Care (Topic 4).",
          concepts: "Topic 4 (Duty of Care), Topic 5 (NIST AI RMF 1.0)",
          assumption: "Assumes moderate cutoffs avoid extreme false-positive or false-negative tails without eliminating either error type alone."
        },
        {
          id: "aggressive",
          label: "Aggressive Auto-Removal",
          shortLabel: "Aggressive",
          effects: { eq: -10, gov: -5, env: -5, mod: -5, saf: 15, priv: -15 },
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
          effects: { eq: -15, gov: -5, env: 5, mod: 0, saf: -10, priv: -5 },
          evidence: "Sap et al. (2019) up to 2x offensive/abusive labeling on US AAE; 2020–2021 disclosures of 87% Facebook misinformation classification spending on US (Popli, 2021) or English vs. ~9% English users (Haugen, 2021); Cabasag et al. (2019) & Cruz & Cheng (2020) local dataset gaps.",
          concepts: "Topic 2 (Justice & Fairness; ACM 1.4), Topic 5 (UNESCO Fairness)",
          assumption: "Models Philippine underperformance as a high-priority local fairness risk given dataset scarcity and historical global underinvestment, while noting public commercial platform audits are scarce."
        },
        {
          id: "multilingual",
          label: "Multilingual + Local Dialects",
          shortLabel: "Multilingual",
          effects: { eq: 15, gov: 5, env: -5, mod: 5, saf: 10, priv: 5 },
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
          evidence: "UNESCO (2021) Human Oversight; Santa Clara Principles 2.0 (2021) Appeal; EU DSA Art. 20 (comparative benchmark); Roberts (2019) & Steiger et al. (2021).",
          concepts: "Topic 5 (Human Oversight, 4IR vs. 5IR)",
          assumption: "Assumes algorithms lack human cultural judgment. The +15 on I4 tracks removed graphic-queue exposure only and does not capture BPO job displacement."
        },
        {
          id: "appeals",
          label: "Appeals-Only Review",
          shortLabel: "Appeals-Only",
          effects: { eq: 5, gov: 5, env: 0, mod: 0, saf: 5, priv: 5 },
          evidence: "Santa Clara Principles 2.0 (2021) voluntary Appeal standard; EU DSA Art. 20 internal complaint-handling with qualified staff (EU benchmark).",
          concepts: "Topic 5 (Responsibility & Accountability)",
          assumption: "Assumes user appeal volume is substantially lower than total flagged volume, keeping moderator graphic exposure moderate."
        },
        {
          id: "proactive",
          label: "Proactive Borderline Review",
          shortLabel: "Proactive",
          effects: { eq: 10, gov: 10, env: -5, mod: -10, saf: 10, priv: 5 },
          evidence: "Roberts (2019, Ch. 5) Manila outsourced moderation ethnography; Steiger et al. (2021, CHI review) secondary trauma, anxiety, and PTSD symptom risks (PTSD prevalence unquantified).",
          concepts: "Topic 5 (Sustainability: Labor Exposure), Topic 2 (ACM Well-Being)",
          assumption: "Assumes commercial BPO queues involve significant distressing exposure; workplace mitigations (blurring, counseling, shift caps) are outside the model."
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
          effects: { eq: -5, gov: -15, env: 0, mod: 0, saf: 0, priv: -10 },
          evidence: "UNESCO (2021) Transparency & Explainability; Santa Clara Principles 2.0 (2021) Notice & Numbers; EU DSA Art. 17 (benchmark); Topic 6 Dark Patterns.",
          concepts: "Topic 5 (Transparency), Topic 6 (Dark Patterns: Obstruction)",
          assumption: "Assumes users cannot meaningfully contest errors or document disparate impact when notices omit specific policy grounds."
        },
        {
          id: "disclosure",
          label: "AI Disclosure Only",
          shortLabel: "AI Disclosure",
          effects: { eq: 0, gov: 5, env: 0, mod: 0, saf: 0, priv: 0 },
          evidence: "UNESCO (2021) distinguishes informing users of AI involvement (transparency) from explaining why an action occurred (explainability).",
          concepts: "Topic 5 (Transparency vs. Explainability)",
          assumption: "Assumes disclosing automated involvement improves honesty over silence but remains insufficient for effective appeals."
        },
        {
          id: "sor",
          label: "Statement of Reasons + Audit",
          shortLabel: "Statement + Audit",
          effects: { eq: 5, gov: 15, env: -5, mod: 0, saf: 5, priv: 10 },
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
          effects: { eq: 0, gov: 5, env: 5, mod: 0, saf: -10, priv: 15 },
          evidence: "RA 10173 Sec. 11 (proportionality, adequacy, retention limits); Topic 6 Privacy by Design; Ong & Cabañes (2018) & Meta Philippine CIB reports (2019, 2020, 2022).",
          concepts: "Topic 3 (Data Minimization, RA 10173), Topic 6 (Privacy by Design)",
          assumption: "Assumes organized deceptive networks craft individual posts that appear benign in isolation, limiting text-only detection."
        },
        {
          id: "profiling",
          label: "Network & Behavioral (CIB)",
          shortLabel: "Behavioral Profiling",
          effects: { eq: -5, gov: -5, env: -5, mod: 0, saf: 15, priv: -15 },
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
          effects: { eq: -5, gov: 5, env: 20, mod: 0, saf: -10, priv: 0 },
          evidence: "Luccioni, Jernite, & Strubell (2024, FAccT Table 2): task-specific text classification averaged 0.002 (±0.001) kWh per 1,000 inferences vs. 0.047 (±0.03) kWh for text generation (23.5x ratio of means).",
          concepts: "Topic 5 (Sustainability: Ecological)",
          assumption: "Assumes discriminative classifiers handle straightforward text well while struggling with sarcasm and multimodal memes."
        },
        {
          id: "hybrid",
          label: "Hybrid Triage (Classifier → LLM)",
          shortLabel: "Hybrid Triage",
          effects: { eq: 5, gov: 0, env: 0, mod: 5, saf: 10, priv: 0 },
          evidence: "Luccioni et al. (2024) task-proportionate model selection; UNESCO (2021) Sustainability.",
          concepts: "Topic 5 (5IR Sustainability & Safety)",
          assumption: "Assumes lightweight classifiers screen routine posts and escalate only a small uncertain share to a larger model."
        },
        {
          id: "llm",
          label: "Always-On Multimodal LLM",
          shortLabel: "Multimodal LLM",
          effects: { eq: 5, gov: -5, env: -20, mod: 5, saf: 15, priv: -5 },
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
      delta: -15,
      tier: "Major",
      test: function (st) { return st.v5 === "profiling" && st.v4 === "opaque"; },
      why: "Undisclosed cross-account behavioral tracking paired with opaque notices creates acute compliance risks under RA 10173 (Sec. 11 transparency/proportionality, Sec. 12 lawful basis, Sec. 16 right to be informed/object) and chills legitimate speech because users cannot contest hidden inferences.",
      evidence: "Republic Act No. 10173 (Data Privacy Act of 2012, Sec. 11, 12, 16); IS 201 Topic 3 (Profiling) & Topic 4 (Proportionality).",
      concepts: "Topic 3 (RA 10173, Profiling), Topic 4 (Security is Not the Only Value)",
      assumption: "Hypothetical rights-risk penalty modeling combined surveillance and enforcement opacity rather than asserting automatic per se illegality."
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
      name: "Preset A: Cost-Cutting Automated",
      summary: "Aggressive + English-Dominant + Automated + Opaque + Content-Only + Lightweight",
      state: { v1: "aggressive", v2: "english", v3: "auto", v4: "opaque", v5: "content", v6: "light" }
    },
    {
      id: "presetB",
      name: "Preset B: Max Surveillance & Safety",
      summary: "Aggressive + Multilingual + Proactive + Opaque + Behavioral Profiling + Multimodal LLM",
      state: { v1: "aggressive", v2: "multilingual", v3: "proactive", v4: "opaque", v5: "profiling", v6: "llm" }
    },
    {
      id: "presetC",
      name: "Preset C: Human-Centered 5IR / DSA",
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
