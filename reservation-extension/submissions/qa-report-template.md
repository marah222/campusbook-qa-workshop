# QA report — SNN
Commit SHA:
## Test stratgy
|Risk | level |priority|
|not the owner|api|high|
|alter after seesion ends |api|high|
|violation in the session lenght policy|api|high|
|overlap between 2sessions|integration|veryhigh|
|audit record not created |integration|veryhigh|
## Test design
| ID | AC | Level | Preconditions / input | Expected result |
|1 | AC1 |api |Correct request from a user with different id|403|
|2 | AC1 |api |Correct request from a true user|201|
|3 | AC2 |api |request from the valid user during session|201|
|4 | AC2 |api |request from the valid user before session|201|
|5 | AC2 |api |request from the valid user before session|400|
|6 | AC3 |api |request from the valid user to extend withing the limt|201|
|7 | AC3 |api |request from the valid user to extend over the limit|422|
|8 | AC3 |api |request from the valid user include start before 9:00 |422|
|9 | AC3 |api |request from the valid user include end after 18:00|422|
|10| AC4 |integration|request to extend overlaps with a session start partialy same room|409|
|11| AC4 |integration|request to extend to the start of a session (adjacency case)|200|
|12| AC4 |integration|overlapping with Cancelled reservation do not raise ovelrap error|200|
|13| AC5 |integration|valid request with no overlap, audit registerd|200|
|14| AC5 |integration|valid request with no overlap, audit not registerd|500|
|15| AC5 |integration|unvalid request with no overlap, audit not registerd|200|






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
