/** Session 2 / S07 / CancellationService
 * TASK: Mock confirmed owner; assert successful result and one updateStatus.
 * 1. Arrange: create fresh mock dependencies and override necessary responses.
 * 2. Act: call the real CancellationService method.
 * 3. Assert: output AND relevant dependency interactions.
 * Use `vi.fn().mockResolvedValue(...)` where necessary.
 * Replace `test.todo` with an executable test; do not edit the service.
 */
import { test, expect } from 'vitest';
import { CancellationService } from '../../../../src/application/cancellation-service.js';
import { makeMockDependencies, sampleBooking, sampleRoom } from '../../../support/service-fixtures.ts';

// `test`, `expect`, fixture and service imports are ready. Remove unused imports after implementation.
test.todo('cancel_OwnerConfirmedBooking_ShouldUpdateOnce');
