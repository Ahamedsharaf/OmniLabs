import { mediaAssetId, type MediaRecord } from '../cms/model';
import { isAdmin } from './auth';
import { HttpError, type Env } from './http';

const limit = 25 * 1024 * 1024;

export async function uploadVideo(request: Request, env: Env) {
  const length = Number(request.headers.get('content-length') || 0);
  if (length > limit + 65536) throw new HttpError(413, 'Choose an MP4 smaller than 25 MB.');
  if (!request.headers.get('content-type')?.startsWith('multipart/form-data;') || !request.body) throw new HttpError(415, 'Choose an MP4 video.');
  const reader = request.body.getReader();
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let total = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > limit + 65536) { await reader.cancel(); throw new HttpError(413, 'Choose an MP4 smaller than 25 MB.'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  let form: FormData;
  try { form = await new Response(new Blob(chunks), { headers: { 'content-type': request.headers.get('content-type')! } }).formData(); }
  catch { throw new HttpError(400, 'The video could not be read.'); }
  const file = form.get('video');
  if (!(file instanceof File) || file.size < 12 || file.size > limit) throw new HttpError(400, 'Choose an MP4 smaller than 25 MB.');
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (new TextDecoder().decode(header.slice(4, 8)) !== 'ftyp') throw new HttpError(415, 'Choose a valid MP4 video.');
  const id = crypto.randomUUID();
  const key = `${id}/video.mp4`;
  const createdAt = new Date().toISOString();
  const entry: MediaRecord = { id, name: file.name.slice(0, 200) || 'Video', createdAt, src: `/media/${key}`, bytes: file.size };
  try {
    await env.CMS_MEDIA.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: 'video/mp4' } });
    await env.CMS_DB.prepare('INSERT INTO cms_media (id, record, created_at) VALUES (?, ?, ?)').bind(id, JSON.stringify(entry), createdAt).run();
  } catch (error) { await env.CMS_MEDIA.delete(key).catch(() => {}); throw error; }
  return entry;
}

export async function serveVideo(request: Request, path: string, env: Env) {
  const id = mediaAssetId(path, new URL(request.url).origin);
  if (!id) return new Response('Video not found', { status: 404 });
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  const entry = await env.CMS_DB.prepare('SELECT is_public FROM cms_media WHERE id = ?').bind(id).first<{ is_public: number }>();
  if (!entry || (!entry.is_public && !await isAdmin(request, env))) return new Response('Video not found', { status: 404, headers: { 'Cache-Control': 'private, no-store' } });
  const key = path.slice('/media/'.length);
  const info = await env.CMS_MEDIA.head(key);
  if (!info) return new Response('Video not found', { status: 404 });
  let start = 0, end = info.size - 1, partial = false;
  const range = request.headers.get('range');
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!match || (!match[1] && !match[2])) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${info.size}` } });
    if (!match[1]) { const suffix = Number(match[2]); start = Math.max(0, info.size - suffix); }
    else { start = Number(match[1]); if (match[2]) end = Math.min(Number(match[2]), end); }
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || start >= info.size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${info.size}` } });
    partial = true;
  }
  const headers = new Headers({ 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Content-Length': String(end - start + 1), 'Cache-Control': entry.is_public ? 'public, max-age=31536000, immutable' : 'private, no-store', 'X-Content-Type-Options': 'nosniff', 'ETag': info.httpEtag });
  if (partial) headers.set('Content-Range', `bytes ${start}-${end}/${info.size}`);
  if (request.method === 'HEAD') return new Response(null, { status: partial ? 206 : 200, headers });
  const object = await env.CMS_MEDIA.get(key, partial ? { range: { offset: start, length: end - start + 1 } } : undefined);
  if (!object) return new Response('Video not found', { status: 404 });
  return new Response(object.body, { status: partial ? 206 : 200, headers });
}
