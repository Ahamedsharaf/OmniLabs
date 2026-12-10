import { mediaAssetId, responsiveImageWidths, type MediaRecord } from '../cms/model';
import { isAdmin } from './auth';
import { HttpError, type Env } from './http';

const maxUpload = 25 * 1024 * 1024;

export async function listMedia(env: Env, offset: number) {
  const page = await env.CMS_DB.prepare(
    "SELECT record FROM cms_media WHERE json_extract(record, '$.src') NOT LIKE '%/video.mp4' ORDER BY created_at DESC, id DESC LIMIT 49 OFFSET ?",
  ).bind(offset).all<{ record: string }>();
  return {
    items: page.results.slice(0, 48).map(row => JSON.parse(row.record) as MediaRecord),
    next: page.results.length === 49 ? offset + 48 : null,
  };
}

function uint(value: FormDataEntryValue | null, max: number) {
  const number = typeof value === 'string' && /^[0-9]+$/.test(value) ? Number(value) : 0;
  return Number.isSafeInteger(number) && number > 0 && number <= max ? number : 0;
}

function webpSize(bytes: Uint8Array) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const header = new TextDecoder().decode(bytes.subarray(0, 16));
  if (bytes.byteLength < 30 || !header.startsWith('RIFF') || header.slice(8, 12) !== 'WEBP' ||
      view.getUint32(4, true) + 8 !== bytes.byteLength) return null;
  switch (header.slice(12)) {
    case 'VP8X':
      return [1 + (bytes[24] | bytes[25] << 8 | bytes[26] << 16), 1 + (bytes[27] | bytes[28] << 8 | bytes[29] << 16)];
    case 'VP8 ':
      if (bytes[23] !== 0x9d || bytes[24] !== 0x01 || bytes[25] !== 0x2a) return null;
      return [view.getUint16(26, true) & 0x3fff, view.getUint16(28, true) & 0x3fff];
    case 'VP8L':
      if (bytes[20] !== 0x2f) return null;
      return [1 + (view.getUint16(21, true) & 0x3fff), 1 + ((view.getUint32(21, true) >>> 14) & 0x3fff)];
    default:
      return null;
  }
}

export async function uploadMedia(request: Request, env: Env): Promise<MediaRecord> {
  const contentType = request.headers.get('Content-Type');
  const size = Number(request.headers.get('Content-Length') ?? 0);
  if (size > maxUpload) throw new HttpError(413, 'The optimized upload must be under 25 MB.');
  if (!contentType?.startsWith('multipart/form-data;') || !request.body) {
    throw new HttpError(415, 'Choose an image from the media library.');
  }
  let form: FormData;
  try {
    if (size > 0) {
      form = await request.formData();
    } else {
      const reader = request.body.getReader();
      const chunks: Uint8Array<ArrayBuffer>[] = [];
      let received = 0;
      try {
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          received += value.byteLength;
          if (received > maxUpload) {
            await reader.cancel();
            throw new HttpError(413, 'The optimized upload must be under 25 MB.');
          }
          chunks.push(value);
        }
      } finally {
        reader.releaseLock();
      }
      form = await new Response(new Blob(chunks), { headers: { 'Content-Type': contentType } }).formData();
    }
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(400, 'The image upload could not be read.');
  }
  const width = uint(form.get('width'), 3840);
  const height = uint(form.get('height'), 3840);
  const filename = form.get('name');
  const variants = form.getAll('variant');
  const sizeLabels = form.getAll('size').map(value => uint(value, 3840));
  if (!width || !height || typeof filename !== 'string' || !variants.length || variants.length > responsiveImageWidths.length
      || sizeLabels.length !== variants.length || sizeLabels.at(-1) !== width
      || new Set(sizeLabels).size !== sizeLabels.length || sizeLabels.some((n, i) => !n || i > 0 && n <= sizeLabels[i - 1])) {
    throw new HttpError(400, 'The image dimensions could not be verified.');
  }
  const prepared = await Promise.all(variants.map(async (file, index) => {
    if (!(file instanceof File) || file.type !== 'image/webp' || file.size > 10 * 1024 * 1024) {
      throw new HttpError(415, 'Use a valid optimized image under 10 MB per size.');
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    const actual = webpSize(bytes);
    const expected = sizeLabels[index];
    if (!actual || actual[0] !== expected || Math.abs(actual[1] - Math.round(expected * height / width)) > 2
        || actual[1] < 1 || actual[1] > 3840) throw new HttpError(400, 'An image size was malformed.');
    return { width: expected, bytes };
  }));
  const id = crypto.randomUUID();
  const keys = prepared.map(image => `${id}/${image.width}.webp`);
  const createdAt = new Date().toISOString();
  const entry: MediaRecord = {
    id, name: filename.trim().slice(0, 200) || 'Uploaded image',
    createdAt, width, height, src: '/media/' + keys.at(-1),
    bytes: prepared.reduce((total, image) => total + image.bytes.byteLength, 0),
    variants: prepared.map((image, index) => ({ src: '/media/' + keys[index], width: image.width })),
  };
  const writes = await Promise.allSettled(prepared.map((image, index) => env.CMS_MEDIA.put(keys[index], image.bytes, {
    httpMetadata: { contentType: 'image/webp', cacheControl: 'public, max-age=31536000, immutable' },
  })));
  try {
    for (const write of writes) if (write.status === 'rejected' || !write.value) throw new Error('Image storage write failed');
    await env.CMS_DB.prepare('INSERT INTO cms_media (id, record, created_at) VALUES (?, ?, ?)')
      .bind(id, JSON.stringify(entry), createdAt).run();
  } catch (error) {
    await env.CMS_MEDIA.delete(keys).catch(() => {});
    throw error;
  }
  return entry;
}

export async function serveMedia(request: Request, pathname: string, env: Env, context: ExecutionContext) {
  const origin = new URL(request.url).origin;
  const id = mediaAssetId(pathname, origin);
  if (!id) return new Response('Image not found', { status: 404 });
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const edgeCache = (caches as CacheStorage & { default: Cache }).default;
  const cacheKey = new Request(new URL(pathname, origin));
  if (request.method === 'GET') {
    const cached = await edgeCache.match(new Request(cacheKey, { headers: request.headers })).catch(() => undefined);
    if (cached) return cached;
  }
  const item = await env.CMS_DB.prepare('SELECT is_public FROM cms_media WHERE id = ?')
    .bind(id).first<{ is_public: number }>();
  if (!item || !item.is_public && !await isAdmin(request, env)) {
    return new Response('Image not found', { status: 404, headers: { 'Cache-Control': 'private, no-store' } });
  }
  const key = pathname.slice('/media/'.length);
  const object = request.method === 'HEAD' ? await env.CMS_MEDIA.head(key) : await env.CMS_MEDIA.get(key);
  if (!object) return new Response('Image not found', { status: 404 });
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set('Content-Type', 'image/webp');
  headers.set('Cache-Control', item.is_public ? 'public, max-age=31536000, immutable' : 'private, no-store');
  headers.set('Content-Length', String(object.size));
  headers.set('ETag', object.httpEtag);
  headers.set('X-Content-Type-Options', 'nosniff');
  if (request.headers.get('If-None-Match')?.split(/,\s*/).some(tag => tag === '*' || tag.replace(/^W\//, '') === object.httpEtag)) {
    headers.delete('Content-Length');
    return new Response(null, { status: 304, headers });
  }
  const body = 'body' in object && object.body instanceof ReadableStream ? object.body : null;
  const response = new Response(body, { headers });
  if (item.is_public && request.method === 'GET') context.waitUntil(edgeCache.put(cacheKey, response.clone()).catch(() => {}));
  return response;
}
