# Reservation Extension — classroom module
Use Node.js 24. Run npm ci at the repository root, then cd reservation-extension.
Read docs/user-story.md, docs/api-contract.md and docs/data-model.md.
For manual exploration: npm run db:init, npm run dev (127.0.0.1:3001), npm run db:inspect. Stop the server before npm run db:reset -- --confirm (destructive local reset).
For automated tests: npm run test:api, npm run test:integration, npm run test:coverage, npm run typecheck. Tests must use isolated fixtures; no manual server or browser installation is required. Empty student suites are expected before writing tests and will not pass the test commands. Coverage measures integration tests only, not the separate Playwright run.
See docs/classroom-assignment.md and docs/qa-report-template.md.
