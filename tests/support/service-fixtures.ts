/** Session 2 starter: fresh typed mock ports for each independent unit test. */
import { vi } from 'vitest';
import type { Booking, ReservationStatus, Room } from '../../src/domain/types.js';
import type { BookingRepository, Clock, RoomRepository } from '../../src/application/ports.js';

export const sampleRoom: Room = {
  id: 'R101', name: 'Maple Nook', capacity: 2, floor: 1,
  amenities: ['Whiteboard'], active: true, color: 'mint'
};
export const sampleBooking: Booking = {
  id: 'BK-101', roomId: 'R101', userId: 'alice',
  start: '2027-03-18T11:00', end: '2027-03-18T12:00',
  people: 1, status: 'CONFIRMED', createdAt: '2027-03-18T08:00'
};

export function makeMockDependencies() {
  const roomRepository = {
    findAll: vi.fn(async (): Promise<Room[]> => [{ ...sampleRoom }]),
    findById: vi.fn(async (_id: string): Promise<Room | undefined> => ({ ...sampleRoom }))
  } satisfies RoomRepository;

  const bookingRepository = {
    findAll: vi.fn(async (): Promise<Booking[]> => []),
    findById: vi.fn(async (_id: string): Promise<Booking | undefined> => ({ ...sampleBooking })),
    nextId: vi.fn(() => 'BK-200'),
    save: vi.fn(async (_booking: Booking): Promise<void> => {}),
    updateStatus: vi.fn(async (_id: string, _status: ReservationStatus): Promise<void> => {})
  } satisfies BookingRepository;

  const clock = { nowIsoMinute: vi.fn(() => '2027-03-18T08:00') } satisfies Clock;
  return { roomRepository, bookingRepository, clock };
}
