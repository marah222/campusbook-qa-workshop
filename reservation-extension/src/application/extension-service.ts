import { ExtensionError, type Reservation, type ExtensionRecord } from '../domain/reservation.ts';
import { validateExtension } from '../domain/extension-policy.ts';
import type { Clock, ReservationRepository } from './ports.ts';

export class ExtensionService {
  private readonly repository: ReservationRepository;
  private readonly clock: Clock;
  constructor(repository: ReservationRepository, clock: Clock) { this.repository = repository; this.clock = clock; }
  private owned(id: string, userId: string): Reservation {
    const reservation = this.repository.findById(id);
    if (!reservation) throw new ExtensionError('RESERVATION_NOT_FOUND');
    if (reservation.userId !== userId) throw new ExtensionError('NOT_RESERVATION_OWNER');
    return reservation;
  }
  private execute<T>(operation: () => T): T {
    try { return operation(); }
    catch (error) {
      if (error instanceof ExtensionError) throw error;
      throw new ExtensionError('PERSISTENCE_ERROR');
    }
  }
  getReservation(id: string, userId: string): Reservation {
    return this.execute(() => this.owned(id, userId));
  }
  getExtensions(id: string, userId: string): ExtensionRecord[] {
    return this.execute(() => { this.owned(id, userId); return this.repository.listExtensions(id); });
  }
  extend(id: string, userId: string, newEndTime: number): { reservation: Reservation; extension: ExtensionRecord } {
    return this.execute(() => {
      const reservation = this.owned(id, userId);
      const now = this.clock.now();
      validateExtension(reservation, newEndTime, now);
      if (this.repository.hasConflict(reservation, newEndTime)) throw new ExtensionError('RESERVATION_CONFLICT');
      const extension = this.repository.saveExtension(reservation, newEndTime, now);
      return { reservation: { ...reservation, endTime: newEndTime }, extension };
    });
  }
}
