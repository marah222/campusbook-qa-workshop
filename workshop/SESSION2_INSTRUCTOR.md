# Session 2 — Instructor preparation and delivery
**Course:** Software Testing and Automation · **Audience:** 11 advanced undergraduates · **Duration:** 120 minutes
**Purpose:** advance from pure unit functions to service-level mocking, real HTTP API checks, component integration, and evidence interpretation.

## Instructor prerequsites
1. Read `workshop/BUSINESS_RULES.md`, approve BR-C07 as owner, and link S01–S11 GitHub Issues.
2. Review the four `src/application/*service.ts` classes and repository/clock interfaces.
3. Run `npm ci`, `npm run build`, `npm run test:unit`, `npm run test:integration`, `npm run test:smoke`, `npm run test:api`, and `npm run test:coverage`.
4. Confirm CI `quality`, `unit-coverage`, `dependency-audit` and `codeql` on the preparation PR.
5. Prepare a brief demonstration that the service uses a real injected repository at runtime, but unit tests inject `vi.fn()` doubles.
6. Prepare a coverage HTML report and a failing-test example; do not present skipped tests as passed.

## Test levels / what to explain
- **Component (unit):** test a real application service with mocked dependencies; no HTTP or real store.
- **Component integration:** exercise multiple real application services with an in-memory repository; verify state changes.
- **System-level API:** send real HTTP requests to server, check status, JSON contract and read-back.
- **Smoke:** a short suite of critical operations, used as a build-confidence check rather than comprehensive coverage.
- **Coverage:** lines/branches/functions measured; passing percentages do not prove the required behavior.

## 120-minute instructor script
| Minute | Instructor | Students | Evidence |
|---|---|---|---|
| 0–12 | Recap student stories and clarify product decisions (especially S07/S08) | Link expected behavior to story | Approved expected results |
| 12–20 | Run `npm run test:smoke`; ask what it misses | Identify one uncovered business rule | Smoke vs regression distinction |
| 20–32 | Show dependency injection and one mock assertion | Explain fake/stub/mock/spy and why not to mock SUT | Mock purpose |
| 32–65 | Coach 11 assigned tasks in `tests/unit/session2/` | Each adds a real test | One mocked unit assertion each |
| 65–73 | Show `resetScenario`, `headersFor`, `APIRequestContext` | Identify response + state assertions | Independent fixture setup |
| 73–98 | Coach API testing of S01–S11 | Replace `test.skip` in own API story | One real HTTP assertion each |
| 98–113 | Explain test levels through real in-memory adapters | Four teams complete workflow test | Integration state evidence |
| 113–120 | Open CI/coverage/failure logs | Name risk, test status and limitation | Exit ticket |

## Student work and files
- **Individual mocked unit:** `tests/unit/session2/team-*/sNN.mock.test.ts`.
- **Individual API:** `tests/api/team-*/sNN.spec.ts` (existing skipped files; do not write new duplicates).
- **Team integration:** `tests/integration/team-*.workflow.test.ts`.
- Instructor examples: `tests/unit/instructor/cancellation-service.example.test.ts` and `tests/integration/instructor.workflow.test.ts`.
- API fixture: `tests/support/api-fixtures.ts`; unique `x-test-scope` per test, reset before each scenario.

## Deliverables and 100-point rubric
| Item | Points |
|---|---|
| Correct, isolated mocked unit test | 30 |
| API response/contract and state assertions | 25 |
| Team component integration scenario | 20 |
| Isolated fixtures, naming and maintainability | 10 |
| Report/coverage and CI interpretation | 10 |
| Peer review and responsible AI-use disclosure | 5 |

## Common mistakes / instructor notes
- Do not mock the system under test; mock the repository/clock dependency.
- Do not test `vi.fn()` by itself; call a real service method.
- A response HTTP 200 alone does not prove the state changed; read it back.
- Test setup and scoped storage must not leak between students.
- `test.todo` and `test.skip` are pending assignments, not passing evidence.
- Never change expected outcomes merely to make CI pass.
- Changes to `src/application` are instructor-maintained unless a defect is proven.

## Stretch
Introduce a defect (e.g. omitting repository update or allowing an overlap). Students demonstrate a correct failing regression test, identify the source, and justify a release/no-release decision. AI may suggest code but students must inspect and justify every assertion.
