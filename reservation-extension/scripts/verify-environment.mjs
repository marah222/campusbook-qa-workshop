import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

assert.equal(process.versions.node.split('.')[0], '24', 'Use Node.js 24');
const dir = mkdtempSync(join(tmpdir(), 'campusbook-env-'));
let db;
try {
  const path = join(dir, 'probe.sqlite');
  db = new DatabaseSync(path);
  db.exec('CREATE TABLE probe (id INTEGER PRIMARY KEY); INSERT INTO probe VALUES (1)');
  db.close();
  db = undefined;
  db = new DatabaseSync(path);
  assert.equal(db.prepare('SELECT count(*) AS n FROM probe').get().n, 1);
  db.exec('BEGIN; INSERT INTO probe VALUES (2); ROLLBACK');
  assert.equal(db.prepare('SELECT count(*) AS n FROM probe').get().n, 1);
  console.log('PASS: Node 24, SQLite persistence and rollback');
} finally {
  db?.close();
  rmSync(dir, { recursive: true, force: true });
}
