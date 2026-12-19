/* ==========================================================================
   Simulator UI Controller: IS 201 AI Content Moderation Ethics Simulator
   ========================================================================== */

(function () {
  var Data = window.ModelData;
  var Engine = window.EthicsEngine;
  if (!Data || !Engine) return;

  function cloneState(src) {
    var out = {};
    Object.keys(src).forEach(function (k) {
      out[k] = src[k];
    });
    return out;
  }

  function resolveInitialState() {
    var params = new URLSearchParams(window.location.search);
    var presetId = params.get("preset");
    if (presetId) {
      var found = Data.PRESETS.find(function (p) { return p.id === presetId; });
      if (found) return cloneState(found.state);
    }
    return cloneState(Data.DEFAULT_STATE);
  }

  var state = resolveInitialState();
  var prevScores = null;
  var deltaTimers = {};

  var presetGroupEl = document.getElementById("presetGroup");
  var varsEl = document.getElementById("varsContainer");
  var indsEl = document.getElementById("indsContainer");
  var radarEl = document.getElementById("radarChart");
  var dockGridEl = document.getElementById("dockGrid");
  var dockIxMetaEl = document.getElementById("dockIxMeta");
  var dockJumpLinkEl = document.getElementById("dockJumpLink");
  var controlsPanelEl = document.getElementById("controlsPanel");
  var dashboardPanelEl = document.getElementById("dashboardPanel");
  var whyEl = document.getElementById("whyList");
  var whoEl = document.getElementById("whoList");
  var tradeEl = document.getElementById("tradeSummary");
  var lensConseqEl = document.getElementById("lensConseq");
  var lensDeontEl = document.getElementById("lensDeont");
  var lensVirtueEl = document.getElementById("lensVirtue");
  var lensJusticeEl = document.getElementById("lensJustice");

  function statesEqual(a, b) {
    return Data.VARIABLES.every(function (v) {
      return a[v.id] === b[v.id];
    });
  }

  function formatSigned(n) {
    return n > 0 ? "+" + n : "\u2212" + Math.abs(n);
  }

  function renderPresets() {
    if (!presetGroupEl) return;
    presetGroupEl.innerHTML = "";

    var label = document.createElement("span");
    label.className = "preset-label";
    label.textContent = "Scenarios:";
    presetGroupEl.appendChild(label);

    Data.PRESETS.forEach(function (p) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-sm preset-btn";
      btn.dataset.presetId = p.id;
      btn.title = p.summary;
      btn.textContent = p.name;
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", function () {
        state = cloneState(p.state);
        render();
      });
      presetGroupEl.appendChild(btn);
    });

    var resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.id = "resetBtn";
    resetBtn.className = "btn btn-sm";
    resetBtn.textContent = "Reset Default";
    resetBtn.addEventListener("click", function () {
      state = cloneState(Data.DEFAULT_STATE);
      render();
    });
    presetGroupEl.appendChild(resetBtn);
  }

  function createThumbSvg() {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 16 20");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "20");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("aria-hidden", "true");

    var poly = document.createElementNS(svgNS, "polygon");
    poly.setAttribute("class", "thumb-body");
    poly.setAttribute("points", "8,1 15,7 15,19 1,19 1,7");

    var grip = document.createElementNS(svgNS, "line");
    grip.setAttribute("class", "thumb-grip");
    grip.setAttribute("x1", "8");
    grip.setAttribute("y1", "9");
    grip.setAttribute("x2", "8");
    grip.setAttribute("y2", "15");

    svg.appendChild(poly);
    svg.appendChild(grip);
    return svg;
  }

  function renderVariables() {
    if (!varsEl) return;
    varsEl.innerHTML = "";

    Data.VARIABLES.forEach(function (v) {
      var block = document.createElement("div");
      block.className = "var-block";

      var head = document.createElement("div");
      head.className = "var-head";

      var title = document.createElement("label");
      title.className = "var-name";
      title.setAttribute("for", "slider-" + v.id);

      var code = document.createElement("span");
      code.className = "var-code";
      code.textContent = v.code;

      title.appendChild(code);
      title.appendChild(document.createTextNode(v.name));

      var currentReadout = document.createElement("span");
      currentReadout.className = "var-current";
      currentReadout.id = "current-" + v.id;

      head.appendChild(title);
      head.appendChild(currentReadout);

      var desc = document.createElement("p");
      desc.className = "var-desc";
      desc.textContent = v.description;

      var sliderWrap = document.createElement("div");
      sliderWrap.className = "radio-slider";
      sliderWrap.dataset.var = v.id;

      var control = document.createElement("div");
      control.className = "slider-control";

      var count = v.options.length;
      var maxIdx = count - 1;

      var input = document.createElement("input");
      input.type = "range";
      input.className = "slider-input";
      input.id = "slider-" + v.id;
      input.min = "0";
      input.max = String(maxIdx);
      input.step = "1";
      input.dataset.var = v.id;
      input.setAttribute("aria-label", v.name);
      input.addEventListener("input", function () {
        var idx = Number(input.value);
        var opt = v.options[idx];
        if (!opt || state[v.id] === opt.id) return;
        state[v.id] = opt.id;
        render();
      });

      var ticks = document.createElement("div");
      ticks.className = "slider-ticks";
      ticks.setAttribute("aria-hidden", "true");

      var trackWrap = document.createElement("div");
      trackWrap.className = "slider-track-wrap";
      trackWrap.setAttribute("aria-hidden", "true");

      var rail = document.createElement("div");
      rail.className = "slider-rail";

      var fill = document.createElement("div");
      fill.className = "slider-fill";
      fill.id = "slider-fill-" + v.id;
      rail.appendChild(fill);
      trackWrap.appendChild(rail);

      var labels = document.createElement("div");
      labels.className = "slider-labels";
      labels.dataset.count = String(count);

      v.options.forEach(function (opt, idx) {
        var pct = maxIdx > 0 ? (idx / maxIdx) * 100 : 0;

        var tick = document.createElement("span");
        tick.className = "slider-tick";
        tick.dataset.var = v.id;
        tick.dataset.idx = String(idx);
        tick.style.left = pct + "%";
        ticks.appendChild(tick);

        var stop = document.createElement("span");
        stop.className = "slider-stop";
        stop.dataset.var = v.id;
        stop.dataset.idx = String(idx);
        stop.style.left = pct + "%";
        trackWrap.appendChild(stop);

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "slider-label-btn";
        btn.dataset.var = v.id;
        btn.dataset.opt = opt.id;
        btn.dataset.idx = String(idx);
        btn.textContent = opt.label;
        btn.addEventListener("click", function () {
          if (state[v.id] === opt.id) return;
          state[v.id] = opt.id;
          render();
        });
        labels.appendChild(btn);
      });

      var thumb = document.createElement("div");
      thumb.className = "slider-thumb";
      thumb.id = "slider-thumb-" + v.id;
      thumb.appendChild(createThumbSvg());
      trackWrap.appendChild(thumb);

      control.appendChild(input);
      control.appendChild(ticks);
      control.appendChild(trackWrap);

      sliderWrap.appendChild(control);
      sliderWrap.appendChild(labels);

      block.appendChild(head);
      block.appendChild(desc);
      block.appendChild(sliderWrap);
      varsEl.appendChild(block);
    });
  }

  function buildIndicatorsSkeleton() {
    if (!indsEl) return;
    indsEl.innerHTML = "";

    Data.INDICATORS.forEach(function (ind) {
      var item = document.createElement("div");
      item.className = "ind-item";
      item.id = "ind-item-" + ind.id;

      var top = document.createElement("div");
      top.className = "ind-top";

      var titleWrap = document.createElement("div");
      titleWrap.className = "ind-title-wrap";

      var nameEl = document.createElement("span");
      nameEl.className = "ind-name";
      nameEl.textContent = ind.code + ": " + ind.name;

      var pillarEl = document.createElement("span");
      pillarEl.className = "ind-pillar";
      pillarEl.textContent = ind.pillar;

      titleWrap.appendChild(nameEl);
      titleWrap.appendChild(pillarEl);

      var scoreWrap = document.createElement("div");
      scoreWrap.className = "ind-score-wrap";

      var deltaEl = document.createElement("span");
      deltaEl.className = "ind-delta";
      deltaEl.id = "delta-" + ind.id;

      var scoreEl = document.createElement("span");
      scoreEl.className = "ind-score";
      scoreEl.id = "score-" + ind.id;
      scoreEl.textContent = "50";

      scoreWrap.appendChild(deltaEl);
      scoreWrap.appendChild(scoreEl);

      top.appendChild(titleWrap);
      top.appendChild(scoreWrap);

      var track = document.createElement("div");
      track.className = "ind-track";

      var baseline = document.createElement("span");
      baseline.className = "ind-baseline-tick";
      baseline.title = "Baseline: 50";

      var fill = document.createElement("div");
      fill.className = "ind-fill";
      fill.id = "fill-" + ind.id;
      fill.style.backgroundColor = "var(--pillar-" + ind.id + ", " + ind.color + ")";

      track.appendChild(fill);
      track.appendChild(baseline);

      var trace = document.createElement("div");
      trace.className = "ind-trace";
      trace.id = "trace-" + ind.id;

      item.appendChild(top);
      item.appendChild(track);
      item.appendChild(trace);
      indsEl.appendChild(item);
    });
  }

  function buildMobileDock() {
    if (!dockGridEl) return;
    dockGridEl.innerHTML = "";

    Data.INDICATORS.forEach(function (ind) {
      var cell = document.createElement("a");
      cell.className = "dock-cell";
      cell.href = "#ind-item-" + ind.id;
      cell.id = "dock-cell-" + ind.id;
      cell.style.borderTopColor = "var(--pillar-" + ind.id + ", " + ind.color + ")";
      cell.setAttribute("aria-label", ind.code + " " + ind.name);

      var code = document.createElement("span");
      code.className = "dock-code";
      code.textContent = ind.code;

      var val = document.createElement("span");
      val.className = "dock-val";
      val.id = "dock-val-" + ind.id;
      val.textContent = "50";

      cell.appendChild(code);
      cell.appendChild(val);
      dockGridEl.appendChild(cell);
    });

    if (dockJumpLinkEl && dashboardPanelEl && controlsPanelEl && "IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            dockJumpLinkEl.href = "#controlsPanel";
            dockJumpLinkEl.textContent = "Controls";
          } else {
            dockJumpLinkEl.href = "#dashboardPanel";
            dockJumpLinkEl.textContent = "Dashboard";
          }
        });
      }, { threshold: 0.25 });
      observer.observe(dashboardPanelEl);
    }
  }

  function wrapLabel(text, maxChars) {
    var words = text.split(/\s+/);
    var lines = [];
    var current = "";
    words.forEach(function (word) {
      if (!current) {
        current = word;
      } else if ((current + " " + word).length <= maxChars) {
        current += " " + word;
      } else {
        lines.push(current);
        current = word;
      }
    });
    if (current) lines.push(current);
    return lines;
  }

  function renderRadar(scores) {
    if (!radarEl) return;
    var svgNS = "http://www.w3.org/2000/svg";
    radarEl.innerHTML = "";

    var width = 368;
    var height = 276;
    var cx = 184;
    var cy = 138;
    var maxR = 90;
    var lineHeight = 14;
    var count = Data.INDICATORS.length;

    radarEl.setAttribute("viewBox", "0 0 " + width + " " + height);
    radarEl.setAttribute("role", "img");
    radarEl.setAttribute("aria-label", "Radar chart of the six indicator scores (0 to 100, baseline 50): " +
      Data.INDICATORS.map(function (ind) {
        return ind.code + " " + ind.name + " " + scores[ind.id];
      }).join(", ") + ".");

    function pointAt(idx, value) {
      var angle = -Math.PI / 2 + (idx * 2 * Math.PI) / count;
      var r = (value / 100) * maxR;
      return {
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle)
      };
    }

    // Concentric hexagonal grid rings at 25, 50, 75, 100
    [25, 50, 75, 100].forEach(function (ringVal) {
      var pts = [];
      for (var i = 0; i < count; i++) {
        var pt = pointAt(i, ringVal);
        pts.push(pt.x.toFixed(1) + "," + pt.y.toFixed(1));
      }
      var poly = document.createElementNS(svgNS, "polygon");
      poly.setAttribute("points", pts.join(" "));
      poly.setAttribute("fill", "none");
      poly.setAttribute("stroke", ringVal === 50 ? "var(--radar-ring-base)" : "var(--radar-ring)");
      poly.setAttribute("stroke-width", ringVal === 50 ? "1.2" : "1");
      if (ringVal === 50) {
        poly.setAttribute("stroke-dasharray", "3 3");
      }
      radarEl.appendChild(poly);
    });

    // Axis spokes + word-wrapped labels (name lines + score) kept cleanly inside viewBox
    Data.INDICATORS.forEach(function (ind, i) {
      var outer = pointAt(i, 100);
      var line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", cx);
      line.setAttribute("y1", cy);
      line.setAttribute("x2", outer.x.toFixed(1));
      line.setAttribute("y2", outer.y.toFixed(1));
      line.setAttribute("stroke", "var(--radar-ring)");
      line.setAttribute("stroke-width", "1");
      radarEl.appendChild(line);

      var isSide = Math.abs(outer.x - cx) > 15;
      var nameLines = isSide ? wrapLabel(ind.shortName, 10) : [ind.shortName];
      var totalLines = nameLines.length + 1;

      var lx = outer.x;
      var ly = outer.y;
      var anchor = "middle";
      if (outer.x > cx + 15) {
        anchor = "start";
        lx = outer.x + 12;
        ly = outer.y - ((totalLines - 1) * lineHeight) / 2 + 4;
      } else if (outer.x < cx - 15) {
        anchor = "end";
        lx = outer.x - 12;
        ly = outer.y - ((totalLines - 1) * lineHeight) / 2 + 4;
      } else if (outer.y < cy) {
        ly = outer.y - 12 - (totalLines - 1) * lineHeight;
      } else {
        ly = outer.y + 20;
      }

      var text = document.createElementNS(svgNS, "text");
      text.setAttribute("x", lx.toFixed(1));
      text.setAttribute("y", ly.toFixed(1));
      text.setAttribute("font-family", "JetBrains Mono, ui-monospace, monospace");
      text.setAttribute("text-anchor", anchor);

      nameLines.forEach(function (lineText, lineIdx) {
        var nameSpan = document.createElementNS(svgNS, "tspan");
        nameSpan.setAttribute("x", lx.toFixed(1));
        if (lineIdx > 0) {
          nameSpan.setAttribute("dy", String(lineHeight));
        }
        nameSpan.setAttribute("font-size", "11");
        nameSpan.setAttribute("font-weight", "600");
        nameSpan.setAttribute("fill", "var(--radar-label)");
        nameSpan.textContent = lineText;
        text.appendChild(nameSpan);
      });

      var scoreSpan = document.createElementNS(svgNS, "tspan");
      scoreSpan.setAttribute("x", lx.toFixed(1));
      scoreSpan.setAttribute("dy", String(lineHeight));
      scoreSpan.setAttribute("font-size", "10.5");
      scoreSpan.setAttribute("font-weight", "600");
      scoreSpan.setAttribute("fill", "var(--radar-score)");
      scoreSpan.textContent = "(" + scores[ind.id] + ")";

      text.appendChild(scoreSpan);
      radarEl.appendChild(text);
    });

    // Active polygon (UP Maroon / Dark-adapted crimson)
    var dataPts = Data.INDICATORS.map(function (ind, i) {
      var p = pointAt(i, scores[ind.id]);
      return p.x.toFixed(1) + "," + p.y.toFixed(1);
    });

    var dataPoly = document.createElementNS(svgNS, "polygon");
    dataPoly.setAttribute("points", dataPts.join(" "));
    dataPoly.setAttribute("fill", "var(--radar-poly-fill)");
    dataPoly.setAttribute("stroke", "var(--radar-poly-stroke)");
    dataPoly.setAttribute("stroke-width", "2");
    radarEl.appendChild(dataPoly);

    // Sharp square vertex markers (0px geometry)
    Data.INDICATORS.forEach(function (ind, i) {
      var p = pointAt(i, scores[ind.id]);
      var rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", (p.x - 2.5).toFixed(1));
      rect.setAttribute("y", (p.y - 2.5).toFixed(1));
      rect.setAttribute("width", "5");
      rect.setAttribute("height", "5");
      rect.setAttribute("fill", "var(--radar-poly-stroke)");
      rect.setAttribute("stroke", "var(--bg)");
      rect.setAttribute("stroke-width", "1");
      radarEl.appendChild(rect);
    });
  }

  function render() {
    // Update discrete radio slider positions, ticks, stops, labels, and active readouts
    Data.VARIABLES.forEach(function (v) {
      var maxIdx = v.options.length - 1;
      var activeIdx = v.options.findIndex(function (opt) { return opt.id === state[v.id]; });
      if (activeIdx < 0) activeIdx = 0;
      var activeOpt = v.options[activeIdx];
      var pct = maxIdx > 0 ? (activeIdx / maxIdx) * 100 : 0;

      var inputEl = document.getElementById("slider-" + v.id);
      if (inputEl) {
        inputEl.value = String(activeIdx);
        inputEl.setAttribute("aria-valuetext", activeOpt.label);
      }

      var currentEl = document.getElementById("current-" + v.id);
      if (currentEl) currentEl.textContent = activeOpt.shortLabel || activeOpt.label;

      var fillEl = document.getElementById("slider-fill-" + v.id);
      if (fillEl) fillEl.style.width = pct + "%";

      var thumbEl = document.getElementById("slider-thumb-" + v.id);
      if (thumbEl) thumbEl.style.left = pct + "%";

      document.querySelectorAll('.slider-tick[data-var="' + v.id + '"]').forEach(function (el) {
        el.classList.toggle("is-active", Number(el.dataset.idx) === activeIdx);
      });

      document.querySelectorAll('.slider-stop[data-var="' + v.id + '"]').forEach(function (el) {
        var idx = Number(el.dataset.idx);
        el.classList.toggle("is-active", idx === activeIdx);
        el.classList.toggle("is-passed", idx < activeIdx);
      });

      document.querySelectorAll('.slider-label-btn[data-var="' + v.id + '"]').forEach(function (btn) {
        var isSelected = btn.dataset.opt === activeOpt.id;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
      });
    });

    // Highlight active preset button if exact match
    document.querySelectorAll(".preset-btn").forEach(function (btn) {
      var p = Data.PRESETS.find(function (item) { return item.id === btn.dataset.presetId; });
      var isActive = Boolean(p && statesEqual(state, p.state));
      btn.classList.toggle("active-preset", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    var result = Engine.evaluate(state);

    // Update indicator bars, deltas, and inline arithmetic trace
    Data.INDICATORS.forEach(function (ind) {
      var score = result.scores[ind.id];
      var raw = result.raw[ind.id];
      var scoreEl = document.getElementById("score-" + ind.id);
      var fillEl = document.getElementById("fill-" + ind.id);
      var deltaEl = document.getElementById("delta-" + ind.id);
      var traceEl = document.getElementById("trace-" + ind.id);

      if (scoreEl) scoreEl.textContent = String(score);
      if (fillEl) fillEl.style.width = score + "%";

      var dockValEl = document.getElementById("dock-val-" + ind.id);
      var dockCellEl = document.getElementById("dock-cell-" + ind.id);
      if (dockValEl) dockValEl.textContent = String(score);

      if (deltaEl && prevScores && prevScores[ind.id] !== score) {
        var diff = score - prevScores[ind.id];
        deltaEl.textContent = (diff > 0 ? "\u25b2 +" : "\u25bc \u2212") + Math.abs(diff);
        deltaEl.className = "ind-delta show " + (diff > 0 ? "up" : "down");
        if (dockCellEl) {
          dockCellEl.classList.remove("is-up", "is-down");
          dockCellEl.classList.add(diff > 0 ? "is-up" : "is-down");
        }
        if (deltaTimers[ind.id]) clearTimeout(deltaTimers[ind.id]);
        deltaTimers[ind.id] = setTimeout(function () {
          deltaEl.classList.remove("show");
          if (dockCellEl) {
            dockCellEl.classList.remove("is-up", "is-down");
          }
        }, 2400);
      }

      if (traceEl) {
        traceEl.innerHTML = "";
        var baseSpan = document.createElement("span");
        baseSpan.textContent = "50";
        traceEl.appendChild(baseSpan);

        result.traces[ind.id].forEach(function (t) {
          var part = document.createElement("span");
          if (t.isInteraction) {
            part.className = "trace-ix";
            part.textContent = formatSigned(t.delta) + " [" + t.label + "]";
          } else {
            part.className = t.delta > 0 ? "trace-pos" : "trace-neg";
            part.textContent = formatSigned(t.delta) + " (" + t.source + ")";
          }
          traceEl.appendChild(part);
        });

        var eqSpan = document.createElement("span");
        eqSpan.textContent = raw !== score
          ? "= " + raw + " (clamped to " + score + ")"
          : "= " + score;
        traceEl.appendChild(eqSpan);
      }
    });

    if (dockIxMetaEl) {
      var ixCount = result.triggeredInteractions.length;
      dockIxMetaEl.textContent = ixCount === 1
        ? "1 interaction active"
        : ixCount + " interactions active";
      dockIxMetaEl.classList.toggle("has-ix", ixCount > 0);
    }

    prevScores = cloneState(result.scores);
    renderRadar(result.scores);

    // Update Why Scores Changed
    if (whyEl) {
      whyEl.innerHTML = "";
      if (result.whyList.length === 0) {
        var liEmpty = document.createElement("li");
        liEmpty.textContent = "Main effects applied from baseline 50.";
        whyEl.appendChild(liEmpty);
      } else {
        result.whyList.forEach(function (item) {
          var li = document.createElement("li");
          if (item.isInteraction) {
            li.className = "ix-item";
            var tag = document.createElement("span");
            tag.className = "ix-tag";
            tag.textContent = item.code + " (" + item.deltaText + ")";
            var titleEl = document.createElement("strong");
            titleEl.textContent = item.title;
            var pEl = document.createElement("span");
            pEl.textContent = item.text;
            li.appendChild(tag);
            li.appendChild(titleEl);
            li.appendChild(pEl);
          } else if (item.isOption) {
            li.className = "opt-item";
            var optTitle = document.createElement("strong");
            optTitle.textContent = item.code + " " + item.title;
            li.appendChild(optTitle);
            if (item.effects.length === 0) {
              var refEl = document.createElement("span");
              refEl.className = "effect-note";
              refEl.textContent = item.text;
              li.appendChild(refEl);
            } else {
              var effList = document.createElement("ul");
              effList.className = "effect-list";
              item.effects.forEach(function (e) {
                var effLi = document.createElement("li");
                var deltaEl = document.createElement("span");
                deltaEl.className = "effect-delta " + (e.delta > 0 ? "trace-pos" : "trace-neg");
                deltaEl.textContent = e.shortName + " " + formatSigned(e.delta);
                effLi.appendChild(deltaEl);
                if (e.note) {
                  var noteEl = document.createElement("span");
                  noteEl.className = "effect-note";
                  noteEl.textContent = e.note;
                  effLi.appendChild(noteEl);
                }
                effList.appendChild(effLi);
              });
              li.appendChild(effList);
            }
          } else {
            li.textContent = item.text;
          }
          whyEl.appendChild(li);
        });
      }
    }

    // Update Who Gains / Who Loses
    if (whoEl) {
      whoEl.innerHTML = "";
      result.whoList.forEach(function (txt) {
        var li = document.createElement("li");
        li.textContent = txt;
        whoEl.appendChild(li);
      });
    }

    // Update Trade-Off & 4 Ethical Lenses
    if (tradeEl) tradeEl.textContent = result.tradeSummary;
    if (lensConseqEl) lensConseqEl.textContent = result.lenses.consequentialism;
    if (lensDeontEl) lensDeontEl.textContent = result.lenses.deontology;
    if (lensVirtueEl) lensVirtueEl.textContent = result.lenses.virtue;
    if (lensJusticeEl) lensJusticeEl.textContent = result.lenses.justice;
  }

  renderPresets();
  renderVariables();
  buildIndicatorsSkeleton();
  buildMobileDock();
  render();
})();
