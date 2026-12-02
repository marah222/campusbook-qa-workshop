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
    if (options.minCapacity !== undefined) {
      visible = visible.filter(room => meetsCapacity(room.capacity, options.minCapacity!));
    }
    if (options.period) {
      const bookings = await this.bookings.findAll();
      visible = visible.filter(room => isRoomAvailable(room.id, options.period!, bookings));
    }
    return visible;
  }
}
