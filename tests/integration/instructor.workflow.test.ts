import { describe, expect, test } from 'vitest';
import { BookingService } from '../../src/application/booking-service.js';
import { CancellationService } from '../../src/application/cancellation-service.js';
import { RoomQueryService } from '../../src/application/room-query-service.js';
import { FixedClock, InMemoryBookingRepository, InMemoryRoomRepository } from '../../src/infrastructure/in-memory-repositories.js';
import type { Room, Booking } from '../../src/domain/types.js';

const rooms: Room[] = [{ id: 'R101', name: 'Maple', capacity: 2, floor: 1, amenities: [], active: true, color: 'mint' }];
const request = { roomId: 'R101', start: '2027-03-18T11:00', end: '2027-03-18T12:00', people: 1 };

describe('CampusBook component integration — no mocks', () => {
  test('bookingCancellationAndRebooking_ReleasedSlot_ShouldAcceptSecondBooking', async () => {
    // A fresh in-memory adapter per test exercises real service collaboration.
    const roomRepository = new InMemoryRoomRepository(rooms);
    const bookingRepository = new InMemoryBookingRepository({ bookings: [], next: 200 });
    const clock = new FixedClock('2027-03-18T08:00');
    const bookingService = new BookingService(roomRepository, bookingRepository, clock);
    const cancellationService = new CancellationService(bookingRepository);
    const roomService = new RoomQueryService(roomRepository, bookingRepository);

    const first = await bookingService.create(request, 'alice');
    expect(first.status).toBe(201);
    if (first.status !== 201) throw new Error('Expected successful initial booking');

    expect(await roomService.listAvailable({ period: request })).toEqual([]);

    const cancelled = await cancellationService.cancel(first.body.id, 'alice');
    expect(cancelled.status).toBe(200);

    const second = await bookingService.create(request, 'bob');
    expect(second.status).toBe(201);
    const stored = await bookingRepository.findAll();
    expect(stored.map(b => b.status)).toEqual(['CANCELLED', 'CONFIRMED']);
  });

  test('cancellation_InPastConfirmedReservation_ShouldStillSucceed', async () => {
    const past: Booking = { id: 'BK-101', roomId: 'R101', userId: 'alice',
      start: '2024-01-01T11:00', end: '2024-01-01T12:00',
      people: 1, status: 'CONFIRMED', createdAt: '2024-01-01T08:00' };
    const repository = new InMemoryBookingRepository({ bookings: [past], next: 200 });
    const result = await new CancellationService(repository).cancel(past.id, 'alice');

    expect(result.status).toBe(200);
    expect((await repository.findById(past.id))?.status).toBe('CANCELLED');
  });
});
