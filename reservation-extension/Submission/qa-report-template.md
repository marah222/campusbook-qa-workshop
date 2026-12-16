# QA report — SNN
Commit SHA:
## Test Strategy
Test Level | Priority | Risk
api| High     | unauthorized access
api| High     | extend but the state not be confirmed
api| High     | extend after the current end
api| High     | after extend new time must be after stored end
api| High     | full time to reservation exceed 120 minutes
api| High     | original start befor 9:00 or original campus date later than 18:00
api| High     | extend time but another person reserve same room during extend time
integration| very High | change on other reservation field when success extend
integration | very High | change the reservation and audit record when unsuccess extend
integration | very High | partial changes if either write or commit fails
## Test design
| ID | AC | Level | Preconditions / input | Expected result |
|  1 | 01 |  API  | non-owner or anothor owner                                                          | 403 |
|  2 | 02 |  API  | extend the reservation unconfirmed                                                  | 422 |
|  3 | 02 |  API  | extend after current end                                                            | 409 |
|  4 | 03 |  API  | new time befor the stored end                                                       | 422 |
|  5 | 03 |  API  | Total duration longer than 120 minutes                                              | 422 |
|  6 | 03 |  API  | new time end after 18:00 during same day                                            | 422 |
|  7 | 04 |  API  | extend reservation where the same room have reservetion confirmed during the time   | 409 |
|  8 | 05 | Integration | correct extend reservation and no add to log                                  | 500 |
|  9 | 05 | Intgration  | success extend reservation    | 200: { reservation, extension }; body { newEndTime }|
|  10| 05 | Integration | uncorrect extend reservation and check no changes |                           | 400 |
|  11| 06 | Integration | correct extend reservation                                                    | 409 |
|  12| 07 | Integration | correct extend reservations                                                   | 409 |
|  13| 08 | API         | extend where the new end time equal current end                               | 422 |
|  14| 08 | Integration | correct more one extend and check the success extend for each request | 200: { reservation, extension }; body { newEndTime }|
|  15| 01 | API  | owner extend your reservations    | 200: { reservation, extension }; body { newEndTime }|
|  16| 02 | API  | extend confirmed reservation |  200: { reservation, extension }; body { newEndTime }|
|  17| 02 | API  | extend befor the current end |  200: { reservation, extension }; body { newEndTime }|
|  18| 03 | API  | total durations equal 120 minutes|  200: { reservation, extension }; body { newEndTime }|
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
