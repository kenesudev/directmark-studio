#!/usr/bin/env node
/**
 * Permanent Pre-Deploy QA Gate for Directmark Studio.
 *
 * Usage:
 *   npm run qa:gate             # Fails on forbidden leaks; warns on TODO_ / 000000000
 *   npm run qa:gate -- --strict # Also fails on TODO_ / 000000000 before real outreach
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const STRICT = process.argv.includes("--strict");

const SCAN_DIRS = ["app", "components", "src/data"];
const SCAN_FILES = ["lib/mockData.ts", "lib/types.ts", "lib/utils.ts"];
const CONFIG_FILES = ["src/config/studio.ts"];

const FORBIDDEN_PATTERNS = [
  { name: "InstaPay", regex: /InstaPay/i },
  { name: "GCash", regex: /GCash/i },
  { name: "Maya", regex: /\bMaya\b/i },
  { name: "localStorage", regex: /localStorage/i },
  { name: "Tripwire", regex: /Tripwire/i },
  { name: "Trojan Horse", regex: /Trojan Horse/i },
  { name: "6 Exploits", regex: /6 Exploits/i },
  { name: "Kenesu", regex: /Kenesu/i },
  { name: "Vercel global edge", regex: /Vercel global edge/i },
  { name: ".vercel.app", regex: /\.vercel\.app/i },
];

const PLACEHOLDER_PATTERNS = [
  { name: "TODO_", regex: /TODO_/ },
  { name: "000000000", regex: /000000000/ },
  { name: "Personal email (kenesudigitals)", regex: /kenesudigitals/i },
  { name: "Personal name (Kenneth)", regex: /\bKenneth\b/i },
];

const PUBLIC_EXTRA_FORBIDDEN = [
  { name: "directmarkstudio.com", regex: /directmarkstudio\.com/i },
];

function walkFiles(dirPath) {
  const full = path.join(ROOT, dirPath);
  if (!fs.existsSync(full)) return [];
  const results = [];
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(rel));
    } else if (/\.(ts|tsx|js|jsx|mjs|json|css|md)$/i.test(entry.name)) {
      results.push(rel);
    }
  }
  return results;
}

const publicTargets = [
  ...SCAN_DIRS.flatMap(walkFiles),
  ...SCAN_FILES.filter((f) => fs.existsSync(path.join(ROOT, f))),
];

const forbiddenHits = [];
for (const rel of publicTargets) {
  const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const lines = content.split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const pat of [...FORBIDDEN_PATTERNS, ...PUBLIC_EXTRA_FORBIDDEN]) {
      if (pat.regex.test(line)) {
        forbiddenHits.push(`${rel}:${idx + 1} [${pat.name}] ${line.trim()}`);
      }
    }
  });
}

// Note: Intentionally empty `viberNumber: ""` is valid in Phase 1 (Email + Messenger only).
const placeholderHits = [];
for (const rel of [...publicTargets, ...CONFIG_FILES.filter((f) => fs.existsSync(path.join(ROOT, f)))]) {
  const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const lines = content.split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const pat of PLACEHOLDER_PATTERNS) {
      if (pat.regex.test(line)) {
        placeholderHits.push(`${rel}:${idx + 1} [${pat.name}] ${line.trim()}`);
      }
    }
  });
}

console.log("=== DIRECTMARK PRE-DEPLOY QA GATE ===");
console.log(`Scanned ${publicTargets.length} public source files.`);

if (forbiddenHits.length > 0) {
  console.error(`\nFAIL: ${forbiddenHits.length} forbidden leak(s) found:`);
  for (const hit of forbiddenHits) console.error(`  - ${hit}`);
  process.exit(1);
}
console.log("PASS: 0 forbidden public-vs-private leaks.");

if (placeholderHits.length > 0) {
  const header = STRICT ? "FAIL (--strict):" : "WARN (pre-credential build):";
  console.warn(`\n${header} ${placeholderHits.length} placeholder credential(s) found:`);
  for (const hit of placeholderHits) console.warn(`  - ${hit}`);
  if (STRICT) {
    console.error("\nSwap real credentials in src/config/studio.ts before outreach.");
    process.exit(1);
  }
} else {
  console.log("PASS: 0 placeholder TODO_/000000000 credentials.");
}

console.log("\nQA GATE PASSED.");
