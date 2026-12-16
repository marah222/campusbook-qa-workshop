import { createServer } from 'node:http';
import type { DatabaseSync } from 'node:sqlite';
import type { Clock } from './application/ports.ts';
import { createExtensionService } from './application/create-service.ts';
import { handleRequest } from './api/controller.ts';
import type { ExtensionService } from './application/extension-service.ts';
export function createApp(service:ExtensionService) {
  return createServer((req,res)=>{ void handleRequest(req,res,service); });
}
export function createDatabaseApp(db:DatabaseSync,clock?:Clock) {
  return createApp(createExtensionService(db,clock));
}
