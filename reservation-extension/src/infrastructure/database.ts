import { DatabaseSync } from 'node:sqlite';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const developmentPath = fileURLToPath(new URL('../../database/campusbook.sqlite', import.meta.url));
const schema = readFileSync(new URL('../../database/schema.sql', import.meta.url), 'utf8');
const seed = readFileSync(new URL('../../database/seed.sql', import.meta.url), 'utf8');

export function openDatabase(path: string): DatabaseSync {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  try {
    db.exec('PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');
    return db;
  } catch (error) { db.close(); throw error; }
}

export function initializeDatabase(db: DatabaseSync): void {
  db.exec('BEGIN IMMEDIATE');
  try {
    const version = db.prepare('PRAGMA user_version').get()?.user_version;
    if (version === 0) {
      db.exec(schema);
      db.exec(seed);
      db.exec('PRAGMA user_version = 1');
    } else if (version !== 1) {
      throw new Error('Unsupported database schema version');
    }
    db.exec('COMMIT');
  } catch (error) { db.exec('ROLLBACK'); throw error; }
}

export function resetDevelopmentData(db: DatabaseSync): void {
  db.exec('BEGIN IMMEDIATE');
  try {
    db.exec('DELETE FROM reservation_extensions; DELETE FROM reservations; DELETE FROM rooms; DELETE FROM students; DELETE FROM sqlite_sequence WHERE name = \'reservation_extensions\';');
    db.exec(seed);
    db.exec('COMMIT');
  } catch (error) { db.exec('ROLLBACK'); throw error; }
}
