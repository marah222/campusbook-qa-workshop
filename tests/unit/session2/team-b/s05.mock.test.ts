/** Story S05: BookingService.create period rules (mocked repositories). */
import { describe, test, expect, vi, beforeEach } from 'vitest';
import { BookingService } from '../../../../src/application/booking-service.js';
import type { BookingRequest, Room } from '../../../../src/domain/types.js';
import type { BookingRepository, Clock, RoomRepository, ServiceError } from '../../../../src/application/ports.js';

const NOW = '2027-03-18T08:00';

const ACTIVE_ROOM: Room = {
  id: 'R101',
  name: 'Boardroom',
  capacity: 8,
  floor: 2,
  amenities: ['screen'],
  active: true,
  color: '#007ACC',
};

function buildRepositories() {
  const rooms: RoomRepository = {
    findAll: vi.fn().mockResolvedValue([]),
    findById: vi.fn().mockResolvedValue(ACTIVE_ROOM),
  };
  const bookings: BookingRepository = {
    findAll: vi.fn().mockResolvedValue([]),
    findById: vi.fn().mockResolvedValue(undefined),
    nextId: vi.fn().mockReturnValue('B-1'),
    save: vi.fn().mockResolvedValue(undefined),
    updateStatus: vi.fn().mockResolvedValue(undefined),
  };
  const clock: Clock = { nowIsoMinute: vi.fn().mockReturnValue(NOW) };
  return { rooms, bookings, clock };
}

function buildRequest(start: string, end: string, people = 2): BookingRequest {
  return { roomId: 'R101', start, end, people };
}

interface Case {
  scenario: string;
  start: string;
  end: string;
  people?: number;
  expectedStatus: 201 | 422;
  expectedBody?: ServiceError;
}

const periodCases: Case[] = [
  { scenario: 'validPeriod_60Minutes_success', start: '2027-03-18T09:00', end: '2027-03-18T10:00', expectedStatus: 201 },
  { scenario: 'minBoundary_30Minutes_success', start: '2027-03-18T09:00', end: '2027-03-18T09:30', expectedStatus: 201 },
  { scenario: 'maxBoundary_120Minutes_success', start: '2027-03-18T09:00', end: '2027-03-18T11:00', expectedStatus: 201 },
  { scenario: 'malformedTimestamp_reject', start: '2027-03-18T9:00', end: '2027-03-18T10:00', expectedStatus: 422, expectedBody: { code: 'INVALID_INTERVAL', message: 'Provide valid start and end times.' } },
  { scenario: 'endNotAfterStart_reject', start: '2027-03-18T10:00', end: '2027-03-18T09:00', expectedStatus: 422, expectedBody: { code: 'INVALID_INTERVAL', message: 'End time must be after start time.' } },
  { scenario: 'startNotInFuture_reject', start: '2027-03-18T07:00', end: '2027-03-18T08:00', expectedStatus: 422, expectedBody: { code: 'INVALID_INTERVAL', message: 'Reservations must be in the future.' } },
  { scenario: 'spansMultipleDays_reject', start: '2027-03-18T10:00', end: '2027-03-19T11:00', expectedStatus: 422, expectedBody: { code: 'INVALID_INTERVAL', message: 'A reservation must begin and end on the same day.' } },
  { scenario: 'durationBelow30Minutes_reject', start: '2027-03-18T09:00', end: '2027-03-18T09:29', expectedStatus: 422, expectedBody: { code: 'INVALID_INTERVAL', message: 'Duration must be 30 to 120 minutes.' } },
  { scenario: 'durationAbove120Minutes_reject', start: '2027-03-18T09:00', end: '2027-03-18T11:01', expectedStatus: 422, expectedBody: { code: 'INVALID_INTERVAL', message: 'Duration must be 30 to 120 minutes.' } },
  { scenario: 'startsBeforeOpeningHour_reject', start: '2027-03-18T08:30', end: '2027-03-18T09:30', expectedStatus: 422, expectedBody: { code: 'INVALID_INTERVAL', message: 'Bookings must fall between 09:00 and 18:00.' } },
  { scenario: 'endsAfterClosingHour_reject', start: '2027-03-18T17:30', end: '2027-03-18T18:30', expectedStatus: 422, expectedBody: { code: 'INVALID_INTERVAL', message: 'Bookings must fall between 09:00 and 18:00.' } },
];

describe('QA:BookingService.create period rules', () => {
  let repos: ReturnType<typeof buildRepositories>;
  let sut: BookingService;

  beforeEach(() => {
    vi.clearAllMocks();
    repos = buildRepositories();
    sut = new BookingService(repos.rooms, repos.bookings, repos.clock);
  });

  test.each(periodCases)('$scenario', async ({ start, end, people, expectedStatus, expectedBody }) => {
    // Act
    const result = await sut.create(buildRequest(start, end, people), 'user-1');

    // Assert
    expect(result.status).toBe(expectedStatus);
    if (result.status === 201) {
      expect(repos.bookings.save).toHaveBeenCalledTimes(1);
      expect(repos.bookings.save).toHaveBeenCalledWith(
        expect.objectContaining({ id: 'B-1', roomId: 'R101', userId: 'user-1', start, end, status: 'CONFIRMED' })
      );
    } else {
      expect(result).toEqual({ status: expectedStatus, body: expectedBody });
      expect(repos.bookings.save).not.toHaveBeenCalled();
    }
  });
});