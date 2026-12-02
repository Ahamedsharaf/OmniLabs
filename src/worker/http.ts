import type config from '../../cloudflare.config';
import type { InferEnv, UnwrapConfig } from 'cf/config';

export type Env = InferEnv<UnwrapConfig<typeof config>['worker']> & { CMS_OWNER_SETUP_KEY?: string };

export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export function json(value: unknown, status = 200, extra: HeadersInit = {}) {
  const headers = new Headers(extra);
  headers.set('Cache-Control', 'no-store');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  return Response.json(value, { status, headers });
}

export async function readJson(request: Request, limit = 768 * 1024): Promise<Record<string, unknown>> {
  if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) {
    throw new HttpError(415, 'Send JSON for this request.');
  }
  const reader = request.body?.getReader();
  const decoder = new TextDecoder();
  if (!reader) throw new HttpError(400, 'The request body is empty.');
  let payload = '';
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel();
        throw new HttpError(413, 'This draft is too large. Shorten long text or use the media library.');
      }
      payload += decoder.decode(value, { stream: true });
    }
    const value: unknown = JSON.parse(payload + decoder.decode());
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid object');
    return value as Record<string, unknown>;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(400, 'The JSON body is invalid.');
  } finally {
    reader.releaseLock();
  }
}

export function requireOrigin(request: Request, message = 'Open the admin panel from the same website and try again.') {
  if (request.headers.get('Origin') !== new URL(request.url).origin) {
    throw new HttpError(403, message);
  }
}

export function privateResponse(response: Response, denyFrame = false) {
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', 'private, no-store');
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'same-origin');
  if (denyFrame) {
    headers.set('X-Frame-Options', 'DENY');
    headers.set('Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https: blob: data:; font-src 'self'; connect-src 'self'; frame-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
  } else {
    headers.set('X-Frame-Options', 'SAMEORIGIN');
    headers.set('Content-Security-Policy', "frame-ancestors 'self'; base-uri 'self'");
  }
  headers.delete('ETag');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
