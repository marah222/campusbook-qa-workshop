import { test, expect } from '@playwright/test';
import { headersFor, resetScenario } from '../../support/api-fixtures.ts';

test('getRooms_ValidRequest_ShouldReturnVisibleRoomList', async ({ request }) => {
  const scope = 'instructor-room-list-example';
  await resetScenario(request, scope);

  const response = await request.get('/api/rooms', { headers: headersFor(scope) });

  expect(response.status()).toBe(200);
  const rooms: { id: string; active: boolean }[] = await response.json();
  expect(rooms.length).toBeGreaterThan(0);
  expect(rooms.every(room => room.active)).toBe(true);
});
