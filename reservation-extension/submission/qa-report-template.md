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
|Failure to record in the audit log | vety high | integration
|Failed to report the error | vety high | integration

## Test design

| ID  | AC  | Level | Preconditions / input | Expected result |
| --- | --- | ----- | --------------------- | --------------- |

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
