import { validateBookingRequest, intervalsOverlap } from '../domain/booking.js';
import { blocksAvailability } from '../domain/cancellation.js';
import type { Booking, BookingRequest } from '../domain/types.js';
import type { BookingRepository, Clock, RoomRepository, ServiceResponse } from './ports.js';

/** Orchestrates validation and persistence. The domain functions remain pure. */
export class BookingService {
  constructor(
    private readonly rooms: RoomRepository,
    private readonly bookings: BookingRepository,
    private readonly clock: Clock
  ) {}

  
  async create(input: BookingRequest, userId: string): Promise<ServiceResponse<Booking>> {
    const room = await this.rooms.findById(input.roomId);
    if (!room || !room.active) {
      return { status: 404, body: { code: 'ROOM_NOT_FOUND', message: 'The room is not available' } };
    }
    const now = this.clock.nowIsoMinute();
    const problem = validateBookingRequest(input, now);
    if (problem) {
      return { status: 422, body: { code: problem.code, message: problem.message } };
    }
    if (input.people > room.capacity) {
      return { status: 422, body: { code: 'INVALID_GROUP', message: 'Group exceeds room capacity' } };
    }
    const existing = await this.bookings.findAll();
    if (existing.some(b => b.roomId === room.id && blocksAvailability(b) && intervalsOverlap(b, input))) {
      return { status: 409, body: { code: 'BOOKING_CONFLICT', message: 'Room is already reserved for this time.' } };
    }
    const booking: Booking = {
      id: this.bookings.nextId(),
      userId,
      roomId: room.id,
      start: input.start,
      end: input.end,
      people: input.people,
      status: 'CONFIRMED',
      createdAt: now
    };
    await this.bookings.save(booking);
    return { status: 201, body: booking };
  }
}
