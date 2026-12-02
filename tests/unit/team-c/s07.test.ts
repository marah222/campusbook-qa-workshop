/** S07: approved BR-C07 — ownership and CONFIRMED status only. */
import { describe, expect, test } from 'vitest';
import { canCancelBooking } from '../../../src/domain/cancellation.js';
import type { Booking } from '../../../src/domain/types.js';

const base: Booking = {
  id: 'BK-101', roomId: 'R102', userId: 'alice',
  start: '2027-03-18T10:00', end: '2027-03-18T11:00',
  people: 3, status: 'CONFIRMED', createdAt: '2027-03-18T08:00'
};

describe('canCancelBooking — BR-C07', () => {
  test('canCancelBooking_OwnerConfirmedBeforeStart_ShouldReturnTrue', () => {
    expect(canCancelBooking(base, 'alice')).toBe(true);
  });
  test('canCancelBooking_OwnerConfirmedAfterStart_ShouldReturnTrue', () => {
    const past = { ...base, start: '2024-01-01T10:00', end: '2024-01-01T11:00' };
    expect(canCancelBooking(past, 'alice')).toBe(true);
  });
  test('canCancelBooking_NonOwnerConfirmed_ShouldReturnFalse', () => {
    expect(canCancelBooking(base, 'bob')).toBe(false);
  });
  test('canCancelBooking_AlreadyCancelled_ShouldReturnFalse', () => {
    expect(canCancelBooking({ ...base, status: 'CANCELLED' }, 'alice')).toBe(false);
  });
});
