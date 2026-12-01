import type { Media, MediaRecord } from '../cms/model';

export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !(options.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  const response = await fetch('/api/admin/' + path, { ...options, headers, credentials: 'same-origin', cache: 'no-store' });
  const data = await response.json().catch(() => null);
  if (!response.ok || data === null) {
    const message = data && typeof data === 'object' && 'error' in data && typeof data.error === 'string' ? data.error : undefined;
    throw new ApiError(response.status, message || 'The server could not complete that request.');
  }
  return data as T;
}

export function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong. Try again.';
}

const widths = [480, 960, 1600, 2400, 3840];
function encode(canvas: HTMLCanvasElement, quality: number) {
  return new Promise<Blob>((resolve, reject) => canvas.toBlob(blob => {
    if (!blob || blob.type !== 'image/webp') {
      reject(new Error('This browser could not encode the image. Try an up-to-date browser.'));
    } else resolve(blob);
  }, 'image/webp', quality));
}

export async function optimizeImage(file: File, progress: (message: string) => void) {
  if (file.size > 35 * 1024 * 1024) throw new Error('Choose an image smaller than 35 MB.');
  if (file.type === 'image/svg+xml' || !file.type.startsWith('image/')) {
    throw new Error('Choose a raster image such as JPEG, PNG, WebP, AVIF or GIF.');
  }
  const decoded = await createImageBitmap(file).catch(() => {
    throw new Error('This browser could not open that image. Choose a JPEG, PNG or WebP.');
  });
  try {
    const limit = Math.min(1, 3840 / Math.max(decoded.width, decoded.height));
    const width = Math.max(1, Math.round(decoded.width * limit));
    const height = Math.max(1, Math.round(decoded.height * limit));
    const sizes = Array.from(new Set([...widths.filter(size => size < width), width]));
    const form = new FormData();
    form.set('width', String(width));
    form.set('height', String(height));
    form.set('name', file.name);
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Image processing is unavailable in this browser.');
    for (const [index, size] of sizes.entries()) {
      progress(`Optimizing image ${index + 1} of ${sizes.length}…`);
      canvas.width = size;
      canvas.height = Math.max(1, Math.round(size * height / width));
      context.imageSmoothingQuality = 'high';
      context.drawImage(decoded, 0, 0, canvas.width, canvas.height);
      const blob = await encode(canvas, size >= 2400 ? 0.9 : 0.86);
      form.append('variant', blob, `${size}.webp`);
      form.append('size', String(size));
    }
    canvas.width = canvas.height = 1;
    return form;
  } finally {
    decoded.close();
  }
}

export function mediaReference(image: MediaRecord): Media {
  return { src: image.src, width: image.width, height: image.height, variants: image.variants };
}
