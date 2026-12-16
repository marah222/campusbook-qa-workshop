# QA report — SNN
Commit SHA:
## Test Strategy
| Risk | Priority | Test Level |
| Unauthorized extension | High | API |
| Incorrect data presistence | High | Integration |
| Extend after finishing the reservation | Meduim | API |
| The New End is before the original End | Low | API |
| Extend Overlap | High | API |
| Extended Updates edites the end only | High | API |
| Extend creates exactly one audit record | High | Integration |
| Rejected extends don't edit the audit records and other reservatios | High | Integration |
| Atomic Extend and audit transaction | High | Integration |
| Further Extensions rejection | Medium | API |



## Test design
| ID | AC | Level | Preconditions / input | Expected result |
| TC01 | AC01 | API | Non Owner | 403 |
| TC02 | AC01 | API | Owner | 200: { reservation, extension }; body { newEndTime } |
| TC03 | AC02 | API | current time after the reservation's end | 409 |
| TC04 | AC02 | API | current time after the reservation's end | 200: { reservation, extension }; body { newEndTime } |
| TC05 | AC03 | API | The requested end before the stored end | 422 |
| TC06 | AC03 | API | The requested end after the stored end | 200: { reservation, extension }; body { newEndTime } |
| TC07 | AC03 | API | Total duration exeed 120 minutes | 422 |
| TC08 | AC03 | API | Total duration don't exeed 120 minutes | 200: { reservation, extension }; body { newEndTime } |
| TC09 | AC03 | API | the requseted end later than 18:00 | 422 |
| TC10 | AC03 | API | the requested end before 18:00 | 200: { reservation, extension }; body { newEndTime } |
| TC11 | AC04 | API | The extended interval overlaps with other CONFIRMED reservation | 409 |
| TC12 | AC04 | API | The extended interval dosen't overlap with other CONFIRMED reservation | 200 |
| TC13 | AC04 | API | The extended interval overlaps with a CONFIRMED reservation for another room | 200 |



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
