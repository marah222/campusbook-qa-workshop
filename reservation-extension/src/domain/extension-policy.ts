import { ExtensionError, type Reservation } from './reservation.ts';

export function validateExtension(reservation: Reservation, newEndTime: number, now: number): void {
  if (reservation.status !== 'CONFIRMED') throw new ExtensionError('INVALID_RESERVATION_STATUS');
  if (now >= reservation.endTime) throw new ExtensionError('RESERVATION_EXPIRED');
  if (!Number.isSafeInteger(newEndTime) || newEndTime <= reservation.endTime) throw new ExtensionError('INVALID_EXTENSION_TIME');
  if (newEndTime - reservation.startTime > 120 * 60_000) throw new ExtensionError('MAX_DURATION_EXCEEDED');
  const start = new Date(reservation.startTime);
  const end = new Date(newEndTime);
  const closing = new Date(reservation.startTime);
  closing.setUTCHours(18, 0, 0, 0);
  if (start.toISOString().slice(0, 10) !== end.toISOString().slice(0, 10) || newEndTime > closing.getTime()) {
    throw new ExtensionError('OUTSIDE_OPERATING_HOURS');
  }
}
