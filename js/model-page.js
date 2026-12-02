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
      btn.classList.toggle("active", btn.dataset.varId === activeFilter);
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
          td.className = "num " + fmt.cls;
          td.textContent = fmt.text;
          tr.appendChild(td);
        });

        var tdEvi = document.createElement("td");
        tdEvi.textContent = opt.evidence;
        tr.appendChild(tdEvi);

        var tdConcepts = document.createElement("td");
        tdConcepts.textContent = opt.concepts;
        tr.appendChild(tdConcepts);

        var tdAssume = document.createElement("td");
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
      tdPair.textContent = ix.pairLabel;
      tr.appendChild(tdPair);

      var tdCond = document.createElement("td");
      tdCond.className = "mono";
      tdCond.style.fontSize = "12px";
      tdCond.textContent = ix.conditionText;
      tr.appendChild(tdCond);

      var tdDelta = document.createElement("td");
      var fmt = formatCellDelta(ix.delta);
      tdDelta.className = "num " + fmt.cls;
      tdDelta.textContent = indNameById[ix.indicator] + " (" + fmt.text + ")";
      tr.appendChild(tdDelta);

      var tdEvi = document.createElement("td");
      tdEvi.textContent = ix.evidence;
      tr.appendChild(tdEvi);

      var tdConcepts = document.createElement("td");
      tdConcepts.textContent = ix.concepts;
      tr.appendChild(tdConcepts);

      var tdAssume = document.createElement("td");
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
      table.className = "data-table";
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
        tdInd.innerHTML = "<strong>" + ind.code + ": " + ind.name + "</strong>";

        var tdBase = document.createElement("td");
        tdBase.className = "num";
        tdBase.textContent = String(Data.BASELINE);

        var tdSteps = document.createElement("td");
        tdSteps.className = "mono";
        tdSteps.style.fontSize = "12px";
        var parts = res.traces[ind.id].map(function (t) {
          var sign = t.delta > 0 ? "+" + t.delta : "\u2212" + Math.abs(t.delta);
          return sign + " (" + t.label + ")";
        });
        tdSteps.textContent = parts.length ? parts.join(" ") : "0 (no shifts)";

        var tdFinal = document.createElement("td");
        tdFinal.className = "num";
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

  renderFilterBar();
  renderRuleTable();
  renderInteractions();
  renderWorkedExamples();
})();
