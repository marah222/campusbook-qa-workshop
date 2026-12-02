/** Session 2 / S05 / BookingService
- TASK: Mock a confirmed overlapping booking; assert 409 and save never called.
- 1. Arrange: create fresh mock dependencies and override necessary responses.
- 2. Act: call the real BookingService method.
- 3. Assert: output AND relevant dependency interactions.
- Use `vi.fn().mockResolvedValue(...)` where necessary.
- Replace `test.todo` with an executable test; do not edit the service.
 */
import { describe, it, expect, vi } from 'vitest';
import { BookingService } from '../../../../src/application/booking-service.js';
import type { Booking, BookingRequest, Room } from '../../../../src/domain/types.js';
import type { BookingRepository, Clock, RoomRepository } from '../../../../src/application/ports.js';

describe('Reserving2overlapedRooms', () => {
  it('Reserving2overlapedRooms_SameRoomOverlap_return409', async () => {
    const room: Room = {
      id: 'room-101',
      name: 'Study Room A',
      capacity: 8,
      floor: 1,
      amenities: ['whiteboard', 'projector'],
      active: true,
      color: '#3B4956',
    };

    const existingBooking: Booking = {
      id: 'booking-1',
      roomId: 'room-101',
      userId: 'user-1',
      start: '2026-12-10T10:00',
      end: '2026-12-10T11:30',
      people: 4,
      status: 'CONFIRMED',
      createdAt: '2026-12-02T14:00',
    };

    const request: BookingRequest = {
      roomId: 'room-101',
      start: '2026-12-10T11:00',
      end: '2026-12-10T12:00',
      people: 3,
    };

    const rooms: RoomRepository = {
      findAll: vi.fn().mockResolvedValue([room]),
      findById: vi.fn().mockResolvedValue(room),
    };

    const saveMock = vi.fn<BookingRepository['save']>().mockResolvedValue(undefined);

    const bookings: BookingRepository = {
      findAll: vi.fn().mockResolvedValue([existingBooking]),
      findById: vi.fn().mockResolvedValue(existingBooking),
      nextId: vi.fn().mockReturnValue('booking-2'),
      save: saveMock,
      updateStatus: vi.fn().mockResolvedValue(undefined),
    };

    const clock: Clock = {
      nowIsoMinute: vi.fn().mockReturnValue('2026-12-02T14:11'),
    };

    const service = new BookingService(rooms, bookings, clock);
    const result = await service.create(request, 'user-2');

    expect(rooms.findById).toHaveBeenCalledWith('room-101');
    expect(bookings.findAll).toHaveBeenCalledOnce();
    expect(saveMock).not.toHaveBeenCalled();

    expect(result).toEqual({
      status: 409,
      body: {
        code: 'BOOKING_CONFLICT',
        message: 'Room is already reserved for this time.',
      },
    });
  });

  it('Reserving2overlapedRooms_DifferentRoomsOverlap_return409', async () => {
    const targetRoom: Room = {
      id: 'room-101',
      name: 'Study Room A',
      capacity: 8,
      floor: 1,
      amenities: ['whiteboard', 'projector'],
      active: true,
      color: '#3B4956',
    };

    const otherRoomBooking: Booking = {
      id: 'booking-1',
      roomId: 'room-102',
      userId: 'user-1',
      start: '2026-12-10T10:00',
      end: '2026-12-10T11:30',
      people: 4,
      status: 'CONFIRMED',
      createdAt: '2026-12-02T14:00',
    };

    const request: BookingRequest = {
      roomId: 'room-101',
      start: '2026-12-10T11:00',
      end: '2026-12-10T12:00',
      people: 3,
    };

    const rooms: RoomRepository = {
      findAll: vi.fn().mockResolvedValue([targetRoom]),
      findById: vi.fn().mockResolvedValue(targetRoom),
    };

    const saveMock = vi.fn<BookingRepository['save']>().mockResolvedValue(undefined);

    const bookings: BookingRepository = {
      findAll: vi.fn().mockResolvedValue([otherRoomBooking]),
      findById: vi.fn().mockResolvedValue(otherRoomBooking),
      nextId: vi.fn().mockReturnValue('booking-2'),
      save: saveMock,
      updateStatus: vi.fn().mockResolvedValue(undefined),
    };

    const clock: Clock = {
      nowIsoMinute: vi.fn().mockReturnValue('2026-12-02T14:11'),
    };

    const service = new BookingService(rooms, bookings, clock);
    const result = await service.create(request, 'user-2');

    const created = result.status === 201;
    expect(rooms.findById).toHaveBeenCalledWith('room-101');
    expect(bookings.findAll).toHaveBeenCalledOnce();
    expect(created).toBe(false);
    expect(result.status).not.toBe(201);
    expect(saveMock).not.toHaveBeenCalled();
  });
});