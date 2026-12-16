import { openDatabase, initializeDatabase } from '../../src/infrastructure/database.ts';
import { createExtensionService } from '../../src/application/create-service.ts';
import { FixedClock } from '../../src/application/ports.ts';
import { createDatabaseApp } from '../../src/app.ts';
import type { AddressInfo } from 'node:net';
export function createTestDatabase() {
 const db=openDatabase(':memory:');
 try {initializeDatabase(db);return db;} catch(e){db.close();throw e;}
}
export function createIntegrationFixture(now=Date.parse('2027-03-18T08:00:00.000Z')) {
 const db=createTestDatabase();
 return {db,service:createExtensionService(db,new FixedClock(now)),close:()=>db.close()};
}
export async function createApiFixture(now=Date.parse('2027-03-18T08:00:00.000Z')) {
 const db=createTestDatabase();
 const server=createDatabaseApp(db,new FixedClock(now));
 try {await new Promise<void>((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});}
 catch(e){db.close();throw e;}
 return {db,baseURL:'http://127.0.0.1:'+(server.address() as AddressInfo).port,
 close:async()=>{await new Promise<void>(resolve=>server.close(()=>resolve()));db.close();}};
}
