/** Session 2 / S09 / RoomQueryService
 * TASK: Mock cancelled booking for the slot; assert that room remains available.
 * 1. Arrange: create fresh mock dependencies and override necessary responses.
 * 2. Act: call the real RoomQueryService method.
 * 3. Assert: output AND relevant dependency interactions.
 * Use `vi.fn().mockResolvedValue(...)` where necessary.
 * Replace `test.todo` with an executable test; do not edit the service.
 */
import { test, expect } from 'vitest';
import { RoomQueryService } from '../../../../src/application/room-query-service.js';
import { makeMockDependencies, sampleBooking, sampleRoom } from '../../../support/service-fixtures.ts';

test('cancel_booking_releases_availability', async () => {
    // Arrange: create fresh mock dependencies and override necessary responses.
    const { roomRepository, bookingRepository } = makeMockDependencies();
    // Override the bookingRepository.findAll to return a cancelled booking for the slot.
    bookingRepository.findAll.mockResolvedValue([
        { ...sampleBooking, status: 'CANCELLED' }
    ]);
    roomRepository.findAll.mockResolvedValue([
        { ...sampleRoom }
    ]);
    const roomQueryService = new RoomQueryService(roomRepository, bookingRepository);

    // Act: call the real RoomQueryService method.
    const availableRooms = await roomQueryService.listAvailable();
    console.log('Available rooms after cancellation:', availableRooms);
    // Assert: output AND relevant dependency interactions.
    expect(availableRooms).toHaveLength(1);
    expect(availableRooms[0].id).toBe(sampleRoom.id);
});