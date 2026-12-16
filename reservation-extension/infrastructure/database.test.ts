import { test, expect } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openDatabase, initializeDatabase, resetDevelopmentData } from '../src/infrastructure/database.js';

test('schema, constraints, persistence, repeat initialization and reset', () => {
  const dir = mkdtempSync(join(tmpdir(), 'extension-db-'));
  const path = join(dir, 'test.sqlite');
  let db = openDatabase(path);
  try {
    initializeDatabase(db);
    expect(db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name").all().map(r => r.name)).toEqual(['reservation_extensions','reservations','rooms','students']);
    expect(db.prepare('PRAGMA foreign_keys').get()?.foreign_keys).toBe(1);
    expect(db.prepare('PRAGMA foreign_key_check').all()).toEqual([]);
    expect(db.prepare('SELECT count(*) AS n FROM reservations').get()?.n).toBe(3);
    expect(() => db.exec("UPDATE reservations SET user_id='unknown'")).toThrow();
    expect(() => db.exec("UPDATE reservations SET end_time=start_time")).toThrow();
    expect(() => db.exec("UPDATE reservations SET status='INVALID'")).toThrow();
    expect(() => db.exec("UPDATE reservations SET people=0")).toThrow();
    expect(() => db.exec("UPDATE reservations SET people='invalid'")).toThrow();
    db.exec("UPDATE students SET name='Changed' WHERE id='alice'");
    db.close();
    db = openDatabase(path);
    initializeDatabase(db);
    expect(db.prepare("SELECT name FROM students WHERE id='alice'").get()?.name).toBe('Changed');
    expect(db.prepare('SELECT count(*) AS n FROM reservations').get()?.n).toBe(3);
    resetDevelopmentData(db);
    expect(db.prepare("SELECT name FROM students WHERE id='alice'").get()?.name).toBe('Alice Morgan');
    expect(db.prepare('SELECT count(*) AS n FROM reservation_extensions').get()?.n).toBe(0);
    const other = openDatabase(':memory:');
    try {
      initializeDatabase(other);
      other.exec("DELETE FROM reservations");
      expect(db.prepare('SELECT count(*) AS n FROM reservations').get()?.n).toBe(3);
    } finally { other.close(); }
  } finally { db.close(); rmSync(dir,{recursive:true,force:true}); }
});
