import { HttpError, json, readJson, type Env } from './http';

const cookie = '__Host-orsen-admin';
const eightHours = 60 * 60 * 8;
const encoder = new TextEncoder();
const hex = (value: Uint8Array) => Array.from(value, byte => byte.toString(16).padStart(2, '0')).join('');
const unhex = (value: string) => new Uint8Array(value.match(/.{2}/g)!.map(byte => parseInt(byte, 16)));
const timestamp = () => Math.floor(Date.now() / 1000);

function randomHex(length: number) {
  return hex(crypto.getRandomValues(new Uint8Array(length)));
}

async function sha(value: string) {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(value)));
}

function isEqual(left: Uint8Array, right: Uint8Array) {
  return left.byteLength === right.byteLength && (crypto.subtle as SubtleCrypto & { timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean }).timingSafeEqual(left, right);
}

async function passwordHash(password: string, salt: string) {
  const base = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({
    name: 'PBKDF2', salt: unhex(salt), iterations: 100000, hash: 'SHA-256',
  }, base, 256));
}

function requestToken(request: Request) {
  return request.headers.get('Cookie')?.split(';').map(part => part.trim())
    .find(part => part.startsWith(cookie + '='))?.slice(cookie.length + 1);
}

function sessionCookie(value: string, age: number) {
  return `${cookie}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`;
}

async function owner(env: Env) {
  return env.CMS_DB.prepare('SELECT email, salt, hash FROM cms_owner WHERE id = 1')
    .first<{ email: string; salt: string; hash: string }>();
}

export async function isAdmin(request: Request, env: Env) {
  const token = requestToken(request);
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return false;
  return Boolean(await env.CMS_DB.prepare('SELECT 1 AS valid FROM cms_session WHERE token_hash = ? AND expires_at > ?')
    .bind(hex(await sha(token)), timestamp()).first());
}

export async function authStatus(request: Request, env: Env) {
  const [configured, authenticated] = await Promise.all([owner(env), isAdmin(request, env)]);
  return json({
    authenticated,
    configured: Boolean(configured),
    setupReady: Boolean(env.CMS_OWNER_SETUP_KEY && env.CMS_OWNER_SETUP_KEY.length >= 32),
  });
}

async function limitAttempts(request: Request, env: Env, action: string) {
  const now = timestamp();
  const ip = request.headers.get('CF-Connecting-IP') || 'local';
  const key = hex(await sha(action + ':' + ip));
  const result = await env.CMS_DB.prepare(
    `INSERT INTO cms_attempt (bucket, attempts, expires_at) VALUES (?, 1, ?)
     ON CONFLICT(bucket) DO UPDATE SET
       attempts = CASE WHEN expires_at <= ? THEN 1 ELSE MIN(attempts + 1, 9) END,
       expires_at = CASE WHEN expires_at <= ? THEN excluded.expires_at ELSE expires_at END
     RETURNING attempts`,
  ).bind(key, now + 900, now, now).first<{ attempts: number }>();
  if (!result || result.attempts > 8) throw new HttpError(429, 'Too many attempts. Try again in 15 minutes.');
  if (result.attempts === 1) await env.CMS_DB.prepare('DELETE FROM cms_attempt WHERE expires_at <= ?').bind(now).run();
}

export async function signIn(request: Request, env: Env, setup = false) {
  const existing = await owner(env);
  if (setup && existing) throw new HttpError(409, 'An owner is already configured. Sign in instead.');
  if (!existing && (!setup || !env.CMS_OWNER_SETUP_KEY || env.CMS_OWNER_SETUP_KEY.length < 32)) {
    throw new HttpError(403, 'An owner must complete setup from Cloudflare first.');
  }
  await limitAttempts(request, env, setup ? 'setup' : 'login');
  const values = await readJson(request, 4096);
  const email = typeof values.email === 'string' ? values.email.trim().toLowerCase() : '';
  const password = typeof values.password === 'string' ? values.password : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length > 256) {
    throw new HttpError(400, 'Enter a valid email and password.');
  }
  if (setup) {
    if (password.length < 16) throw new HttpError(400, 'Use a password of at least 16 characters.');
    const key = typeof values.key === 'string' ? values.key : '';
    if (!isEqual(await sha(key), await sha(env.CMS_OWNER_SETUP_KEY!))) throw new HttpError(403, 'The setup key is incorrect.');
    const salt = randomHex(16);
    const hash = hex(await passwordHash(password, salt));
    const result = await env.CMS_DB.prepare('INSERT OR IGNORE INTO cms_owner (id, email, salt, hash) VALUES (1, ?, ?, ?)')
      .bind(email, salt, hash).run();
    if (result.meta.changes !== 1) throw new HttpError(409, 'An owner was just configured. Sign in with that account.');
  } else {
    const hash = await passwordHash(password, existing!.salt);
    if (!isEqual(hash, unhex(existing!.hash)) || email !== existing!.email) throw new HttpError(401, 'Email or password is incorrect.');
  }
  const token = randomHex(32);
  const now = timestamp();
  await env.CMS_DB.batch([
    env.CMS_DB.prepare('DELETE FROM cms_session WHERE expires_at <= ?').bind(now),
    env.CMS_DB.prepare('INSERT INTO cms_session (token_hash, expires_at) VALUES (?, ?)').bind(hex(await sha(token)), now + eightHours),
  ]);
  return json({ authenticated: true }, 200, { 'Set-Cookie': sessionCookie(token, eightHours) });
}

export async function signOut(request: Request, env: Env) {
  const token = requestToken(request);
  if (token && /^[0-9a-f]{64}$/.test(token)) {
    await env.CMS_DB.prepare('DELETE FROM cms_session WHERE token_hash = ?').bind(hex(await sha(token))).run();
  }
  return json({ authenticated: false }, 200, { 'Set-Cookie': sessionCookie('', 0) });
}
