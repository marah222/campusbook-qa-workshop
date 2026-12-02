import { getVisibleRooms, meetsCapacity, isRoomAvailable } from '../domain/rooms.js';
import type { Period, Room } from '../domain/types.js';
import type { BookingRepository, RoomRepository } from './ports.js';

export class RoomQueryService {
  constructor(
    private readonly rooms: RoomRepository,
    private readonly bookings: BookingRepository
  ) {}

  async listAvailable(options: { minCapacity?: number; period?: Period } = {}): Promise<Room[]> {
    let visible = getVisibleRooms(await this.rooms.findAll());
    const minCapacity = options.minCapacity;
    if (minCapacity !== undefined) {
      visible = visible.filter(room => meetsCapacity(room.capacity, minCapacity));
    }
    const period = options.period;
    if (period) {
      const bookings = await this.bookings.findAll();
      visible = visible.filter(room => isRoomAvailable(room.id, period, bookings));
    }
    return visible;
  }
}
