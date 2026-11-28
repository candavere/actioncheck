# Changelog

## 0.3.0 (2026-11-28)

### Added
- AC010: warn when an input is used as a boolean in `if:` (`if: inputs.flag`, `if: "!inputs.flag"`, or next to `&&`/`||`). Run `46159871423` showed `if: inputs.flag` ran with the default `'false'` and with `with: flag: false`, while `if: "!inputs.flag"` and `if: inputs.flag == 'true'` did not run.

### Changed
- AC006: run `46159871423` (evidence/probe4/) confirmed `needs` and `vars` are REJECTED in a step's `name:`, `continue-on-error:` and an output's `value:` for both contexts. The error message now names the field.

### Findings
- `timeout-minutes` in a composite step: LOAD ERROR on run `46159871423` (`Unexpected value 'timeout-minutes'`, `Failed to load`).
- String truthiness (run `46159871423`): `if: inputs.flag` ran in both `truth-default` (default `'false'`) and `truth-with-false` (`with: flag: false`); `if: "!inputs.flag"` and `if: inputs.flag == 'true'` did not run in either.
- An unquoted `if: !inputs.flag` is a YAML tag in yaml 2.x: warning code `TAG_RESOLVE_FAILED`, value becomes `""`. actioncheck stays silent on that `if:`; only the AC003 unused-input warning fires (see `evidence/probe4/README.md`).

## 0.2.0 (2026-11-28)

### Added
- `--no-unused-inputs`: turn off the AC003 warning for inputs that are declared but never read.
- README section on which input reads AC003 counts, and what it does not check.
- `evidence/`: GitHub runner logs (runs 46002009819, 46146446155, 46147369823) behind the `needs`/`vars` rules.

### Changed
- AC006 no longer reports `needs` or `vars` in a step's bare `if:` (written without `${{ }}`), where GitHub's runner accepts them and compares their real values. They are still errors in `run:`, `env:`, `with:`, `working-directory:` and a `${{ }}`-wrapped `if:`, where the runner rejects them with `Unrecognized named-value`. The error message now says so.
- README: corrected the comparison with other linters. jactionlint 2.6.0 does catch undeclared inputs and missing step ids.

### Unchanged
- `secrets` is still an error anywhere in a composite action.

## 0.1.0 (2026-11-26)

- First release: AC000, AC002, AC003, AC004, AC006, AC007; text, SARIF and GitHub annotation output.
