import { test, expect } from 'vitest';
import { openDatabase, initializeDatabase } from '../src/infrastructure/database.ts';
import { createExtensionService } from '../src/application/create-service.ts';
test('application composition connects to initialized SQLite', () => {
  const db = openDatabase(':memory:');
  try {
    initializeDatabase(db);
    const service = createExtensionService(db);
    expect(service.getReservation('BK-101','alice').id).toBe('BK-101');
  } finally { db.close(); }
});
