import { describe, expect, test, vi } from 'vitest';
import { CancellationService } from '../../../src/application/cancellation-service.js';
import type { BookingRepository } from '../../../src/application/ports.js';
import type { Booking } from '../../../src/domain/types.js';

const confirmed: Booking = {
  id: 'BK-101', roomId: 'R102', userId: 'alice',
  start: '2024-01-01T10:00', end: '2024-01-01T11:00',
  people: 3, status: 'CONFIRMED', createdAt: '2024-01-01T08:00'
};

describe('CancellationService — instructor model', () => {
  test('cancel_ConfirmedBookingOwnedByRequester_ShouldUpdateStatusOnce', async () => {
    const updateStatus = vi.fn(async () => {});
    const repository = {
      findById: vi.fn(async () => ({ ...confirmed })),
      updateStatus
    } as unknown as BookingRepository;
    const service = new CancellationService(repository);

    const result = await service.cancel('BK-101', 'alice');

    expect(result.status).toBe(200);
    expect(updateStatus).toHaveBeenCalledExactlyOnceWith('BK-101', 'CANCELLED');
  });

  test('cancel_AlreadyCancelledBooking_ShouldNotUpdateRepository', async () => {
    const updateStatus = vi.fn(async () => {});
    const repository = {
      findById: vi.fn(async () => ({ ...confirmed, status: 'CANCELLED' as const })),
      updateStatus
    } as unknown as BookingRepository;
    const service = new CancellationService(repository);

    const result = await service.cancel('BK-101', 'alice');

    expect(result.status).toBe(409);
    expect(updateStatus).not.toHaveBeenCalled();
  });

  test('cancel_OtherUsersBooking_ShouldReturnNotFoundWithoutWriting', async () => {
    const updateStatus = vi.fn(async () => {});
    const repository = {
      findById: vi.fn(async () => ({ ...confirmed })),
      updateStatus
    } as unknown as BookingRepository;

    const result = await new CancellationService(repository).cancel('BK-101', 'bob');

    expect(result.status).toBe(404);
    expect(updateStatus).not.toHaveBeenCalled();
  });
});
