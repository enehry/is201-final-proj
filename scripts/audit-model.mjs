#!/usr/bin/env node
/* ==========================================================================
   Model audit: IS 201 AI Content Moderation Ethics Simulator
   Loads js/model-data.js and js/engine.js in a vm sandbox (no browser needed)
   and prints structural checks on the rule weights.

   Usage:  node scripts/audit-model.mjs
   ========================================================================== */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadModel() {
  const sandbox = { console };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  for (const file of ["js/model-data.js", "js/engine.js"]) {
    vm.runInContext(readFileSync(join(root, file), "utf8"), sandbox, { filename: file });
  }
  return { Data: sandbox.ModelData, Engine: sandbox.EthicsEngine };
}

const { Data, Engine } = loadModel();
const IND = Data.INDICATORS.map((i) => i.id);
const pad = (s, n) => String(s).padEnd(n);
const padL = (s, n) => String(s).padStart(n);
const eff = (o, id) => (o.effects && o.effects[id]) || 0;

// Every combination of options (cartesian product over variables)
function allStates() {
  let states = [{}];
  for (const v of Data.VARIABLES) {
    const next = [];
    for (const s of states) for (const o of v.options) next.push({ ...s, [v.id]: o.id });
    states = next;
  }
  return states;
}
const STATES = allStates();

console.log("=".repeat(72));
console.log("MODEL AUDIT  (" + STATES.length + " combinations, baseline " + Data.BASELINE + ")");
console.log("=".repeat(72));

/* (a) Weak dominance on main effects ------------------------------------ */
console.log("\n(a) Options that weakly dominate another option of the same variable");
console.log("    (>= on all 6 indicators, > on at least one; main effects only)");
let domCount = 0;
for (const v of Data.VARIABLES) {
  for (const a of v.options) {
    for (const b of v.options) {
      if (a === b) continue;
      const ge = IND.every((i) => eff(a, i) >= eff(b, i));
      const gt = IND.some((i) => eff(a, i) > eff(b, i));
      if (ge && gt) {
        domCount++;
        console.log("    - " + v.code + ' "' + a.label + '" dominates "' + b.label + '"');
      }
    }
  }
}
if (!domCount) console.log("    none");

// Contextual check: does A score >= B on every indicator in every combination
// of the other variables (i.e. including interactions and clamping)?
console.log("\n    Including interactions + clamping across all other-variable contexts:");
let ctxCount = 0;
for (const v of Data.VARIABLES) {
  for (const a of v.options) {
    for (const b of v.options) {
      if (a === b) continue;
      let ge = true;
      let gt = false;
      for (const s of STATES) {
        if (s[v.id] !== a.id) continue;
        const ra = Engine.evaluate(s).scores;
        const rb = Engine.evaluate({ ...s, [v.id]: b.id }).scores;
        for (const i of IND) {
          if (ra[i] < rb[i]) ge = false;
          if (ra[i] > rb[i]) gt = true;
        }
        if (!ge) break;
      }
      if (ge && gt) {
        ctxCount++;
        console.log("    - " + v.code + ' "' + a.label + '" dominates "' + b.label + '" in every context');
      }
    }
  }
}
if (!ctxCount) console.log("    none");

/* (b) Options with no cost --------------------------------------------- */
console.log("\n(b) Options with no negative main effect on any indicator");
let freeCount = 0;
for (const v of Data.VARIABLES) {
  for (const o of v.options) {
    if (IND.every((i) => eff(o, i) >= 0)) {
      freeCount++;
      const allZero = IND.every((i) => eff(o, i) === 0);
      console.log("    - " + v.code + ' "' + o.label + '"' + (allZero ? "  (all zeros: reference option)" : ""));
    }
  }
}
if (!freeCount) console.log("    none");

/* (c) Clamping ---------------------------------------------------------- */
console.log("\n(c) Clamping at 0 or 100");
let clampedCombos = 0;
let clampedCells = 0;
const perInd = Object.fromEntries(IND.map((i) => [i, { min: Infinity, max: -Infinity, sum: 0, rawMin: Infinity, rawMax: -Infinity }]));
let bestMin = -Infinity;
for (const s of STATES) {
  const r = Engine.evaluate(s);
  let clamped = false;
  let minScore = Infinity;
  for (const i of IND) {
    if (r.raw[i] !== r.scores[i]) { clamped = true; clampedCells++; }
    const p = perInd[i];
    p.min = Math.min(p.min, r.scores[i]);
    p.max = Math.max(p.max, r.scores[i]);
    p.rawMin = Math.min(p.rawMin, r.raw[i]);
    p.rawMax = Math.max(p.rawMax, r.raw[i]);
    p.sum += r.scores[i];
    minScore = Math.min(minScore, r.scores[i]);
  }
  if (clamped) clampedCombos++;
  bestMin = Math.max(bestMin, minScore);
}
console.log("    Combinations with any clamped indicator: " + clampedCombos + " of " + STATES.length +
  "  (" + clampedCells + " clamped indicator values)");
for (const p of Data.PRESETS) {
  const r = Engine.evaluate(p.state);
  const hits = IND.filter((i) => r.raw[i] !== r.scores[i]).map((i) => i + " raw " + r.raw[i] + " -> " + r.scores[i]);
  console.log("    " + pad(p.id, 8) + (hits.length ? "CLAMPS: " + hits.join(", ") : "no clamping"));
}

/* (d) Preset scores ----------------------------------------------------- */
console.log("\n(d) Indicator scores per preset");
console.log("    " + pad("preset", 10) + IND.map((i) => padL(i, 6)).join("") + "   name");
for (const p of Data.PRESETS) {
  const r = Engine.evaluate(p.state);
  console.log("    " + pad(p.id, 10) + IND.map((i) => padL(r.scores[i], 6)).join("") + "   " + p.name);
}
const d = Engine.evaluate(Data.DEFAULT_STATE);
console.log("    " + pad("default", 10) + IND.map((i) => padL(d.scores[i], 6)).join("") + "   DEFAULT_STATE");

/* (e) Presets: indicators >= 60 and < 50 ------------------------------- */
console.log("\n(e) Indicators scoring >= 60 (and < 50) per preset");
for (const p of Data.PRESETS) {
  const r = Engine.evaluate(p.state);
  const hi = IND.filter((i) => r.scores[i] >= 60);
  const lo = IND.filter((i) => r.scores[i] < 50);
  console.log("    " + pad(p.id, 8) + ">=60: " + hi.length + " [" + hi.join(", ") + "]   <50: " + lo.length + " [" + lo.join(", ") + "]");
}

/* Extra: per-indicator range (feeds model.html stats table) ------------ */
console.log("\n(f) Per-indicator range across all combinations (final scores; raw range in brackets)");
for (const i of IND) {
  const p = perInd[i];
  console.log("    " + pad(i, 6) + "min " + padL(p.min, 3) + "  max " + padL(p.max, 3) +
    "  mean " + padL((p.sum / STATES.length).toFixed(1), 5) + "   [raw " + p.rawMin + " .. " + p.rawMax + "]");
}
console.log("    Highest possible minimum across all six indicators: " + bestMin);
console.log("");
