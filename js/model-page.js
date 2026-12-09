/* ==========================================================================
   Model Documentation Renderer: IS 201 AI Content Moderation Ethics Simulator
   Dynamically renders rule matrix, interactions, and worked examples from ModelData
   ========================================================================== */

(function () {
  var Data = window.ModelData;
  var Engine = window.EthicsEngine;
  if (!Data || !Engine) return;

  var filterBarEl = document.getElementById("ruleFilterBar");
  var ruleBodyEl = document.getElementById("ruleTableBody");
  var interactionsBodyEl = document.getElementById("interactionsTableBody");
  var workedEl = document.getElementById("workedExamplesContainer");
  var statsBodyEl = document.getElementById("statsTableBody");
  var bestMinEl = document.getElementById("bestMinScore");

  // Short qualitative description per indicator for the stats table.
  var RANGE_BEHAVIOR = {
    eq: "Responds most to language coverage and the threshold × language interaction (Int 1).",
    gov: "Rewards explainable human oversight (Int 2) and penalizes opaque automation.",
    env: "Driven by model architecture, reflecting Luccioni et al.'s (2024) 23.5× generation vs. classification energy ratio, plus multi-pass routing (Int 5).",
    mod: "Tracks BPO graphic-queue exposure and proactive queue surges (excludes automation job-displacement risk).",
    saf: "Trades off directly against privacy and linguistic equity.",
    priv: "Tracks profiling proportionality, RA 10173 compliance risks, and speech chilling."
  };

  var activeFilter = "all";

  function formatCellDelta(val) {
    if (!val) {
      return { text: "0", cls: "val-zero" };
    }
    if (val > 0) {
      return { text: "+" + val, cls: "val-pos" };
    }
    return { text: "\u2212" + Math.abs(val), cls: "val-neg" };
  }

  function renderFilterBar() {
    if (!filterBarEl) return;
    filterBarEl.innerHTML = "";

    var allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "filter-btn active";
    allBtn.dataset.varId = "all";
    allBtn.textContent = "All Variables (16 Rules)";
    allBtn.addEventListener("click", function () {
      activeFilter = "all";
      updateFilterButtons();
      renderRuleTable();
    });
    filterBarEl.appendChild(allBtn);

    Data.VARIABLES.forEach(function (v) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn";
      btn.dataset.varId = v.id;
      btn.textContent = v.code + ": " + v.name;
      btn.addEventListener("click", function () {
        activeFilter = v.id;
        updateFilterButtons();
        renderRuleTable();
      });
      filterBarEl.appendChild(btn);
    });
  }

  function updateFilterButtons() {
    if (!filterBarEl) return;
    filterBarEl.querySelectorAll(".filter-btn").forEach(function (btn) {
      var isActive = btn.dataset.varId === activeFilter;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function renderRuleTable() {
    if (!ruleBodyEl) return;
    ruleBodyEl.innerHTML = "";

    Data.VARIABLES.forEach(function (v) {
      if (activeFilter !== "all" && activeFilter !== v.id) return;

      v.options.forEach(function (opt) {
        var tr = document.createElement("tr");

        var tdVar = document.createElement("td");
        tdVar.className = "rm-var-cell";
        tdVar.setAttribute("data-label", "Variable & Option");
        var codeLabel = document.createElement("span");
        codeLabel.className = "code-label";
        codeLabel.textContent = v.code;
        var optStrong = document.createElement("strong");
        optStrong.className = "cell-title";
        optStrong.textContent = opt.label;
        var varSmall = document.createElement("span");
        varSmall.className = "cell-sub";
        varSmall.textContent = v.name;
        tdVar.appendChild(codeLabel);
        tdVar.appendChild(optStrong);
        tdVar.appendChild(varSmall);
        tr.appendChild(tdVar);

        Data.INDICATORS.forEach(function (ind) {
          var td = document.createElement("td");
          var fmt = formatCellDelta(opt.effects[ind.id] || 0);
          td.className = "num rm-delta-cell " + fmt.cls;
          td.setAttribute("data-label", ind.code);
          td.textContent = fmt.text;
          tr.appendChild(td);
        });

        var tdNotes = document.createElement("td");
        tdNotes.className = "rm-meta-cell";
        tdNotes.setAttribute("data-label", "Why Each Effect");
        var notes = opt.effectNotes || {};
        var noteList = document.createElement("ul");
        noteList.className = "rm-effect-notes";
        Data.INDICATORS.forEach(function (ind) {
          var val = opt.effects[ind.id] || 0;
          if (!val) return;
          var li = document.createElement("li");
          var d = document.createElement("span");
          var f = formatCellDelta(val);
          d.className = "effect-delta " + f.cls;
          d.textContent = ind.code + " " + f.text;
          li.appendChild(d);
          var n = document.createElement("span");
          n.className = "effect-note";
          n.textContent = notes[ind.id] || "No per-effect note yet.";
          li.appendChild(n);
          noteList.appendChild(li);
        });
        if (noteList.children.length) {
          tdNotes.appendChild(noteList);
        } else {
          tdNotes.textContent = "Reference option: no shift from baseline.";
        }
        tr.appendChild(tdNotes);

        var tdEvi = document.createElement("td");
        tdEvi.className = "rm-meta-cell";
        tdEvi.setAttribute("data-label", "Supporting Evidence / Law");
        tdEvi.textContent = opt.evidence;
        tr.appendChild(tdEvi);

        var tdConcepts = document.createElement("td");
        tdConcepts.className = "rm-meta-cell";
        tdConcepts.setAttribute("data-label", "IS 201 Concepts");
        tdConcepts.textContent = opt.concepts;
        tr.appendChild(tdConcepts);

        var tdAssume = document.createElement("td");
        tdAssume.className = "rm-meta-cell";
        tdAssume.setAttribute("data-label", "Rule-Specific Assumption");
        tdAssume.textContent = opt.assumption;
        tr.appendChild(tdAssume);

        ruleBodyEl.appendChild(tr);
      });
    });
  }

  function renderInteractions() {
    if (!interactionsBodyEl) return;
    interactionsBodyEl.innerHTML = "";

    var indNameById = {};
    Data.INDICATORS.forEach(function (ind) {
      indNameById[ind.id] = ind.code + ": " + ind.shortName;
    });

    Data.INTERACTIONS.forEach(function (ix) {
      var tr = document.createElement("tr");

      var tdName = document.createElement("td");
      tdName.setAttribute("data-label", "Interaction & Tier");
      var tierLabel = document.createElement("span");
      tierLabel.className = "tier-tag" + (ix.tier === "Major" ? " major" : "");
      tierLabel.textContent = ix.code + " (" + ix.tier + ")";
      var title = document.createElement("strong");
      title.className = "cell-title";
      title.textContent = ix.name;
      tdName.appendChild(tierLabel);
      tdName.appendChild(title);
      tr.appendChild(tdName);

      var tdPair = document.createElement("td");
      tdPair.setAttribute("data-label", "Variable Pair");
      tdPair.textContent = ix.pairLabel;
      tr.appendChild(tdPair);

      var tdCond = document.createElement("td");
      tdCond.className = "mono";
      tdCond.style.fontSize = "12px";
      tdCond.setAttribute("data-label", "Trigger Condition");
      tdCond.textContent = ix.conditionText;
      tr.appendChild(tdCond);

      var tdDelta = document.createElement("td");
      var fmt = formatCellDelta(ix.delta);
      tdDelta.className = "num " + fmt.cls;
      tdDelta.setAttribute("data-label", "Extra Effect");
      tdDelta.textContent = indNameById[ix.indicator] + " (" + fmt.text + ")";
      tr.appendChild(tdDelta);

      var tdEvi = document.createElement("td");
      tdEvi.setAttribute("data-label", "Evidence & Reasoning");
      tdEvi.textContent = ix.evidence;
      tr.appendChild(tdEvi);

      var tdConcepts = document.createElement("td");
      tdConcepts.setAttribute("data-label", "IS 201 Concepts");
      tdConcepts.textContent = ix.concepts;
      tr.appendChild(tdConcepts);

      var tdAssume = document.createElement("td");
      tdAssume.setAttribute("data-label", "Rule-Specific Assumption");
      tdAssume.textContent = ix.assumption;
      tr.appendChild(tdAssume);

      interactionsBodyEl.appendChild(tr);
    });
  }

  function renderWorkedExamples() {
    if (!workedEl) return;
    workedEl.innerHTML = "";

    Data.PRESETS.forEach(function (p) {
      var res = Engine.evaluate(p.state);

      var panel = document.createElement("div");
      panel.className = "panel panel-spaced";

      var header = document.createElement("div");
      header.className = "panel-header";

      var left = document.createElement("div");
      var h3 = document.createElement("h3");
      h3.textContent = p.name;
      var sub = document.createElement("p");
      sub.className = "muted-note";
      sub.textContent = p.summary;
      left.appendChild(h3);
      left.appendChild(sub);

      var cta = document.createElement("a");
      cta.href = "./simulator.html?preset=" + encodeURIComponent(p.id);
      cta.className = "btn btn-sm btn-primary";
      cta.textContent = "Load in Simulator";

      header.appendChild(left);
      header.appendChild(cta);
      panel.appendChild(header);

      var tableWrap = document.createElement("div");
      tableWrap.className = "table-wrap";

      var table = document.createElement("table");
      table.className = "data-table responsive-stack worked-table";
      table.innerHTML =
        "<thead><tr>" +
        "<th>Indicator</th>" +
        "<th class=\"num\">Baseline</th>" +
        "<th>Main Effects and Interactions</th>" +
        "<th class=\"num\">Raw → Final</th>" +
        "</tr></thead>";

      var tbody = document.createElement("tbody");
      Data.INDICATORS.forEach(function (ind) {
        var tr = document.createElement("tr");

        var tdInd = document.createElement("td");
        tdInd.setAttribute("data-label", "Indicator");
        tdInd.innerHTML = "<strong>" + ind.code + ": " + ind.name + "</strong>";

        var tdBase = document.createElement("td");
        tdBase.className = "num";
        tdBase.setAttribute("data-label", "Baseline");
        tdBase.textContent = String(Data.BASELINE);

        var tdSteps = document.createElement("td");
        tdSteps.className = "mono";
        tdSteps.style.fontSize = "12px";
        tdSteps.setAttribute("data-label", "Main Effects & Interactions");
        var parts = res.traces[ind.id].map(function (t) {
          var sign = t.delta > 0 ? "+" + t.delta : "\u2212" + Math.abs(t.delta);
          return sign + " (" + t.label + ")";
        });
        tdSteps.textContent = parts.length ? parts.join(" ") : "0 (no shifts)";

        var tdFinal = document.createElement("td");
        tdFinal.className = "num";
        tdFinal.setAttribute("data-label", "Raw → Final");
        var raw = res.raw[ind.id];
        var fin = res.scores[ind.id];
        tdFinal.innerHTML = raw !== fin
          ? raw + " \u2192 <strong>" + fin + "</strong>"
          : "<strong>" + fin + "</strong>";

        tr.appendChild(tdInd);
        tr.appendChild(tdBase);
        tr.appendChild(tdSteps);
        tr.appendChild(tdFinal);
        tbody.appendChild(tr);
      });

      table.appendChild(tbody);
      tableWrap.appendChild(table);
      panel.appendChild(tableWrap);

      var note = document.createElement("p");
      note.className = "body-sm";
      note.style.marginTop = "12px";
      note.textContent = "Triggered interactions: " +
        (res.triggeredInteractions.length
          ? res.triggeredInteractions.map(function (ix) { return ix.code + " (" + ix.name + ")"; }).join("; ")
          : "None") +
        ". " + res.tradeSummary;
      panel.appendChild(note);

      workedEl.appendChild(panel);
    });
  }

  // Exhaustive range statistics over every combination, computed with the
  // same engine as the simulator so the numbers always match it.
  function renderStats() {
    if (!statsBodyEl && !bestMinEl) return;
    var states = [{}];
    Data.VARIABLES.forEach(function (v) {
      var next = [];
      states.forEach(function (st) {
        v.options.forEach(function (o) {
          var copy = {};
          Object.keys(st).forEach(function (k) { copy[k] = st[k]; });
          copy[v.id] = o.id;
          next.push(copy);
        });
      });
      states = next;
    });

    var stats = {};
    Data.INDICATORS.forEach(function (ind) {
      stats[ind.id] = { min: Infinity, max: -Infinity, sum: 0 };
    });
    var bestMin = -Infinity;
    states.forEach(function (st) {
      var res = Engine.evaluate(st);
      var minHere = Infinity;
      Data.INDICATORS.forEach(function (ind) {
        var sc = res.scores[ind.id];
        var s = stats[ind.id];
        if (sc < s.min) s.min = sc;
        if (sc > s.max) s.max = sc;
        s.sum += sc;
        if (sc < minHere) minHere = sc;
      });
      if (minHere > bestMin) bestMin = minHere;
    });

    if (bestMinEl) bestMinEl.textContent = String(bestMin);
    if (!statsBodyEl) return;
    statsBodyEl.innerHTML = "";
    Data.INDICATORS.forEach(function (ind) {
      var s = stats[ind.id];
      var tr = document.createElement("tr");
      var cells = [
        ["Indicator", null, ind.code + ": " + ind.name, true],
        ["Min", "num", String(s.min)],
        ["Max", "num", String(s.max)],
        ["Mean", "num", (s.sum / states.length).toFixed(1)],
        ["Range Behavior", null, RANGE_BEHAVIOR[ind.id] || ""]
      ];
      cells.forEach(function (c) {
        var td = document.createElement("td");
        td.setAttribute("data-label", c[0]);
        if (c[1]) td.className = c[1];
        if (c[3]) {
          var strong = document.createElement("strong");
          strong.textContent = c[2];
          td.appendChild(strong);
        } else {
          td.textContent = c[2];
        }
        tr.appendChild(td);
      });
      statsBodyEl.appendChild(tr);
    });
  }

  renderFilterBar();
  updateFilterButtons();
  renderRuleTable();
  renderInteractions();
  renderWorkedExamples();
  renderStats();
})();
