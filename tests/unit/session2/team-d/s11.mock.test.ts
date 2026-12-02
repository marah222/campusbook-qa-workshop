/** Session 2 / S11 / MyReservationsService
 * TASK: Mock mixed CONFIRMED/CANCELLED bookings; verify only CANCELLED
 * bookings belonging to the requested user are returned.
 * Arrange: makeMockDependencies() then mock findAll() responses.
 * Act: call the real listForUser('alice', 'CANCELLED').
 * Assert: IDs, status and findAll invocation.
 */
import { test, expect } from 'vitest';
import { MyReservationsService } from '../../../../src/application/my-reservations-service.js';
import { makeMockDependencies, sampleBooking } from '../../../support/service-fixtures.ts';

test.todo('listForUser_CancelledFilter_ShouldReturnCancelledOnly');
