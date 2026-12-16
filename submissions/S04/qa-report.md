# QA report — SNN
Commit SHA:
## Test Strategy
| Test Level  | Priority  | Risk  |
| API | high | Unauthorized access |
|Integration | high | Inconsisstent data |
|Integration | high | Existing reservation update fails after success |
|Integration | high | Rejected requests affect reservations |
|Integration | meduim | Inserting reservation's audit record fails |
|Integration | meduim | Rejected requests results in inserting audit record |
## Test design
| ID | AC | Level | Preconditions / input | Expected result |
|TC01| AC01 |API |Non-owner |403 |
|TC02| AC03 |API |Duration exceeds limit | 422 |
|TC03| AC02 |Integration |No existing reservation | 404 |
|TC04| AC02 |Integration|Expired reservation | 409 |
|TC05| AC04 |Integration|Existing reservation overlap with extended interval | 409 |
|TC06| AC06 |Integration|Rejected request / audit record written| 500 |
|TC07| AC05 |Integration|Extending request success / audit record not written| 500 |
|TC08| AC03 |Integration|Updated end is before the orginal | 400 |
|TC09| AC07 |Integration|failure report not written | 500 |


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
