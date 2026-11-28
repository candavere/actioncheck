# probe4 runner evidence

- **Run ID:** `46159871423`
- **Date:** 2026-11-28
- **Workflow repo:** `candavere/actioncheck-probe4` (private, deleted after this release).
- **Files here:** `probe4.log` (full, unedited), `results.json`, `results.md`, `jobs.json`, `probe-repo/` (the probe repository, without `.git`), `tools/` (`probe4-parse.mjs`, `probe4-apply.mjs`).

## CONTROL4 lines (verbatim from probe4.log, `grep CONTROL4`)

```
control	Run echo "CONTROL4 needs=[$N] vars=[$V]"	﻿2026-11-28T15:26:33.3881654Z ##[group]Run echo "CONTROL4 needs=[$N] vars=[$V]"
control	Run echo "CONTROL4 needs=[$N] vars=[$V]"	2026-11-28T15:26:33.3882529Z ^[[36;1mecho "CONTROL4 needs=[$N] vars=[$V]"^[[0m
control	Run echo "CONTROL4 needs=[$N] vars=[$V]"	2026-11-28T15:26:33.4177831Z shell: /usr/bin/bash -e {0}
control	Run echo "CONTROL4 needs=[$N] vars=[$V]"	2026-11-28T15:26:33.4178770Z env:
control	Run echo "CONTROL4 needs=[$N] vars=[$V]"	2026-11-28T15:26:33.4179267Z   N: success
control	Run echo "CONTROL4 needs=[$N] vars=[$V]"	2026-11-28T15:26:33.4179825Z   V: probe-value
control	Run echo "CONTROL4 needs=[$N] vars=[$V]"	2026-11-28T15:26:33.4180304Z ##[endgroup]
control	Run echo "CONTROL4 needs=[$N] vars=[$V]"	2026-11-28T15:26:33.4390876Z CONTROL4 needs=[success] vars=[probe-value]
```

## RESULT4 lines (verbatim from probe4.log, `grep RESULT4`)

```
coe-needs	Run echo "RESULT4 coe-needs outcome=$OUTCOME out=[$OUT]"	﻿2026-11-28T15:26:34.5592870Z ##[group]Run echo "RESULT4 coe-needs outcome=$OUTCOME out=[$OUT]"
coe-needs	Run echo "RESULT4 coe-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5594017Z ^[[36;1mecho "RESULT4 coe-needs outcome=$OUTCOME out=[$OUT]"^[[0m
coe-needs	Run echo "RESULT4 coe-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5631142Z shell: /usr/bin/bash -e {0}
coe-needs	Run echo "RESULT4 coe-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5632066Z env:
coe-needs	Run echo "RESULT4 coe-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5632773Z   OUTCOME: failure
coe-needs	Run echo "RESULT4 coe-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5633558Z   OUT: 
coe-needs	Run echo "RESULT4 coe-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5634233Z ##[endgroup]
coe-needs	Run echo "RESULT4 coe-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5755940Z RESULT4 coe-needs outcome=failure out=[]
coe-github	Run echo "RESULT4 coe-github outcome=$OUTCOME out=[$OUT]"	﻿2026-11-28T15:26:34.5934503Z ##[group]Run echo "RESULT4 coe-github outcome=$OUTCOME out=[$OUT]"
coe-github	Run echo "RESULT4 coe-github outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5935573Z ^[[36;1mecho "RESULT4 coe-github outcome=$OUTCOME out=[$OUT]"^[[0m
coe-github	Run echo "RESULT4 coe-github outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5955619Z shell: /usr/bin/bash -e {0}
coe-github	Run echo "RESULT4 coe-github outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5956289Z env:
coe-github	Run echo "RESULT4 coe-github outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5956899Z   OUTCOME: success
coe-github	Run echo "RESULT4 coe-github outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5957478Z   OUT: 
coe-github	Run echo "RESULT4 coe-github outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.5958022Z ##[endgroup]
coe-github	Run echo "RESULT4 coe-github outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.6004460Z RESULT4 coe-github outcome=success out=[]
name-needs	Run echo "RESULT4 name-needs outcome=$OUTCOME out=[$OUT]"	﻿2026-11-28T15:26:39.5528239Z ##[group]Run echo "RESULT4 name-needs outcome=$OUTCOME out=[$OUT]"
name-needs	Run echo "RESULT4 name-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:39.5528781Z ^[[36;1mecho "RESULT4 name-needs outcome=$OUTCOME out=[$OUT]"^[[0m
name-needs	Run echo "RESULT4 name-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:39.5601527Z shell: /usr/bin/bash -e {0}
name-needs	Run echo "RESULT4 name-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:39.5601782Z env:
name-needs	Run echo "RESULT4 name-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:39.5602066Z   OUTCOME: failure
name-needs	Run echo "RESULT4 name-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:39.5602218Z   OUT: 
name-needs	Run echo "RESULT4 name-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:39.5602589Z ##[endgroup]
name-needs	Run echo "RESULT4 name-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:39.5703084Z RESULT4 name-needs outcome=failure out=[]
truth-default	Run echo "RESULT4 truth-default outcome=$OUTCOME out=[$OUT]"	﻿2026-11-28T15:26:33.9946063Z ##[group]Run echo "RESULT4 truth-default outcome=$OUTCOME out=[$OUT]"
truth-default	Run echo "RESULT4 truth-default outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0023391Z ^[[36;1mecho "RESULT4 truth-default outcome=$OUTCOME out=[$OUT]"^[[0m
truth-default	Run echo "RESULT4 truth-default outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0062541Z shell: /usr/bin/bash -e {0}
truth-default	Run echo "RESULT4 truth-default outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0063623Z env:
truth-default	Run echo "RESULT4 truth-default outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0064463Z   OUTCOME: success
truth-default	Run echo "RESULT4 truth-default outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0065401Z   OUT: 
truth-default	Run echo "RESULT4 truth-default outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0066239Z ##[endgroup]
truth-default	Run echo "RESULT4 truth-default outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0134068Z RESULT4 truth-default outcome=success out=[]
name-vars	Run echo "RESULT4 name-vars outcome=$OUTCOME out=[$OUT]"	﻿2026-11-28T15:26:34.7173921Z ##[group]Run echo "RESULT4 name-vars outcome=$OUTCOME out=[$OUT]"
name-vars	Run echo "RESULT4 name-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.7175047Z ^[[36;1mecho "RESULT4 name-vars outcome=$OUTCOME out=[$OUT]"^[[0m
name-vars	Run echo "RESULT4 name-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.7208208Z shell: /usr/bin/bash -e {0}
name-vars	Run echo "RESULT4 name-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.7208853Z env:
name-vars	Run echo "RESULT4 name-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.7209337Z   OUTCOME: failure
name-vars	Run echo "RESULT4 name-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.7209844Z   OUT: 
name-vars	Run echo "RESULT4 name-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.7210318Z ##[endgroup]
name-vars	Run echo "RESULT4 name-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.7286619Z RESULT4 name-vars outcome=failure out=[]
timeout	Run echo "RESULT4 timeout outcome=$OUTCOME out=[$OUT]"	﻿2026-11-28T15:26:34.0680350Z ##[group]Run echo "RESULT4 timeout outcome=$OUTCOME out=[$OUT]"
timeout	Run echo "RESULT4 timeout outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0681903Z ^[[36;1mecho "RESULT4 timeout outcome=$OUTCOME out=[$OUT]"^[[0m
timeout	Run echo "RESULT4 timeout outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0716623Z shell: /usr/bin/bash -e {0}
timeout	Run echo "RESULT4 timeout outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0717537Z env:
timeout	Run echo "RESULT4 timeout outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0718253Z   OUTCOME: failure
timeout	Run echo "RESULT4 timeout outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0719004Z   OUT: 
timeout	Run echo "RESULT4 timeout outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0719700Z ##[endgroup]
timeout	Run echo "RESULT4 timeout outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.0800565Z RESULT4 timeout outcome=failure out=[]
coe-vars	Run echo "RESULT4 coe-vars outcome=$OUTCOME out=[$OUT]"	﻿2026-11-28T15:26:34.2296815Z ##[group]Run echo "RESULT4 coe-vars outcome=$OUTCOME out=[$OUT]"
coe-vars	Run echo "RESULT4 coe-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.2298050Z ^[[36;1mecho "RESULT4 coe-vars outcome=$OUTCOME out=[$OUT]"^[[0m
coe-vars	Run echo "RESULT4 coe-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.2331972Z shell: /usr/bin/bash -e {0}
coe-vars	Run echo "RESULT4 coe-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.2332707Z env:
coe-vars	Run echo "RESULT4 coe-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.2333247Z   OUTCOME: failure
coe-vars	Run echo "RESULT4 coe-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.2333805Z   OUT: 
coe-vars	Run echo "RESULT4 coe-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.2334424Z ##[endgroup]
coe-vars	Run echo "RESULT4 coe-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.2415907Z RESULT4 coe-vars outcome=failure out=[]
noop	Run echo "RESULT4 noop outcome=$OUTCOME out=[$OUT]"	﻿2026-11-28T15:26:33.6928131Z ##[group]Run echo "RESULT4 noop outcome=$OUTCOME out=[$OUT]"
noop	Run echo "RESULT4 noop outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.6929906Z ^[[36;1mecho "RESULT4 noop outcome=$OUTCOME out=[$OUT]"^[[0m
noop	Run echo "RESULT4 noop outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.6954477Z shell: /usr/bin/bash -e {0}
noop	Run echo "RESULT4 noop outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.6955719Z env:
noop	Run echo "RESULT4 noop outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.6956680Z   OUTCOME: success
noop	Run echo "RESULT4 noop outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.6957836Z   OUT: 
noop	Run echo "RESULT4 noop outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.6958771Z ##[endgroup]
noop	Run echo "RESULT4 noop outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7011150Z RESULT4 noop outcome=success out=[]
output-needs	Run echo "RESULT4 output-needs outcome=$OUTCOME out=[$OUT]"	﻿2026-11-28T15:26:33.7596676Z ##[group]Run echo "RESULT4 output-needs outcome=$OUTCOME out=[$OUT]"
output-needs	Run echo "RESULT4 output-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7597538Z ^[[36;1mecho "RESULT4 output-needs outcome=$OUTCOME out=[$OUT]"^[[0m
output-needs	Run echo "RESULT4 output-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7631702Z shell: /usr/bin/bash -e {0}
output-needs	Run echo "RESULT4 output-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7632186Z env:
output-needs	Run echo "RESULT4 output-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7632544Z   OUTCOME: failure
output-needs	Run echo "RESULT4 output-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7632928Z   OUT: 
output-needs	Run echo "RESULT4 output-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7633283Z ##[endgroup]
output-needs	Run echo "RESULT4 output-needs outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7705828Z RESULT4 output-needs outcome=failure out=[]
output-vars	Run echo "RESULT4 output-vars outcome=$OUTCOME out=[$OUT]"	﻿2026-11-28T15:26:34.1533842Z ##[group]Run echo "RESULT4 output-vars outcome=$OUTCOME out=[$OUT]"
output-vars	Run echo "RESULT4 output-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.1535435Z ^[[36;1mecho "RESULT4 output-vars outcome=$OUTCOME out=[$OUT]"^[[0m
output-vars	Run echo "RESULT4 output-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.1572894Z shell: /usr/bin/bash -e {0}
output-vars	Run echo "RESULT4 output-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.1573613Z env:
output-vars	Run echo "RESULT4 output-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.1574090Z   OUTCOME: failure
output-vars	Run echo "RESULT4 output-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.1574629Z   OUT: 
output-vars	Run echo "RESULT4 output-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.1575269Z ##[endgroup]
output-vars	Run echo "RESULT4 output-vars outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:34.1663214Z RESULT4 output-vars outcome=failure out=[]
truth-with-false	Run echo "RESULT4 truth-with-false outcome=$OUTCOME out=[$OUT]"	﻿2026-11-28T15:26:33.7279780Z ##[group]Run echo "RESULT4 truth-with-false outcome=$OUTCOME out=[$OUT]"
truth-with-false	Run echo "RESULT4 truth-with-false outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7280618Z ^[[36;1mecho "RESULT4 truth-with-false outcome=$OUTCOME out=[$OUT]"^[[0m
truth-with-false	Run echo "RESULT4 truth-with-false outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7308312Z shell: /usr/bin/bash -e {0}
truth-with-false	Run echo "RESULT4 truth-with-false outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7308810Z env:
truth-with-false	Run echo "RESULT4 truth-with-false outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7309177Z   OUTCOME: success
truth-with-false	Run echo "RESULT4 truth-with-false outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7309571Z   OUT: 
truth-with-false	Run echo "RESULT4 truth-with-false outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7309924Z ##[endgroup]
truth-with-false	Run echo "RESULT4 truth-with-false outcome=$OUTCOME out=[$OUT]"	2026-11-28T15:26:33.7431894Z RESULT4 truth-with-false outcome=success out=[]
```

## Results tables (verbatim from results.md)

| Field | Context | Job | Status | Outcome | Output | Runner error (verbatim) |
|---|---|---|---|---|---|---|
| name | needs | name-needs | REJECTED | failure |  | ﻿2026-11-28T15:26:39.5433466Z ##[error]/home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/name-needs/action.yml (Line: 6, Col: 13): Unrecognized named-value: 'needs'. Located at position 1 within expression: needs.x.result<br>##[error]GitHub.DistributedTask.ObjectTemplating.TemplateValidationException: The template is not valid. /home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/name-needs/action.yml (Line: 6, Col: 13): Unrecognized named-value: 'needs'. Located at position 1 within expression: needs.x.result<br>##[error]Failed to load /home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/name-needs/action.yml |
| name | vars | name-vars | REJECTED | failure |  | ﻿2026-11-28T15:26:34.7045451Z ##[error]/home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/name-vars/action.yml (Line: 6, Col: 13): Unrecognized named-value: 'vars'. Located at position 1 within expression: vars.X<br>##[error]GitHub.DistributedTask.ObjectTemplating.TemplateValidationException: The template is not valid. /home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/name-vars/action.yml (Line: 6, Col: 13): Unrecognized named-value: 'vars'. Located at position 1 within expression: vars.X<br>##[error]Failed to load /home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/name-vars/action.yml |
| continue-on-error | needs | coe-needs | REJECTED | failure |  | ﻿2026-11-28T15:26:34.5436118Z ##[error]/home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/coe-needs/action.yml (Line: 6, Col: 26): Unrecognized named-value: 'needs'. Located at position 1 within expression: needs.x.result == 'success'<br>##[error]/home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/coe-needs/action.yml (Line: 6, Col: 26): Unexpected value '${{ needs.x.result == 'success' }}'<br>##[error]System.ArgumentException: Unexpected type 'StringToken' encountered while reading 'step continue-on-error'. The type 'BooleanToken' was expected.<br>##[error]Failed to load /home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/coe-needs/action.yml |
| continue-on-error | vars | coe-vars | REJECTED | failure |  | ﻿2026-11-28T15:26:34.2124023Z ##[error]/home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/coe-vars/action.yml (Line: 6, Col: 26): Unrecognized named-value: 'vars'. Located at position 1 within expression: vars.X == 'probe-value'<br>##[error]/home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/coe-vars/action.yml (Line: 6, Col: 26): Unexpected value '${{ vars.X == 'probe-value' }}'<br>##[error]System.ArgumentException: Unexpected type 'StringToken' encountered while reading 'step continue-on-error'. The type 'BooleanToken' was expected.<br>##[error]Failed to load /home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/coe-vars/action.yml |
| outputs-value | needs | output-needs | REJECTED | failure |  | ﻿2026-11-28T15:26:33.7486441Z ##[error]/home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/output-needs/action.yml (Line: 6, Col: 12): Unrecognized named-value: 'needs'. Located at position 1 within expression: needs.x.result<br>##[error]GitHub.DistributedTask.ObjectTemplating.TemplateValidationException: The template is not valid. /home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/output-needs/action.yml (Line: 6, Col: 12): Unrecognized named-value: 'needs'. Located at position 1 within expression: needs.x.result<br>##[error]Failed to load /home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/output-needs/action.yml |
| outputs-value | vars | output-vars | REJECTED | failure |  | ﻿2026-11-28T15:26:34.1347242Z ##[error]/home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/output-vars/action.yml (Line: 6, Col: 12): Unrecognized named-value: 'vars'. Located at position 1 within expression: vars.X<br>##[error]GitHub.DistributedTask.ObjectTemplating.TemplateValidationException: The template is not valid. /home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/output-vars/action.yml (Line: 6, Col: 12): Unrecognized named-value: 'vars'. Located at position 1 within expression: vars.X<br>##[error]Failed to load /home/runner/work/actioncheck-probe4/actioncheck-probe4/./.github/actions/output-vars/action.yml |
| Job | `if: inputs.flag` ran | `if: "!inputs.flag"` ran | `if: inputs.flag == 'true'` ran |
|---|---|---|---|
| truth-default | YES | NO | NO |
| truth-with-false | YES | NO | NO |

## Verification status

All field rows and the timeout and string-truthiness rows in the tables above come from run 46159871423 and are marked RUNNER-VERIFIED. Everything else is UNVERIFIED.

## Findings

### (a) Unquoted `if: !inputs.flag` is a YAML tag in yaml 2.x

Checked with the repo's own `yaml` dependency (version 2.9.1). Source: `steps:\n  - if: !inputs.flag\n`. Output:

```
name= YAMLWarning code= TAG_RESOLVE_FAILED message:
Unresolved tag: !inputs.flag at line 2, column 9:

  - if: !inputs.flag
        ^^^^^^^^^^^^

if value: ""
```

actioncheck then stays silent on that `if:`; only the AC003 unused-input warning fires. Checked with `node dist/src/cli.js` on a composite action containing that unquoted `if:` and one unused input. Output:

```
../../../../tmp/ac020-tag/action.yml:4:3: warning: input "flag" is declared but never used in this action [AC003]
actioncheck: 1 composite action(s) checked, 0 error(s), 1 warning(s)
```

### (b) Possible future rules (not implemented)

- Report YAML tag warnings in `if:`.
- This run shows `timeout-minutes` in a composite step as LOAD ERROR (`Unexpected value 'timeout-minutes'`), so: report keys that composite steps don't support.

