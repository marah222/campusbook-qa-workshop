# Reservation Extension — environment checkpoint

This isolated module is under construction. No product behavior is implemented yet.

Use Node.js 24. From the repository root:

```bash
npm ci
npm --prefix reservation-extension run verify
```

The root lockfile and dependencies are reused. Do not install dependencies separately inside this module. The infrastructure probes verify tooling only; they are not student feature tests. SQLite probes use temporary files and clean up automatically.
