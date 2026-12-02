/** Session 2 / S03 / RoomQueryService
 * TASK: Mock a confirmed overlapping booking; assert the room is excluded.
 */
import { test, expect } from 'vitest';
import { RoomQueryService } from '../../../../src/application/room-query-service.js';
import { makeMockDependencies, sampleBooking, sampleRoom } from '../../../support/service-fixtures.ts';

test('listAvailable_ConfirmedOverlap_ShouldExcludeOccupiedRoom', async () => {
  // ===== ARRANGE =====
  const { roomRepository, bookingRepository } = makeMockDependencies();

  const occupiedRoom = { ...sampleRoom, id: 'R101' };
  const freeRoom = { ...sampleRoom, id: 'R102' };

  roomRepository.findAll.mockResolvedValue([occupiedRoom, freeRoom]);
  bookingRepository.findAll.mockResolvedValue([
    {
      ...sampleBooking,
      id: 'BK-001',
      roomId: 'R101',
      status: 'CONFIRMED',
      start: '2027-03-18T11:00',
      end: '2027-03-18T12:00',
    },
  ]);

  const service = new RoomQueryService(roomRepository, bookingRepository);

  // ===== ACT =====
  // Requested period 11:30-12:30 overlaps BK-001 (11:00-12:00)
  const result = await service.listAvailable({
    period: { start: '2027-03-18T11:30', end: '2027-03-18T12:30' },
  });

  // ===== ASSERT =====
  // 1) Output: the occupied room is excluded, the free one remains
  expect(result.map(room => room.id)).toEqual(['R102']);
  expect(result.some(room => room.id === 'R101')).toBe(false);

  // 2) Dependency interactions: both repositories were queried once
  expect(roomRepository.findAll).toHaveBeenCalledTimes(1);
  expect(bookingRepository.findAll).toHaveBeenCalledTimes(1);
});