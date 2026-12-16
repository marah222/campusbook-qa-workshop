# Individual QA assignment — Reservation Extension (120 minutes)
Outcomes: design traceable tests, automate HTTP contract tests and real SQLite integration tests, interpret evidence and recommend release readiness.
Prerequisites: Node 24, root npm ci, Git, TypeScript, Vitest and Playwright (locked repository versions).
Read the story, API contract and data model. Work only on your assigned qa/extension/student-NN branch. Do not change production code, shared fixtures, configuration or workflows. Do not copy peers or use generative AI to produce assessed designs, tests or reports. Documentation is allowed.
## Work plan
- 10 min: explore the API and database.
- 20 min: design cases with AC references, input, expected result and test level. Commit the design before automation.
- 35 min: implement API tests in tests/api.
- 35 min: implement integration tests in tests/integration, checking persisted state where relevant.
- 20 min: run both suites, coverage and typecheck; finish report and open one PR to qa/reservation-extension-base. Do not merge.
Use the supplied fixture helpers; close each fixture even on failure. Do not share database state across tests. No browser needed. A genuine product failure is valid evidence; do not weaken assertions to make CI green.
## Deliverables
Test code and submissions/SNN/qa-report.md using the template. Include actual command results and coverage scope. Do not commit generated databases, coverage or reports from test tools.
## Rubric (100)
Design and traceability 25; API test quality 25; integration test quality 30; evidence and report 20. Quality and justified assertions matter more than test count. Stretch: investigate a failure path or an uncovered branch.
