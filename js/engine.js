/* ==========================================================================
   Rule-Based Scoring Engine: IS 201 AI Content Moderation Ethics Simulator
   Pure calculation + dynamic ethical explanations (no AI-generated judgments)
   ========================================================================== */

(function (global) {
  function createEngine(ModelData) {
    const varMap = {};
    const optMap = {};
    ModelData.VARIABLES.forEach(function (v) {
      varMap[v.id] = v;
      v.options.forEach(function (o) {
        optMap[v.id + ":" + o.id] = o;
      });
    });

    const indMap = {};
    ModelData.INDICATORS.forEach(function (ind) {
      indMap[ind.id] = ind;
    });

    function evaluate(state) {
      const raw = {};
      const scores = {};
      const traces = {};

      ModelData.INDICATORS.forEach(function (ind) {
        raw[ind.id] = ModelData.BASELINE;
        traces[ind.id] = [];
      });

      // 1. Main effects
      ModelData.VARIABLES.forEach(function (v) {
        const opt = optMap[v.id + ":" + state[v.id]];
        if (!opt) return;
        Object.keys(opt.effects).forEach(function (indId) {
          const delta = opt.effects[indId];
          if (delta !== 0) {
            raw[indId] += delta;
            traces[indId].push({
              delta: delta,
              label: opt.shortLabel,
              source: v.code,
              isInteraction: false
            });
          }
        });
      });

      // 2. Variable interactions
      const triggeredInteractions = [];
      ModelData.INTERACTIONS.forEach(function (ix) {
        if (ix.test(state)) {
          triggeredInteractions.push(ix);
          raw[ix.indicator] += ix.delta;
          traces[ix.indicator].push({
            delta: ix.delta,
            label: ix.code,
            source: ix.name,
            isInteraction: true
          });
        }
      });

      // 3. Clamp to [0, 100]
      ModelData.INDICATORS.forEach(function (ind) {
        scores[ind.id] = Math.max(0, Math.min(100, raw[ind.id]));
      });

      // 4. Dynamic "Why Scores Changed" explanations
      const whyList = [];
      triggeredInteractions.forEach(function (ix) {
        whyList.push({
          isInteraction: true,
          code: ix.code,
          title: ix.name,
          text: ix.why,
          deltaText: indMap[ix.indicator].shortName + " " + (ix.delta > 0 ? "+" : "−") + Math.abs(ix.delta)
        });
      });

      if (state.v2 === "english" && state.v1 !== "aggressive") {
        whyList.push({
          isInteraction: false,
          text: "English-dominant training lowers Equity (−15) and Information Safety (−10), modeling local fairness risks for Taglish, Cebuano, and regional speakers when non-English training data are scarce."
        });
      } else if (state.v2 === "multilingual") {
        whyList.push({
          isInteraction: false,
          text: "Multilingual and local dialect training lifts Equity (+15) and Safety (+10), with a minor compute overhead (−5 Env. Sust.)."
        });
      }

      if (state.v3 === "auto") {
        whyList.push({
          isInteraction: false,
          text: "Fully automated moderation removes graphic-queue exposure (+15 Mod. Wellbeing, exposure-only) while eliminating human appeals (−15 Governance, −10 Equity). Job-displacement risk is outside I4."
        });
      } else if ((state.v3 === "appeals" || state.v3 === "proactive") && state.v4 !== "sor") {
        whyList.push({
          isInteraction: false,
          text: "Human review is active, but without a Factor-Level Statement of Reasons it remains vulnerable to automation bias and rubber-stamping (Interaction 2 does not trigger)."
        });
      }

      if (state.v6 === "llm" && state.v1 !== "aggressive") {
        whyList.push({
          isInteraction: false,
          text: "Always-On Multimodal LLMs lift Information Safety (+15) at a dominant ecological cost (−20 Env. Sust., reflecting Luccioni et al.'s 23.5× text-generation vs. classification energy ratio and Li et al.'s freshwater cooling footprint)."
        });
      } else if (state.v6 === "light") {
        whyList.push({
          isInteraction: false,
          text: "Lightweight classifiers maximize energy restraint (+20 Env. Sust.) but miss complex multimodal misinformation and sarcasm (−10 Safety)."
        });
      }

      if (state.v5 === "profiling" && state.v4 !== "opaque") {
        whyList.push({
          isInteraction: false,
          text: "Network and behavioral profiling improves detection of coordinated deceptive networks (+15 Safety) while imposing a major privacy and RA 10173 proportionality cost (−15 Privacy & Speech)."
        });
      }

      // 5. Dynamic "Who Gains, Who Loses"
      const whoList = [];
      if (state.v2 === "multilingual") {
        whoList.push("Filipino, Taglish, and Cebuano speakers gain locally adapted moderation designed to reduce dialect misclassification risks.");
      } else {
        whoList.push("English-fluent users are prioritized; Taglish and regional-dialect speakers face higher unverified misclassification risk.");
      }

      if (state.v3 === "auto") {
        whoList.push("BPO content moderators avoid traumatic graphic queues (though full automation creates unmodeled job-displacement risk), while wrongly flagged users lose human appeals.");
      } else if (state.v3 === "appeals") {
        whoList.push("Contested users gain a human appeals path while BPO moderators face moderate rather than constant proactive graphic-queue exposure.");
      } else {
        whoList.push("Everyday users gain proactive contextual screening, while Filipino BPO moderators absorb heightened occupational trauma and burnout risk.");
      }

      if (state.v5 === "profiling") {
        whoList.push("Safety teams gain visibility into coordinated deceptive networks, while ordinary users face expanded behavioral tracking and RA 10173 privacy risks.");
      } else {
        whoList.push("Privacy-conscious citizens and journalists retain stronger data minimization (RA 10173), while coordinated deceptive networks are harder to spot from isolated posts.");
      }

      if (state.v6 === "light") {
        whoList.push("The environment and power grid benefit from low-energy classification, while complex multimodal harm is harder to detect.");
      } else if (state.v6 === "hybrid") {
        whoList.push("Hybrid triage limits heavy LLM calls to borderline cases, balancing compute restraint with contextual accuracy.");
      } else {
        whoList.push("The environment absorbs the highest electricity and evaporative cooling-water footprint to run always-on multimodal inference.");
      }

      // 6. Dynamic Trade-Off & 4 Ethical Lenses (IS 201 Topic 2)
      const ranked = ModelData.INDICATORS.map(function (ind) {
        return { id: ind.id, name: ind.name, shortName: ind.shortName, score: scores[ind.id] };
      }).sort(function (a, b) { return b.score - a.score; });

      const highest = ranked[0];
      const lowest = ranked[ranked.length - 1];
      const spread = highest.score - lowest.score;

      const tradeSummary = spread < 20
        ? "Scores cluster tightly (" + lowest.score + "–" + highest.score + "): this setup avoids severe collapse on any single pillar, but delivers no dominant peak."
        : "Strongest on " + highest.name + " (" + highest.score + ") and weakest on " + lowest.name + " (" + lowest.score + "). Raising " + lowest.shortName + " requires changing a decision that currently supports another value.";

      const lenses = {
        consequentialism: scores.saf >= 70 && (scores.env <= 35 || scores.priv <= 35)
          ? "Maximizes harm reduction (Safety " + scores.saf + "), but generates severe collateral damage in " + lowest.shortName + " (" + lowest.score + ")."
          : scores.saf <= 40
            ? "Low Information Safety (" + scores.saf + ") leaves communities exposed to viral hate speech and disinformation."
            : "Weighs moderate harm reduction (Safety " + scores.saf + ") against ecological (" + scores.env + ") and human labor (" + scores.mod + ") costs.",
        deontology: scores.gov >= 70 && scores.priv >= 65
          ? "Respects user autonomy, RA 10173 proportionality, and due process (Governance " + scores.gov + ", Privacy " + scores.priv + ")."
          : "Strains duties to users: opaque rules, missing human appeals, or behavioral profiling infringe rights regardless of efficiency.",
        virtue: state.v4 === "sor" && state.v2 === "multilingual"
          ? "Reflects professional honesty about AI limits and direct care for local language communities."
          : "Tests professional competence and honesty. Deploying biased or opaque tools puts convenience ahead of the public interest (IEEE-CS/ACM Code).",
        justice: scores.eq >= 70
          ? "Distributes moderation accuracy more fairly across Philippine languages (Equity " + scores.eq + "), though check who bears labor/compute burdens."
          : "Unequal burden distribution (Equity " + scores.eq + "): high overall accuracy masks disproportionate false positives on non-English speakers."
      };

      return {
        scores: scores,
        raw: raw,
        traces: traces,
        triggeredInteractions: triggeredInteractions,
        whyList: whyList,
        whoList: whoList,
        tradeSummary: tradeSummary,
        lenses: lenses,
        highest: highest,
        lowest: lowest
      };
    }

    return {
      evaluate: evaluate
    };
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = createEngine;
  } else {
    global.EthicsEngine = createEngine(global.ModelData);
  }
})(typeof window !== "undefined" ? window : globalThis);
