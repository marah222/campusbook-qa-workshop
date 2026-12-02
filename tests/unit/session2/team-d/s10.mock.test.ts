/** Session 2 / S10 / MyReservationsService
 * TASK: Mock Alice and Bob bookings; return only Alice's.
 * 1. Arrange: create fresh mock dependencies and override necessary responses.
 * 2. Act: call the real MyReservationsService method.
 * 3. Assert: output AND relevant dependency interactions.
 * Use `vi.fn().mockResolvedValue(...)` where necessary.
 * Replace `test.todo` with an executable test; do not edit the service.
 */
import { test, expect } from 'vitest';
import { MyReservationsService } from '../../../../src/application/my-reservations-service.js';
import { makeMockDependencies, sampleBooking, sampleRoom } from '../../../support/service-fixtures.ts';

// `test`, `expect`, fixture and service imports are ready. Remove unused imports after implementation.
test.todo('listForUser_OtherUsersBookings_ShouldExcludeThem');
