/** Session 2 / S08 / CancellationService
 * TASK: Mock cancelled booking; assert 409 and no updateStatus.
 * 1. Arrange: create fresh mock dependencies and override necessary responses.
 * 2. Act: call the real CancellationService method.
 * 3. Assert: output AND relevant dependency interactions.
 * Use `vi.fn().mockResolvedValue(...)` where necessary.
 * Replace `test.todo` with an executable test; do not edit the service.
 */
import { test, expect } from 'vitest';
import { CancellationService } from '../../../../src/application/cancellation-service.js';
import { makeMockDependencies, sampleBooking } from '../../../support/service-fixtures.ts';

test('cancel_AlreadyCancelledBooking_ShouldNotUpdate', async () => {
  // Arrange: fresh mock dependencies. The mock repository has no real state, so we script it:
  // 1st findById -> CONFIRMED booking, 2nd findById -> the same booking, now CANCELLED.
  const { bookingRepository } = makeMockDependencies();
  const confirmed = { ...sampleBooking, status: 'CONFIRMED' as const };
  const cancelled = { ...confirmed, status: 'CANCELLED' as const };
  bookingRepository.findById.mockResolvedValueOnce(confirmed).mockResolvedValueOnce(cancelled);
  bookingRepository.updateStatus.mockResolvedValue(undefined);
  const service = new CancellationService(bookingRepository);

  // Act 1: cancel the reservation for the first time.
  const first = await service.cancel(confirmed.id, confirmed.userId);

  // Assert 1: it succeeds and the status is updated exactly once.
  expect(first).toMatchObject({ status: 200, body: { id: confirmed.id, status: 'CANCELLED' } });
  expect(bookingRepository.updateStatus).toHaveBeenCalledTimes(1);
  expect(bookingRepository.updateStatus).toHaveBeenCalledWith(confirmed.id, 'CANCELLED');

  // Act 2: call cancel again on the now-cancelled reservation.
  const second = await service.cancel(confirmed.id, confirmed.userId);

  // Assert 2: 409 ALREADY_CANCELLED, and updateStatus was NOT called a second time.
  expect(second.status).toBe(409);
  expect(second.body).toMatchObject({ code: 'ALREADY_CANCELLED' });
  expect(bookingRepository.findById).toHaveBeenCalledTimes(2);
  expect(bookingRepository.updateStatus).toHaveBeenCalledTimes(1);
});