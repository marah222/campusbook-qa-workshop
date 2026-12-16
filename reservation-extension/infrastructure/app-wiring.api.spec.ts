import { test, expect } from '@playwright/test';
import type { AddressInfo } from 'node:net';
import { openDatabase, initializeDatabase } from '../src/infrastructure/database.ts';
import { createDatabaseApp } from '../src/app.ts';
test('HTTP application connects to isolated database',async({request})=>{
 const db=openDatabase(':memory:');
 initializeDatabase(db);
 const server=createDatabaseApp(db);
 try {
  await new Promise<void>((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  const port=(server.address() as AddressInfo).port;
  const response=await request.get('http://127.0.0.1:'+port+'/api/v1/reservations/BK-101',{headers:{'x-demo-user':'alice'}});
  expect(response.status()).toBe(200);
  expect((await response.json()).id).toBe('BK-101');
 } finally {await new Promise<void>(resolve=>server.close(()=>resolve()));db.close();}
});
