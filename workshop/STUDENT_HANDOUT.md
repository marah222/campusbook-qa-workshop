# CampusBook — Student QA mission

The university wants an easy way to find and reserve study rooms, prevent booking problems, and manage existing reservations. The development team says the application is ready. Your job is to gather evidence and recommend whether the university should release it.

## Today you own one story
Write a user story from your objective, two observable acceptance criteria, and one unanswered question. Create a GitHub Issue. Do not assume current application behavior is correct.

## Paper test sheet (repeat for two cases)
- Student / story Issue / test ID:
- Scenario and risk:
- Preconditions and exact test data:
- Actions:
- Expected result:
- Test technique and priority:
- Actual result and evidence (fill when executed):
- Status: PASS / FAIL / BLOCKED / NOT RUN

## Defect note
- Related story and test ID:
- Exact scope, account, room, and times:
- Steps to reproduce:
- Expected vs actual:
- Evidence (screenshot / API response / test output):
- Initial severity and repeatability:

## GitHub flow
Paper story → Issue in Project → manual test evidence → personal test contribution → team branch → one draft PR per team → peer + optional AI review → CI evidence → release recommendation.

## AI policy
- Paper-based stories, acceptance criteria, initial test design, exploratory observations and final release vote: **no AI**.
- Unit/API/UI coding: AI may explain syntax or debugging *after* your own test design; disclose material assistance.
- Maintainability and code review: AI is a second reviewer; human verifies suggestions and remains responsible for approval.

## Demo use
Use the account selector (Alice/Bob); it is **not real authentication**. Fixture clock: **March 18, 2027, 08:00**. Bookings must be 30–120 minutes, between 09:00–18:00, in the future, on the same day. Adjacent times do not overlap.

**Do not share the instructor reference implementation.**

## Session 2 — Business baseline and service testing
The approved Product Owner rules are in `workshop/BUSINESS_RULES.md`. **S07: the owner may cancel any CONFIRMED reservation regardless of the start time**. S08 must still reject repeated cancellation at API level. Student test work: one `tests/unit/session2/team-*/sNN.mock.test.ts` mock-based test per person, one story-specific API test, and one team component-integration test. Keep independent evidence and AI disclosure.
