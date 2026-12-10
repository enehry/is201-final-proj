#!/usr/bin/env node
/* ==========================================================================
   Reference hygiene check: IS 201 AI Content Moderation Ethics Simulator

   (a) references in references.html that are never cited in the model
       (js/model-data.js + js/engine.js) or on any page;
   (b) author/year citations in the model or pages with no matching entry
       in references.html.

   Usage:  node scripts/check-refs.mjs
   Exit code is 0 either way: this is a report for humans, not a gate.
   ========================================================================== */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(root, f), "utf8");

function htmlToText(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ");
}

/* ---- 1. Parse the reference list ------------------------------------- */
const refsHtml = read("references.html");
const refs = [];
for (const ul of refsHtml.match(/<ul class="ref-list">[\s\S]*?<\/ul>/g) || []) {
  for (const li of ul.match(/<li>[\s\S]*?<\/li>/g) || []) {
    const text = htmlToText(li).trim();
    const year = (text.match(/\((\d{4})[a-z]?[,)]/) || text.match(/\([^)]*\b((?:19|20)\d{2})\b[^)]*\)/) || [])[1] || "?";
    const surname = text.split(/[,(]/)[0].trim();
    refs.push({ text, year, surname, short: text.slice(0, 90) });
  }
}

/* Non-author references (laws, codes, frameworks, platform reports) are cited
   by name, not "Surname (Year)". Each alias: a test on the reference text and
   the regex(es) that count as a citation of it in sources. */
const ALIASES = [
  { ref: /Republic Act No\. 10173/, cite: /RA 10173|Republic Act No\. 10173|Data Privacy Act/, names: ["RA"] },
  { ref: /Republic Act No\. 10175/, cite: /RA 10175|Cybercrime Prevention Act/, names: ["RA"] },
  { ref: /Republic Act No\. 8293/, cite: /RA 8293|Intellectual Property Code/, names: ["RA"] },
  { ref: /Digital Services Act/, cite: /\bDSA\b|Digital Services Act/, names: ["DSA", "EU"] },
  { ref: /Artificial Intelligence Act/, cite: /AI Act/, names: ["Act", "EU"] },
  { ref: /AI RMF/, cite: /\bNIST\b/, names: ["NIST"] },
  { ref: /^Santa Clara/, cite: /Santa Clara/, names: ["Principles", "Clara", "Santa"] },
  { ref: /^UNESCO/, cite: /UNESCO/, names: ["UNESCO"] },
  { ref: /^Association for Computing Machinery \(ACM\)/, cite: /(?<![\/\w-])ACM(?!\s*[\/&]\s*IEEE)(?!\/)/, names: ["ACM", "Code"] },
  { ref: /Software Engineering Code/, cite: /ACM\/IEEE-CS|IEEE-CS\/ACM|Software Engineering Code/, names: ["IEEE-CS", "CS"] },
  { ref: /^Disini/, cite: /Disini/, names: ["Disini", "Justice"] },
  { ref: /^Facebook Newsroom\. \(2019/, cite: /\b(?:Meta|Facebook)\b[^.]{0,90}?\b2019\b/, names: ["Meta", "Facebook"] },
  { ref: /^Facebook Newsroom\. \(2020/, cite: /\b(?:Meta|Facebook)\b[^.]{0,90}?\b2020\b/, names: ["Meta", "Facebook"] },
  { ref: /^Meta\. \(2022/, cite: /\bMeta\b[^.]{0,90}?\b2022\b/, names: ["Meta"] }
];

function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

for (const r of refs) {
  const alias = ALIASES.find((a) => a.ref.test(r.text));
  if (alias) {
    r.cite = alias.cite;
    r.names = alias.names;
  } else {
    // Generic: "Surname ... (Year" or "Surname ..., Year" within a short span,
    // allowing "et al.", co-authors, "'s", and earlier years in a list.
    r.cite = new RegExp("\\b" + escapeRe(r.surname) + "\\b[^()\\d]{0,45}[(,]\\s*(?:\\d{4}[a-z]?,\\s*)*" + r.year + "\\b");
    r.names = [r.surname];
  }
}

/* ---- 2. Load sources ------------------------------------------------- */
const MODEL = ["js/model-data.js", "js/engine.js"];
const PAGES = ["index.html", "simulator.html", "model.html", "references.html", "js/model-page.js", "js/simulator-ui.js"];
const sources = {};
for (const f of [...MODEL, ...PAGES]) {
  let t = read(f);
  if (f === "references.html") t = t.replace(/<ul class="ref-list">[\s\S]*?<\/ul>/g, " ");
  sources[f] = f.endsWith(".html") ? htmlToText(t) : t.replace(/\s+/g, " ");
}

/* ---- (a) Unused references ------------------------------------------- */
console.log("=".repeat(72));
console.log("REFERENCE CHECK  (" + refs.length + " entries in references.html)");
console.log("=".repeat(72));

const notAnywhere = [];
const notInModel = [];
for (const r of refs) {
  r.where = Object.keys(sources).filter((f) => r.cite.test(sources[f]));
  if (!r.where.length) notAnywhere.push(r);
  else if (!r.where.some((f) => MODEL.includes(f))) notInModel.push(r);
}

console.log("\n(a) References never cited in the model or on any page:");
if (!notAnywhere.length) console.log("    none");
for (const r of notAnywhere) console.log("    - " + r.short + "...");

console.log("\n    References cited on pages but never in the model (model-data.js / engine.js):");
if (!notInModel.length) console.log("    none");
for (const r of notInModel) console.log("    - " + r.short + "...\n        cited in: " + r.where.join(", "));

/* ---- (b) Citations without a reference entry ------------------------- */
const NAME = "[A-Z][A-Za-z\\u00C0-\\u017F'’-]+";
const CITE_RE = new RegExp(
  "(" + NAME + ")" +
  "(?: et al\\.(?:'s)?|(?:,? " + NAME + ")*,? (?:&|and) " + NAME + "(?:'s)?|'s)?" +
  ",? \\(?((?:19|20)\\d{2})[a-z]?\\b", "g");
// Words that precede a year without being an author citation.
const STOP = new Set(["Topic", "Sec", "Art", "Ch", "Table", "Reg", "AY", "Dec", "December", "June", "July",
  "October", "November", "February", "March", "April", "January", "May", "August", "September",
  "Effective", "Since", "In", "The", "Version", "No", "Adopted", "Semester", "Article", "IS",
  "Philippines", "Union", "Act", "Code", "Republic", "Gazette", "Newsroom", "Moderation"]);

const known = new Set();
for (const r of refs) for (const n of r.names) known.add(n + "|" + r.year);
const knownNames = new Set(refs.flatMap((r) => r.names));

const orphans = new Map();
for (const [f, text] of Object.entries(sources)) {
  for (const m of text.matchAll(CITE_RE)) {
    const name = m[1];
    const year = m[2];
    if (STOP.has(name)) continue;
    if (known.has(name + "|" + year)) continue;
    const key = name + " (" + year + ")";
    const ctx = text.slice(Math.max(0, m.index - 25), m.index + m[0].length + 10).trim();
    if (!orphans.has(key)) orphans.set(key, { files: new Set(), ctx, nameKnown: knownNames.has(name) });
    orphans.get(key).files.add(f);
  }
}

console.log("\n(b) Author/year citations with no matching reference entry:");
if (!orphans.size) console.log("    none");
for (const [key, o] of orphans) {
  console.log("    - " + key + (o.nameKnown ? "  [name is in the list, year differs]" : "") +
    "\n        in: " + [...o.files].join(", ") + "\n        context: \"..." + o.ctx + "...\"");
}
console.log("");
