# QA report — SNN
Commit SHA:
## Test strategy
|Test level|priority|Risk|
|integration|high|not the owner|
|API|moderate|break the time policy|
|integration|high|overlap with confirmed reservation|
|integration|high|confiremed extention saved on the audit and rejected does not|
|integration|high|the extention with saving in the audit is a transaction|
|API|moderate|multiple extention is allowed but repeated extention is rejected|
## Test design
| ID | AC | Level | Preconditions / input | Expected result |
|1|AC01|integration|user who is not the owner try to extend a reservation|403|
|2|AC01|integration|user who is the owner try to extend a reservation|201|
|3|AC02|API|user try to extend a reservation before the end of the stored one|201|
|4|AC02|API|user try to extend a reservation after the end of the stored one|409|
|5|AC02|API|user try to extend a reservation at the end of the stored one|409|
|6|AC03|API|the new end before the stored end |409|
|7|AC03|API|the new end after the stored end and before 18 (end of the campus houre)|201|
|8|AC03|API|the new duration is less than 120 minute|201|
|9|AC03|API|the new duration is more than 120 minute|422|
|10|AC03|API|the new end is after 18 (end of the campus houre)|422|
|11|AC05|integration|the confirmed extention apear on the audit |201|
|12|AC06|integration|the rejected extention does not apear on the audit |409|
|13|AC08|API|try to repeat the same extention |409|
|14|AC07|integration|valid etention but incorrect data presistence|500|
|15|AC08|API|try to make multiple valid extentions on the same room |201|
|16|AC04|integration|the extention is overlaped with existing reservation|409|
|17|AC04|integration|the extention is adjustent with existing reservation|201|
|18|AC01|integration|user who is the owner try to extend a reservation that does not exist|404|
## Execution evidence
| Suite | Passed | Failed | Skipped | Evidence |
|---|---:|---:|---:|---|
## Coverage
Integration-only line and branch coverage; uncovered behavior and limitations.
## Defects (if any)
ID, AC, steps, expected, actual, evidence, impact. Distinguish product defects from test errors.
## Remaining risks
## Release recommendation
Approve / conditional / hold, with reasons.