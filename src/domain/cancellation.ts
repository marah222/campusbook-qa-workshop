import type { Booking } from './types.js';

/** BR-C07: only owner and CONFIRMED status determine cancellation eligibility. */
export function canCancelBooking(booking: Booking, userId: string): boolean {
  return booking.userId === userId && booking.status === 'CONFIRMED';
}

/** Only a confirmed reservation occupies a room's time slot. */
export function blocksAvailability(booking: Booking): boolean {
  return booking.status === 'CONFIRMED';
}
