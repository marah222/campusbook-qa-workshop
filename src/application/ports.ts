import type { Booking, ReservationStatus, Room } from '../domain/types.js';

/** Async ports: fake in unit tests, in-memory in class, SQL later. */
export interface RoomRepository {
  findAll(): Promise<Room[]>;
  findById(id: string): Promise<Room | undefined>;
}

export interface BookingRepository {
  findAll(): Promise<Booking[]>;
  findById(id: string): Promise<Booking | undefined>;
  nextId(): string;
  save(booking: Booking): Promise<void>;
  updateStatus(id: string, status: ReservationStatus): Promise<void>;
}

export interface Clock {
  nowIsoMinute(): string;
}

export type ServiceError = { code: string; message: string };
export type ServiceResponse<T> =
  | { status: 200 | 201; body: T }
  | { status: 404 | 409 | 422; body: ServiceError };
