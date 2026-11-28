// Where GitHub's runner accepts the `needs` and `vars` contexts inside a composite action.
// true  = accepted (actioncheck does not report it there)
// false = rejected, or not probed yet (actioncheck reports it)
// A field not listed here is reported.
// One entry per line, "<context>:<field>": <bool>, // <evidence>. scripts/probe4-apply.mjs edits these lines.
export const NEEDS_VARS_ALLOWED: Record<string, boolean> = {
  "needs:if-bare": true, // RUNNER-VERIFIED run 46147369823 (evidence/probe3/)
  "vars:if-bare": true, // RUNNER-VERIFIED run 46147369823 (evidence/probe3/)
  "needs:if-wrapped": false, // RUNNER-VERIFIED run 46147369823 (evidence/probe3/)
  "vars:if-wrapped": false, // RUNNER-VERIFIED run 46147369823 (evidence/probe3/)
  "needs:run": false, // RUNNER-VERIFIED run 46002009819 (evidence/probe.log)
  "vars:run": false, // RUNNER-VERIFIED run 46002009819 (evidence/probe.log)
  "needs:env": false, // RUNNER-VERIFIED run 46146446155 (evidence/probe2/)
  "vars:env": false, // RUNNER-VERIFIED run 46146446155 (evidence/probe2/)
  "needs:with": false, // RUNNER-VERIFIED run 46146446155 (evidence/probe2/)
  "vars:with": false, // RUNNER-VERIFIED run 46146446155 (evidence/probe2/)
  "needs:working-directory": false, // RUNNER-VERIFIED run 46146446155 (evidence/probe2/)
  "vars:working-directory": false, // RUNNER-VERIFIED run 46146446155 (evidence/probe2/)
  "needs:name": false, // RUNNER-VERIFIED run 46159871423 (evidence/probe4/): REJECTED
  "vars:name": false, // RUNNER-VERIFIED run 46159871423 (evidence/probe4/): REJECTED
  "needs:continue-on-error": false, // RUNNER-VERIFIED run 46159871423 (evidence/probe4/): REJECTED
  "vars:continue-on-error": false, // RUNNER-VERIFIED run 46159871423 (evidence/probe4/): REJECTED
  "needs:outputs-value": false, // RUNNER-VERIFIED run 46159871423 (evidence/probe4/): REJECTED
  "vars:outputs-value": false, // RUNNER-VERIFIED run 46159871423 (evidence/probe4/): REJECTED
};

const LABELS: Record<string, string> = {
  "if-bare": "a step's if: written without ${{ }}",
  "if-wrapped": "a step's if: written with ${{ }}",
  "outputs-value": "an output's value:",
};
export function fieldLabel(field: string): string {
  return LABELS[field] ?? `a step's ${field}:`;
}
export function isAllowed(context: string, field: string): boolean {
  return NEEDS_VARS_ALLOWED[`${context}:${field}`] === true;
}
export function allowedFields(context: string): string[] {
  return Object.entries(NEEDS_VARS_ALLOWED)
    .filter(([k, v]) => v && k.startsWith(`${context}:`))
    .map(([k]) => fieldLabel(k.slice(context.length + 1)));
}
