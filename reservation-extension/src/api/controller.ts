import type { IncomingMessage, ServerResponse } from 'node:http';
import type { ExtensionService } from '../application/extension-service.ts';
import { identity, identifier, extensionEnd, HttpError } from './validation.ts';
import { json, reservationJson, extensionJson, errorResponse } from './response.ts';
export async function handleRequest(req:IncomingMessage,res:ServerResponse,service:ExtensionService):Promise<void> {
  try {
    const path=(req.url ?? '').split('?')[0];
    const match=/^\/api\/v1\/reservations\/([^/]+)(\/extensions)?$/.exec(path);
    if (!match || !(req.method==='GET' || (req.method==='POST' && match[2]))) throw new HttpError(404,'NOT_FOUND');
    const user=identity(req);
    const id=identifier(match[1]);
    if(req.method==='POST') {
      const end=await extensionEnd(req);
      const result=service.extend(id,user,end);
      json(res,200,{reservation:reservationJson(result.reservation),extension:extensionJson(result.extension)});
    } else if(match[2]) json(res,200,service.getExtensions(id,user).map(extensionJson));
    else json(res,200,reservationJson(service.getReservation(id,user)));
  } catch(error) { if(!res.headersSent && !res.destroyed) errorResponse(res,error); else res.destroy(); }
}
