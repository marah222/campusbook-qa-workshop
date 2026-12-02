/** Session 2 / S04 / BookingService
 * TASK: Supply valid room, empty bookings and fixed clock; inspect exact saved booking.
 * 1. Arrange: create fresh mock dependencies and override necessary responses.
 * 2. Act: call the real BookingService method.
 * 3. Assert: output AND relevant dependency interactions.
 * Use `vi.fn().mockResolvedValue(...)` where necessary.
 * Replace `test.todo` with an executable test; do not edit the service.
 */
import { test, expect } from 'vitest';
import { BookingService } from '../../../../src/application/booking-service.js';
import { makeMockDependencies, sampleBooking, sampleRoom } from '../../../support/service-fixtures.ts';

// `test`, `expect`, fixture and service imports are ready. Remove unused imports after implementation.
test.todo('create_ValidRequest_ShouldSaveBookingOnce');
