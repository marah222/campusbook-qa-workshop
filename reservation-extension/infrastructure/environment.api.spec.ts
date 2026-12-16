import { test, expect } from '@playwright/test';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
test('Playwright can send HTTP requests without a browser', async ({ request }) => {
  const server = createServer((_req, res) => { res.writeHead(200); res.end('ready'); });
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  try {
    const { port } = server.address() as AddressInfo;
    const response = await request.get('http://127.0.0.1:' + port);
    expect(response.status()).toBe(200);
    expect(await response.text()).toBe('ready');
  } finally {
    await new Promise<void>((resolve, reject) => server.close(err => err ? reject(err) : resolve()));
  }
});
