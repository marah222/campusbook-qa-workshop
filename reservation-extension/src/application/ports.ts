import type { Reservation, ExtensionRecord } from '../domain/reservation.ts';
export interface Clock { now(): number; }
export interface ReservationRepository {
  findById(id: string): Reservation | undefined;
  hasConflict(reservation: Reservation, newEndTime: number): boolean;
  saveExtension(reservation: Reservation, newEndTime: number, now: number): ExtensionRecord;
  listExtensions(id: string): ExtensionRecord[];
}
export class FixedClock implements Clock {
  private readonly timestamp: number;
  constructor(timestamp: number) { this.timestamp = timestamp; }
  now(): number { return this.timestamp; }
}
