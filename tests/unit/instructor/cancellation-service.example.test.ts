import { describe, expect, test, vi } from 'vitest';
import { CancellationService } from '../../../src/application/cancellation-service.js';
import type { BookingRepository } from '../../../src/application/ports.js';
import type { Booking, ReservationStatus } from '../../../src/domain/types.js';

const confirmed: Booking = {
  id: 'BK-101', roomId: 'R102', userId: 'alice',
  start: '2024-01-01T10:00', end: '2024-01-01T11:00',
  people: 3, status: 'CONFIRMED', createdAt: '2024-01-01T08:00'
};

// A fully typed test double: no unsafe `as unknown as` casting.
function fakeRepository(record: Booking) {
  return {
    findAll: vi.fn(async () => [record]),
    findById: vi.fn(async (_id: string) => record),
    nextId: vi.fn(() => 'BK-200'),
    save: vi.fn(async (_booking: Booking) => {}),
    updateStatus: vi.fn(async (_id: string, _status: ReservationStatus) => {})
  } satisfies BookingRepository;
}

describe('CancellationService — instructor model', () => {
  test('cancel_ConfirmedBookingOwnedByRequester_ShouldUpdateStatusOnce', async () => {
    const repository = fakeRepository({ ...confirmed });
    const service = new CancellationService(repository);

    const result = await service.cancel('BK-101', 'alice');

    expect(result.status).toBe(200);
    expect(repository.updateStatus).toHaveBeenCalledExactlyOnceWith('BK-101', 'CANCELLED');
  });

  test('cancel_AlreadyCancelledBooking_ShouldNotUpdateRepository', async () => {
    const repository = fakeRepository({ ...confirmed, status: 'CANCELLED' });
    const service = new CancellationService(repository);

    const result = await service.cancel('BK-101', 'alice');

    expect(result.status).toBe(409);
    expect(repository.updateStatus).not.toHaveBeenCalled();
  });

  test('cancel_OtherUsersBooking_ShouldReturnNotFoundWithoutWriting', async () => {
    const repository = fakeRepository({ ...confirmed });

    const result = await new CancellationService(repository).cancel('BK-101', 'bob');

    expect(result.status).toBe(404);
    expect(repository.updateStatus).not.toHaveBeenCalled();
  });
});
