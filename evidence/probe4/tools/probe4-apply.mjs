// Usage: node probe4-apply.mjs <results.json> <path to src/policy.ts>
// Sets needs/vars for name, continue-on-error and outputs-value from probe4. WORKS -> true (not reported);
// REJECTED, LOAD ERROR, IGNORED -> false (reported); UNCLEAR -> left as is. Prints a JSON decision.
import { readFileSync, writeFileSync } from "node:fs";
const [resPath, policyPath] = process.argv.slice(2);
const res = JSON.parse(readFileSync(resPath, "utf8"));
let src = readFileSync(policyPath, "utf8");
const changed = [];
for (const r of res.rows) {
  const key = `${r.context}:${r.field}`;
  const re = new RegExp(`^(\\s*)"${key}": (true|false), // .*$`, "m");
  const m = re.exec(src);
  if (!m) { console.error(`policy line not found: ${key}`); process.exit(1); }
  if (r.status === "UNCLEAR") continue;
  const value = r.status === "WORKS";
  if (String(value) !== m[2]) changed.push(key);
  src = src.replace(re, `${m[1]}"${key}": ${value}, // RUNNER-VERIFIED run ${res.runId} (evidence/probe4/): ${r.status}`);
}
writeFileSync(policyPath, src);
const ac010 = res.truth["truth-default"]?.bare === true;
console.log(JSON.stringify({
  policyChanged: changed,
  unclear: res.rows.filter((r) => r.status === "UNCLEAR").map((r) => `${r.context}:${r.field}`),
  ac010, version: ac010 ? "0.3.0" : "0.2.1",
}, null, 2));
