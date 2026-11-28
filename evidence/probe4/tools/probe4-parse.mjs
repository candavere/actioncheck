// Usage: node probe4-parse.mjs <probe4.log from `gh run view <id> --log`> <run-id> <out-dir>
// Writes <out-dir>/results.json and <out-dir>/results.md. Exit 2 if the controls fail (STOP).
import { readFileSync, writeFileSync } from "node:fs";
const [logPath, runId, outDir] = process.argv.slice(2);
if (!logPath || !runId || !outDir) { console.error("usage: probe4-parse.mjs <log> <run-id> <out-dir>"); process.exit(1); }
const jobs = new Map();
for (const raw of readFileSync(logPath, "utf8").split(/\r?\n/)) {
  const [job, step, ...rest] = raw.split("\t");
  if (rest.length === 0) continue;
  const msg = rest.join("\t").replace(/^\S+Z /, "");
  if (!jobs.has(job)) jobs.set(job, []);
  jobs.get(job).push({ step, msg });
}
const lines = (job) => jobs.get(job) ?? [];
const ran = (job, label) => lines(job).some((l) => l.msg.trim() === `PROBE4 ${label} ran`);
const result = (job) => {
  const l = lines(job).find((x) => x.msg.startsWith(`RESULT4 ${job} `));
  const m = l && /outcome=(\w+) out=\[(.*)\]/.exec(l.msg);
  return m ? { outcome: m[1], out: m[2] } : { outcome: "missing", out: "" };
};
const errors = (job) => lines(job).map((l) => l.msg).filter((m) => /##\[error\]|Unrecognized named-value|Failed to load|Unexpected value/.test(m)).slice(0, 4);
const unrecognized = (job, ctx) => lines(job).some((l) => l.msg.includes(`Unrecognized named-value: '${ctx}'`));

const rows = [];
const stop = [];
const control = lines("control").find((l) => l.msg.startsWith("CONTROL4 "));
if (!control || control.msg.trim() !== "CONTROL4 needs=[success] vars=[probe-value]") stop.push(`control job: expected "CONTROL4 needs=[success] vars=[probe-value]", got ${JSON.stringify(control?.msg ?? null)}`);
const noop = result("noop");
if (noop.outcome !== "success" || !ran("noop", "noop")) stop.push(`noop control: outcome=${noop.outcome}, ran=${ran("noop", "noop")}`);
const coeControl = result("coe-github").outcome === "success" && ran("coe-github", "coe-github");

for (const [field, prefix] of [["name", "name"], ["continue-on-error", "coe"], ["outputs-value", "output"]]) {
  for (const ctx of ["needs", "vars"]) {
    const job = `${prefix}-${ctx}`;
    const r = result(job);
    let status;
    if (r.outcome === "missing") status = "UNCLEAR";
    else if (r.outcome === "failure") status = unrecognized(job, ctx) ? "REJECTED" : (field === "continue-on-error" ? "IGNORED" : "LOAD ERROR");
    else if (field === "outputs-value") status = r.out === (ctx === "needs" ? "success" : "probe-value") ? "WORKS" : (r.out === "" ? "IGNORED" : "UNCLEAR");
    else if (field === "name") {
      // The step's display name must show the evaluated value, else the field may have been ignored.
      const want = ctx === "needs" ? "n success" : "v probe-value";
      const shown = lines(job).some((l) => l.msg.includes(`display=${want}`) || l.step === want || l.msg.trim() === `##[group]${want}`);
      status = ran(job, job) ? (shown ? "WORKS" : "UNCLEAR") : "UNCLEAR";
      if (status === "UNCLEAR") r.out = `name "${want}" not seen in log`;
    }
    else status = ran(job, job) ? "WORKS" : "UNCLEAR";
    if (field === "continue-on-error" && !coeControl && status !== "REJECTED") status = "UNCLEAR";
    rows.push({ field, context: ctx, job, status, outcome: r.outcome, out: r.out, errors: errors(job) });
  }
}
const t = result("timeout");
const timeout = {
  job: "timeout", outcome: t.outcome, ran: ran("timeout", "timeout"),
  status: ran("timeout", "timeout") ? "IGNORED" : t.outcome === "missing" ? "UNCLEAR"
    : lines("timeout").some((l) => /timed out|exceeded|maximum execution time|cancel/i.test(l.msg)) ? "ACCEPTED (enforced)" : "LOAD ERROR",
  errors: errors("timeout"),
};
const truth = {};
for (const job of ["truth-default", "truth-with-false"]) {
  truth[job] = { outcome: result(job).outcome, bare: ran(job, `${job}-bare`), not: ran(job, `${job}-not`), eq: ran(job, `${job}-eq`) };
}
const out = { runId, date: new Date().toISOString().slice(0, 10), control: control?.msg ?? null, noop, coeControl, rows, timeout, truth, stop };
writeFileSync(`${outDir}/results.json`, JSON.stringify(out, null, 2) + "\n");
const md = [
  `# probe4 results (run ${runId}, ${out.date})`, "",
  "RUNNER-VERIFIED rows come from this run's log (probe4.log). Anything not in this table is UNVERIFIED.", "",
  `Control: \`${out.control}\` · noop: ${noop.outcome} · continue-on-error control (github context): ${coeControl ? "WORKS" : "FAILED"}`, "",
  "| Field | Context | Job | Status | Outcome | Output | Runner error (verbatim) |", "|---|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.field} | ${r.context} | ${r.job} | ${r.status} | ${r.outcome} | ${r.out} | ${r.errors.join("<br>").replace(/\|/g, "\\|")} |`), "",
  `timeout-minutes in a composite step: **${timeout.status}** (outcome ${timeout.outcome}, ran after sleep: ${timeout.ran}). Errors: ${timeout.errors.join(" / ") || "none"}`, "",
  "String truthiness, input `flag` default 'false' (truth-default) and `with: flag: false` (truth-with-false):", "",
  "| Job | `if: inputs.flag` ran | `if: \"!inputs.flag\"` ran | `if: inputs.flag == 'true'` ran |", "|---|---|---|---|",
  ...Object.entries(truth).map(([j, v]) => `| ${j} | ${v.bare ? "YES" : "NO"} | ${v.not ? "YES" : "NO"} | ${v.eq ? "YES" : "NO"} |`), "",
  stop.length ? `STOP: ${stop.join("; ")}` : "Controls passed.",
];
writeFileSync(`${outDir}/results.md`, md.join("\n") + "\n");
console.log(md.join("\n"));
process.exit(stop.length ? 2 : 0);
