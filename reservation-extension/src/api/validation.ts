import type { IncomingMessage } from 'node:http';
export class HttpError extends Error {
  readonly status: number;
  readonly code: string;
  constructor(status: number, code: string) { super(code); this.status = status; this.code = code; }
}
export function identity(req: IncomingMessage): string {
  const value = req.headers['x-demo-user'];
  if (value !== 'alice' && value !== 'bob') throw new HttpError(401,'UNAUTHORIZED');
  return value;
}
export function identifier(value: string): string {
  let decoded: string;
  try { decoded = decodeURIComponent(value); } catch { throw new HttpError(400,'INVALID_REQUEST'); }
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(decoded)) throw new HttpError(400,'INVALID_REQUEST');
  return decoded;
}
export async function extensionEnd(req: IncomingMessage): Promise<number> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += bytes.length;
    if (size <= 100000) chunks.push(bytes);
  }
  if (size > 100000) throw new HttpError(413,'BODY_TOO_LARGE');
  if (!/^application\/json(?:\s*;\s*charset\s*=\s*"?[A-Za-z0-9_-]+"?)?\s*$/i.test(req.headers['content-type'] ?? '')) throw new HttpError(415,'UNSUPPORTED_MEDIA_TYPE');
  let body: unknown;
  try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { throw new HttpError(400,'INVALID_REQUEST'); }
  if (!body || typeof body !== 'object' || Array.isArray(body) || Object.keys(body).length !== 1 || !('newEndTime' in body)) throw new HttpError(400,'INVALID_REQUEST');
  const value = body.newEndTime;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) throw new HttpError(400,'INVALID_REQUEST');
  const timestamp = Date.parse(value);
  if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString() !== value) throw new HttpError(400,'INVALID_REQUEST');
  return timestamp;
}
