# QA report — SNN

Commit SHA:

## Test Strategy

| Rixk | Priority | Test Level|
|Unaouthreized| high | api |
|extending unconfirmed reservation | high | api|
|extending to end less than real reservation end | low | api|
|reservation time exceed 120 minutes after extending| low | api
|exteding reservation to time after 18:00 or before present time | high | api|
|conflictiog with other reservations | very high | api
|Failure to record in the audit log | very high | integration
|Failed to report the error | very high | integration

## Test design

| ID | AC | Level | Preconditions / input | Expected result |
| Tc01| 1 | api | Extending a reservation with out own it|403|
| Tc02| 2 | api | Extending Unconfirmed reservation|422|
| Tc03| 2 | api | Extending a booking after it has ended|409|
| Tc04| 3 | api | Extending to an end time that is earlier than the current end time of the booking|422|
| Tc05| 3 | api | Extending a reservatoin untill all resevation time becomes more than 120 minuets|422|
| Tc06| 3 | api | Extending to an end time that is earlier than 9:00 or later than 18:00|422|
| Tc07| 4 | integration |interval overlap with other confirmed reservation |409|
| Tc08| 5 | api | updateing reservation's other fields with the reservation's end after extending the reservatoin|422|
| Tc09| 5 | integration | extending a reservation without recording in Logs |500 and reservation end hasn't changed |
| Tc10| 6 | integration | extending a reservation without recording in Logs |500 500 and reservation end hasn't changed|
| Tc11| 7 | integration | extending a reservation without recording in Logs |500 500 and reservation end hasn't changed|
| Tc12| 8 | api | further extending a reservation |422|
| Tc13| 1 | api | Extending a reservation with own it |200|
| Tc14| 2-3 | api | Extending confirmed reservation before its end and extending end is after reservatoin end|200|

## Execution evidence

| Suite | Passed | Failed | Skipped | Evidence |
| ----- | -----: | -----: | ------: | -------- |

## Coverage

Integration-only line and branch coverage; uncovered behavior and limitations.

## Defects (if any)

ID, AC, steps, expected, actual, evidence, impact. Distinguish product defects from test errors.

## Remaining risks

## Release recommendation

Approve / conditional / hold, with reasons.
