import type { DatabaseSync } from 'node:sqlite';
import { ExtensionService } from './extension-service.ts';
import { FixedClock, type Clock } from './ports.ts';
import { SqliteReservationRepository } from '../infrastructure/sqlite-reservation-repository.ts';
export function createExtensionService(db: DatabaseSync, clock: Clock = new FixedClock(Date.parse('2027-03-18T08:00:00.000Z'))): ExtensionService {
  return new ExtensionService(new SqliteReservationRepository(db), clock);
}
