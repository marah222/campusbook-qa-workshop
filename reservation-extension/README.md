# Reservation Extension — environment checkpoint

This isolated module is under construction. No product behavior is implemented yet.

Use Node.js 24. From the repository root:

```bash
npm ci
npm --prefix reservation-extension run verify
```

The root lockfile and dependencies are reused. Do not install dependencies separately inside this module. The infrastructure probes verify tooling only; they are not student feature tests. SQLite probes use temporary files and clean up automatically.

## Development database

From reservation-extension after installing root dependencies:

```bash
npm run db:init
npm run db:inspect
npm run db:reset -- --confirm
```

Reset destroys only the local development dataset. Stop the development server before resetting. Tests use separate databases. The extension API is available.

## Run the application

From reservation-extension: `npm run dev`. Default address: http://127.0.0.1:3001. See docs/api-contract.md. Stop with Ctrl+C. The application uses the fixed teaching clock and the local persistent database.
