import { expect, test } from 'vitest';
import { BookingService } from '../../../../src/application/booking-service.js';
import { makeMockDependencies, sampleRoom } from '../../../support/service-fixtures.ts';

test('create_ValidRequest_ShouldSaveBookingOnce', async () => {
  const { roomRepository, bookingRepository, clock } = makeMockDependencies();

  roomRepository.findById.mockResolvedValue(sampleRoom);
  bookingRepository.findAll.mockResolvedValue([]);

  const service = new BookingService(roomRepository, bookingRepository, clock);

  const validInput = {
    roomId: 'R101',
    start: '2027-03-18T11:00',
    end: '2027-03-18T12:00',
    people: 1
  };

  const result = await service.create(validInput, 'alice');

  expect(result.status).toBe(201);
  expect(result.body).toMatchObject({
    status: 'CONFIRMED',
    userId: 'alice',
    roomId: 'R101'
  });

  expect(bookingRepository.save).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({
      roomId: 'R101',
      userId: 'alice',
      start: '2027-03-18T11:00',
      end: '2027-03-18T12:00',
      people: 1,
      status: 'CONFIRMED'
    })
  );
});