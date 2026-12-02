import { filterByStatus, filterOwnedReservations } from '../domain/reservations.js';
import type { Booking, ReservationStatus } from '../domain/types.js';
import type { BookingRepository } from './ports.js';

export class MyReservationsService {
  constructor(private readonly bookings: BookingRepository) {}

  async listForUser(userId: string, status?: ReservationStatus): Promise<Booking[]> {
    const owned = filterOwnedReservations(await this.bookings.findAll(), userId);
    const selected = status ? filterByStatus(owned, status) : owned;
    return [...selected].sort((a, b) => b.start.localeCompare(a.start));
  }
}
