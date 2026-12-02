# CampusBook approved business baseline — Session 2
**Product Owner decision:** This is the test oracle; the current application implementation is not the specification.
Preserve students' original GitHub Issue wording and link each story to these approved rules.

| ID | Approved rule | Expected observation |
|---|---|---|
| S01 | Inactive rooms are not visible | Room list excludes inactive rooms |
| S02 | Capacity accepts an exact match | Capacity=4 accommodates 4 people |
| S03 | Confirmed bookings block overlapping availability | Same room/overlap unavailable; adjacent slots allowed |
| S04 | Valid request creates a confirmed booking | 201 and saved booking returned |
| S05 | A conflicting confirmed booking is rejected | 409 BOOKING_CONFLICT; no second booking |
| S06 | Bookings last 30–120 minutes, same day, 09:00–18:00, future relative to reference clock | Out-of-policy requests rejected with 422 |
| S07 | **BR-C07:** owner + CONFIRMED are sufficient to cancel, regardless of start/end time | 200 and CANCELLED; no time-limit rule |
| S08 | Already cancelled reservations cannot be cancelled again | 409 ALREADY_CANCELLED; state unchanged |
| S09 | CANCELLED reservations do not block availability | Another booking may use the released slot |
| S10 | Users see only their own reservations | No records belonging to another account |
| S11 | Status filter matches CONFIRMED or CANCELLED | Only matching reservations returned |

## Business assumptions already implemented
- Room identifiers R101–R104, fixed demo reference clock 2027-03-18T08:00.
- Demo identity uses header `x-demo-user` = alice or bob. This is **not authentication**.
- HTTP API exposes GET /api/health, GET /api/rooms, GET/POST /api/reservations, POST /api/reservations/:id/cancel.
- Different user's booking is reported as 404 (do not disclose its existence).
- Booking date/time inputs use campus-local ISO-minute strings; do not assume time-zone aware production scheduling.
- For this session persistence is an isolated in-memory repository, not SQLite.

## Product Owner change log
- BR-C07 supersedes the student-implemented rule "cancellation only before start".
- The `CANCELLATION_TOO_LATE` API error is removed.
- Existing S07 tests expecting rejection at/after the booking start must now expect acceptance.
- Keep S08 as an API negative/state test even if the UI disables a second click.

## Testing contract
Test names use `MethodName_StateUnderTest_ExpectedBehavior`.
Every test should trace to a business rule, verify meaningful behavior, and fail for a deliberate violation.
An observed application behavior does not automatically create a new requirement.
