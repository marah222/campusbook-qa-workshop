import { describe, test, expect, vi, beforeEach } from 'vitest';
import { MyReservationsService } from '../../../../src/application/my-reservations-service.js';
import * as reservationsDomain from '../../../../src/domain/reservations.js';
import type { BookingRepository } from '../../../../src/application/ports.js';
import type { Booking } from '../../../../src/domain/types.js';

function createMockBookingRepository(): BookingRepository {
  return {
    findAll: vi.fn(),
    findById: vi.fn(),
    nextId: vi.fn(),
    save: vi.fn(),
    updateStatus: vi.fn(),
  };
}

const sampleBookings: Booking[] = [
  {
    id: 'BK-10',
    roomId: 'R101',
    userId: 'alice',
    start: '2027-03-18T09:00',
    end: '2027-03-18T10:00',
    people: 2,
    status: 'CONFIRMED',
    createdAt: '2027-03-17T08:00:00.000Z',
  },
  {
    id: 'BK-20',
    roomId: 'R102',
    userId: 'bob',
    start: '2027-03-18T11:00',
    end: '2027-03-18T12:00',
    people: 1,
    status: 'CONFIRMED',
    createdAt: '2027-03-17T09:00:00.000Z',
  },
  {
    id: 'BK-30',
    roomId: 'R103',
    userId: 'alice',
    start: '2027-03-19T13:00',
    end: '2027-03-19T14:00',
    people: 3,
    status: 'CANCELLED',
    createdAt: '2027-03-18T12:00:00.000Z',
  },
];

describe('MyReservationsService - A user may read only their own reservations', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  test('readOwnReservations_listForUser_returnsOnlyUserBookingsSortedDesc', async () => {
    const mockRepo = createMockBookingRepository();
    vi.mocked(mockRepo.findAll).mockResolvedValue(sampleBookings);

    const aliceBookings = [sampleBookings[0], sampleBookings[2]];
    const ownedSpy = vi
      .spyOn(reservationsDomain, 'filterOwnedReservations')
      .mockReturnValue(aliceBookings);
    const statusSpy = vi.spyOn(reservationsDomain, 'filterByStatus');

    const service = new MyReservationsService(mockRepo);
    const result = await service.listForUser('alice');

    expect(mockRepo.findAll).toHaveBeenCalledTimes(1);
    expect(ownedSpy).toHaveBeenCalledWith(sampleBookings, 'alice');
    expect(statusSpy).not.toHaveBeenCalled();
    expect(result.map((booking) => booking.id)).toEqual(['BK-30', 'BK-10']);
    expect(result.every((booking) => booking.userId === 'alice')).toBe(true);
  });

 test('readOwnReservations_listForUser_returnsFilteredBookingsAsProvidedByDomain', async () => {
    const mockRepo = createMockBookingRepository();
    vi.mocked(mockRepo.findAll).mockResolvedValue(sampleBookings);

    const delegatedBookings = [sampleBookings[0], sampleBookings[1]];
    const ownedSpy = vi
      .spyOn(reservationsDomain, 'filterOwnedReservations')
      .mockReturnValue(delegatedBookings);

    const service = new MyReservationsService(mockRepo);
    const result = await service.listForUser('alice');

    expect(ownedSpy).toHaveBeenCalledWith(sampleBookings, 'alice');
    expect(result.map((booking) => booking.id)).toEqual(['BK-20', 'BK-10']);
  });
});