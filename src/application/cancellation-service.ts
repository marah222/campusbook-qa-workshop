import { canCancelBooking } from '../domain/cancellation.js';
import type { Booking } from '../domain/types.js';
import type { BookingRepository, ServiceResponse } from './ports.js';

/** BR-C07: ownership + CONFIRMED are sufficient; time is not a restriction. */
export class CancellationService {
  constructor(private readonly bookings: BookingRepository) {}

  async cancel(id: string, userId: string): Promise<ServiceResponse<Booking>> {
    const booking = await this.bookings.findById(id);
    // Treat another user's booking as not found: do not reveal its existence.
    if (!booking || booking.userId !== userId) {
      return { status: 404, body: { code: 'RESERVATION_NOT_FOUND', message: 'Reservation not found' } };
    }
    if (booking.status === 'CANCELLED') {
      return { status: 409, body: { code: 'ALREADY_CANCELLED', message: 'This reservation is already cancelled' } };
    }
    if (!canCancelBooking(booking, userId)) {
      return { status: 409, body: { code: 'ALREADY_CANCELLED', message: 'This reservation is already cancelled' } };
    }
    await this.bookings.updateStatus(id, 'CANCELLED');
    return { status: 200, body: { ...booking, status: 'CANCELLED' } };
  }
}
