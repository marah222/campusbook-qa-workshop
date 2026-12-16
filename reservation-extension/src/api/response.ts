import type { ServerResponse } from 'node:http';
import { ExtensionError, type Reservation, type ExtensionRecord, type ExtensionErrorCode } from '../domain/reservation.ts';
import { HttpError } from './validation.ts';
const statuses: Record<ExtensionErrorCode,number> = {
  RESERVATION_NOT_FOUND:404, NOT_RESERVATION_OWNER:403, INVALID_RESERVATION_STATUS:409,
  RESERVATION_EXPIRED:409, INVALID_EXTENSION_TIME:422, MAX_DURATION_EXCEEDED:422,
  OUTSIDE_OPERATING_HOURS:422, RESERVATION_CONFLICT:409, PERSISTENCE_ERROR:500
};
const iso = (value:number) => new Date(value).toISOString();
export function reservationJson(r:Reservation) {
  return {...r,startTime:iso(r.startTime),endTime:iso(r.endTime),createdAt:iso(r.createdAt)};
}
export function extensionJson(e:ExtensionRecord) {
  return {...e,previousEndTime:iso(e.previousEndTime),newEndTime:iso(e.newEndTime),extendedAt:iso(e.extendedAt)};
}
export function json(res:ServerResponse,status:number,body:unknown):void {
  const data=JSON.stringify(body);
  res.writeHead(status,{'content-type':'application/json; charset=utf-8','content-length':Buffer.byteLength(data)});
  res.end(data);
}
export function errorResponse(res:ServerResponse,error:unknown):void {
  const code=error instanceof HttpError || error instanceof ExtensionError ? error.code : 'INTERNAL_ERROR';
  const status=error instanceof HttpError ? error.status : error instanceof ExtensionError ? statuses[error.code] : 500;
  json(res,status,{code,message:code.toLowerCase().replaceAll('_',' ')});
}
