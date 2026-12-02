import type { Booking, ReservationStatus, Room } from '../domain/types.js';
import type { BookingRepository, Clock, RoomRepository } from '../application/ports.js';

export type BookingStore = { bookings: Booking[]; next: number };

/** Per-scope mutable adapter. Not a database or production authentication. */
export class InMemoryBookingRepository implements BookingRepository {
  constructor(private readonly store: BookingStore) {}
  async findAll(): Promise<Booking[]> { return structuredClone(this.store.bookings); }
  async findById(id: string): Promise<Booking | undefined> {
    const found = this.store.bookings.find(booking => booking.id === id);
    return found ? structuredClone(found) : undefined;
  }
  nextId(): string { return `BK-${this.store.next++}`; }
  async save(booking: Booking): Promise<void> { this.store.bookings.push(structuredClone(booking)); }
  async updateStatus(id: string, status: ReservationStatus): Promise<void> {
    const found = this.store.bookings.find(booking => booking.id === id);
    if (!found) throw new Error('Reservation disappeared before update');
    found.status = status;
  }
}

export class InMemoryRoomRepository implements RoomRepository {
  constructor(private readonly rooms: Room[]) {}
  async findAll(): Promise<Room[]> { return structuredClone(this.rooms); }
  async findById(id: string): Promise<Room | undefined> {
    const room = this.rooms.find(room => room.id === id);
    return room ? structuredClone(room) : undefined;
  }
}

export class FixedClock implements Clock {
  constructor(private readonly value: string) {}
  nowIsoMinute(): string { return this.value; }
}
