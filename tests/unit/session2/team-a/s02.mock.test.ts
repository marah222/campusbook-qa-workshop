/** Session 2 / S02 / RoomQueryService
 * TASK: Mock capacity-4 room; query with minCapacity:4 and expect it to remain.
 * 1. Arrange: create fresh mock dependencies and override necessary responses.
 * 2. Act: call the real RoomQueryService method.
 * 3. Assert: output AND relevant dependency interactions.
 * Use `vi.fn().mockResolvedValue(...)` where necessary.
 * Replace `test.todo` with an executable test; do not edit the service.
 */
import { test, expect } from 'vitest';
import { RoomQueryService } from '../../../../src/application/room-query-service.js';
import { makeMockDependencies, sampleBooking, sampleRoom } from '../../../support/service-fixtures.ts';

// `test`, `expect`, fixture and service imports are ready. Remove unused imports after implementation.
test.todo('listAvailable_ExactCapacity_ShouldIncludeMatchingRoom');
