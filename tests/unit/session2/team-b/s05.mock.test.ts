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

function createBaseRoom(overrides: Partial<Room> = {}): Room {
  return {
    id: 'room-101',
    name: 'Study Room A',
    capacity: 8,
    floor: 1,
    amenities: ['whiteboard', 'projector'],
    active: true,
    color: '#3B4956',
    ...overrides,
  };
}

function createBaseBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    id: 'booking-1',
    roomId: 'room-101',
    userId: 'user-1',
    start: '2026-12-10T10:00',
    end: '2026-12-10T11:30',
    people: 4,
    status: 'CONFIRMED',
    createdAt: '2026-12-02T14:00',
    ...overrides,
  };
}

function createMocks(params: {
  room?: Room;
  existingBookings?: Booking[];
  now?: string;
  nextId?: string;
}) {
  const room = params.room ?? createBaseRoom();
  const existingBookings = params.existingBookings ?? [];

  const rooms: RoomRepository = {
    findAll: vi.fn().mockResolvedValue([room]),
    findById: vi.fn().mockResolvedValue(room),
  };

  const saveMock = vi.fn<BookingRepository['save']>().mockResolvedValue(undefined);

  const bookings: BookingRepository = {
    findAll: vi.fn().mockResolvedValue(existingBookings),
    findById: vi.fn().mockResolvedValue(existingBookings[0]),
    nextId: vi.fn().mockReturnValue(params.nextId ?? 'booking-2'),
    save: saveMock,
    updateStatus: vi.fn().mockResolvedValue(undefined),
  };

  const clock: Clock = {
    nowIsoMinute: vi.fn().mockReturnValue(params.now ?? '2026-12-02T14:11'),
  };

  const service = new BookingService(rooms, bookings, clock);
  return { service, rooms, bookings, clock, saveMock };
}

describe('BookingService.create', () => {
  it('create_overlappingConfirmedBookingSameRoom_returns409AndDoesNotSave', async () => {
    const existingBooking = createBaseBooking({
      roomId: 'room-101',
      start: '2026-12-10T10:00',
      end: '2026-12-10T11:30',
    });

    const request: BookingRequest = {
      roomId: 'room-101',
      start: '2026-12-10T11:00',
      end: '2026-12-10T12:00',
      people: 3,
    };

    const { service, rooms, bookings, saveMock } = createMocks({
      existingBookings: [existingBooking],
    });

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

  it('create_overlappingConfirmedBookingDifferentRoom_deniesAndDoesNotSave', async () => {
    const otherRoomBooking = createBaseBooking({
      roomId: 'room-102',
      start: '2026-12-10T10:00',
      end: '2026-12-10T11:30',
    });

    const request: BookingRequest = {
      roomId: 'room-101',
      start: '2026-12-10T11:00',
      end: '2026-12-10T12:00',
      people: 3,
    };

    const { service, rooms, bookings, saveMock } = createMocks({
      existingBookings: [otherRoomBooking],
    });

    const result = await service.create(request, 'user-2');

    expect(rooms.findById).toHaveBeenCalledWith('room-101');
    expect(bookings.findAll).toHaveBeenCalledOnce();
    expect(saveMock).not.toHaveBeenCalled();
    expect(result.status).toBe(409);
    expect(result.body).toHaveProperty('code', 'BOOKING_CONFLICT');
  });

  it('create_overlappingCancelledBooking_savesBooking', async () => {
    const cancelledBooking = createBaseBooking({
      roomId: 'room-101',
      start: '2026-12-10T10:00',
      end: '2026-12-10T11:30',
      status: 'CANCELLED',
    });

    const request: BookingRequest = {
      roomId: 'room-101',
      start: '2026-12-10T11:00',
      end: '2026-12-10T12:00',
      people: 3,
    };

    const { service, bookings, saveMock } = createMocks({
      existingBookings: [cancelledBooking],
      nextId: 'booking-2',
    });

    const result = await service.create(request, 'user-2');

    expect(bookings.findAll).toHaveBeenCalledOnce();
    expect(saveMock).toHaveBeenCalledOnce();
    expect(result.status).toBe(201);
  });

  it('create_partialOverlap_requestWithinExisting_returns409', async () => {
    const existingBooking = createBaseBooking({
      roomId: 'room-101',
      start: '2026-12-10T10:00',
      end: '2026-12-10T11:30',
    });

    const request: BookingRequest = {
      roomId: 'room-101',
      start: '2026-12-10T10:30',
      end: '2026-12-10T11:00',
      people: 3,
    };

    const { service, saveMock } = createMocks({
      existingBookings: [existingBooking],
    });

    const result = await service.create(request, 'user-2');

    expect(saveMock).not.toHaveBeenCalled();
    expect(result.status).toBe(409);
    expect(result.body).toHaveProperty('code', 'BOOKING_CONFLICT');
  });

  it('create_partialOverlap_existingWithinRequest_returns409', async () => {
    const existingBooking = createBaseBooking({
      roomId: 'room-101',
      start: '2026-12-10T10:30',
      end: '2026-12-10T11:00',
    });

    const request: BookingRequest = {
      roomId: 'room-101',
      start: '2026-12-10T10:00',
      end: '2026-12-10T11:30',
      people: 3,
    };

    const { service, saveMock } = createMocks({
      existingBookings: [existingBooking],
    });

    const result = await service.create(request, 'user-2');

    expect(saveMock).not.toHaveBeenCalled();
    expect(result.status).toBe(409);
    expect(result.body).toHaveProperty('code', 'BOOKING_CONFLICT');
  });

  it('create_validNonOverlappingRequest_returns201AndSavesBooking', async () => {
    const existingBooking = createBaseBooking({
      roomId: 'room-101',
      start: '2026-12-10T09:00',
      end: '2026-12-10T10:00',
    });

    const request: BookingRequest = {
      roomId: 'room-101',
      start: '2026-12-10T13:00',
      end: '2026-12-10T14:00',
      people: 5,
    };

    const { service, rooms, bookings, saveMock } = createMocks({
      existingBookings: [existingBooking],
      now: '2026-12-02T14:11',
      nextId: 'booking-2',
    });

    const result = await service.create(request, 'user-2');

    expect(rooms.findById).toHaveBeenCalledWith('room-101');
    expect(bookings.findAll).toHaveBeenCalledOnce();
    expect(saveMock).toHaveBeenCalledOnce();
    expect(result).toEqual({
      status: 201,
      body: {
        id: 'booking-2',
        roomId: 'room-101',
        userId: 'user-2',
        start: '2026-12-10T13:00',
        end: '2026-12-10T14:00',
        people: 5,
        status: 'CONFIRMED',
        createdAt: '2026-12-02T14:11',
      },
    });
  });

  it('create_touchingBoundarySlots_returns201AndSavesBooking', async () => {
    const existingBooking = createBaseBooking({
      roomId: 'room-101',
      start: '2026-12-10T10:00',
      end: '2026-12-10T11:30',
    });

    // Case A: request.start === existing.end (11:30 === 11:30)
    const afterBoundaryRequest: BookingRequest = {
      roomId: 'room-101',
      start: '2026-12-10T11:30',
      end: '2026-12-10T12:30',
      people: 4,
    };

    const mocksAfter = createMocks({
      existingBookings: [existingBooking],
      nextId: 'booking-2',
    });
    const afterResult = await mocksAfter.service.create(afterBoundaryRequest, 'user-2');

    expect(afterResult.status).toBe(201);
    expect(mocksAfter.saveMock).toHaveBeenCalledOnce();

    // Case B: request.end === existing.start (10:00 === 10:00)
    const beforeBoundaryRequest: BookingRequest = {
      roomId: 'room-101',
      start: '2026-12-10T09:00',
      end: '2026-12-10T10:00',
      people: 4,
    };

    const mocksBefore = createMocks({
      existingBookings: [existingBooking],
      nextId: 'booking-3',
    });
    const beforeResult = await mocksBefore.service.create(beforeBoundaryRequest, 'user-2');

    expect(beforeResult.status).toBe(201);
    expect(mocksBefore.saveMock).toHaveBeenCalledOnce();
  });

  it('create_roomAndValidationGuardsTriggered_returns404Or422WithoutFindAllOrSave', async () => {
    // 1. Inactive room -> 404 ROOM_NOT_FOUND
    const inactiveRoomMocks = createMocks({
      room: createBaseRoom({ active: false }),
    });
    const inactiveResult = await inactiveRoomMocks.service.create(
      { roomId: 'room-101', start: '2026-12-10T10:00', end: '2026-12-10T11:00', people: 2 },
      'user-2'
    );
    expect(inactiveResult).toEqual({
      status: 404,
      body: { code: 'ROOM_NOT_FOUND', message: 'The room is not available' },
    });
    expect(inactiveRoomMocks.bookings.findAll).not.toHaveBeenCalled();
    expect(inactiveRoomMocks.saveMock).not.toHaveBeenCalled();

    // 2. Capacity overflow -> 422 INVALID_GROUP
    const capacityMocks = createMocks({
      room: createBaseRoom({ capacity: 4, active: true }),
    });
    const capacityResult = await capacityMocks.service.create(
      { roomId: 'room-101', start: '2026-12-10T10:00', end: '2026-12-10T11:00', people: 5 },
      'user-2'
    );
    expect(capacityResult).toEqual({
      status: 422,
      body: { code: 'INVALID_GROUP', message: 'Group exceeds room capacity' },
    });
    expect(capacityMocks.bookings.findAll).not.toHaveBeenCalled();
    expect(capacityMocks.saveMock).not.toHaveBeenCalled();

    // 3. Past / invalid time window -> 422 without reaching findAll or save
    const pastTimeMocks = createMocks({
      room: createBaseRoom({ capacity: 8, active: true }),
      now: '2026-12-10T12:00',
    });
    const pastTimeResult = await pastTimeMocks.service.create(
      { roomId: 'room-101', start: '2026-12-10T10:00', end: '2026-12-10T11:00', people: 2 },
      'user-2'
    );
    expect(pastTimeResult.status).toBe(422);
    expect(pastTimeMocks.bookings.findAll).not.toHaveBeenCalled();
    expect(pastTimeMocks.saveMock).not.toHaveBeenCalled();
  });
});