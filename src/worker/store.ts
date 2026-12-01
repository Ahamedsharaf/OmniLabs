import { emptySite, mediaAssetId, type CmsState, type Revision, type SiteDocument } from '../cms/model';
import { validateSite } from '../cms/validate';
import { HttpError, readJson, type Env } from './http';

type StateRow = {
  draft: string; revision: number; updated_at: string | null; published_at: string | null; dirty: number;
};

export async function state(env: Env): Promise<CmsState> {
  const row = await env.CMS_DB.prepare(
    'SELECT draft, revision, updated_at, published_at, draft <> COALESCE(published, ?) AS dirty FROM cms_state WHERE id = 1',
  ).bind(JSON.stringify(emptySite)).first<StateRow>();
  if (!row) throw new HttpError(503, 'The website database is still being configured.');
  return {
    draft: JSON.parse(row.draft) as SiteDocument, revision: row.revision,
    updatedAt: row.updated_at, publishedAt: row.published_at, hasDraftChanges: Boolean(row.dirty),
  };
}

export async function publishedRevision(env: Env) {
  return await env.CMS_DB.prepare('SELECT published_revision FROM cms_state WHERE id = 1')
    .first<number>('published_revision');
}

export async function publicContent(env: Env, preview: boolean, revision?: number) {
  const query = preview
    ? env.CMS_DB.prepare('SELECT draft AS content FROM cms_state WHERE id = 1')
    : env.CMS_DB.prepare('SELECT published AS content FROM cms_state WHERE id = 1 AND published_revision = ?').bind(revision);
  const row = await query.first<{ content: string | null }>();
  return row?.content ? JSON.parse(row.content) as SiteDocument : null;
}

export async function revisions(env: Env) {
  const rows = await env.CMS_DB.prepare(
    'SELECT id, created_at AS createdAt, label FROM cms_revision ORDER BY id DESC LIMIT 35',
  ).all<Revision>();
  return rows.results;
}

function revisionNumber(value: unknown) {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) throw new HttpError(400, 'Select a valid revision.');
  return value;
}

function confirmChange(changes: number | undefined) {
  if (changes !== 1) throw new HttpError(409, 'A newer draft is saved. Reload the editor before overwriting it.');
}

export async function saveDraft(request: Request, env: Env) {
  const body = await readJson(request);
  const document = JSON.stringify(validateSite(body.site));
  const result = await env.CMS_DB.prepare('UPDATE cms_state SET draft = ?, updated_at = ?, revision = revision + 1 WHERE id = 1 AND revision = ?')
    .bind(document, new Date().toISOString(), revisionNumber(body.revision)).run();
  confirmChange(result.meta.changes);
  return state(env);
}

function referencedImages(document: SiteDocument, origin: string) {
  const ids = new Set<string>();
  function visit(obj: unknown) {
    if (!obj || typeof obj !== 'object') return;
    if (Array.isArray(obj)) {
      obj.forEach(visit);
      return;
    }
    for (const [field, value] of Object.entries(obj)) {
      if ((field === 'src' || field === 'href') && typeof value === 'string') {
        const id = mediaAssetId(value, origin);
        if (id) ids.add(id);
      } else visit(value);
    }
  }
  visit(document);
  return [...ids];
}

export async function publish(request: Request, env: Env) {
  const body = await readJson(request, 4096);
  const expected = revisionNumber(body.revision);
  const now = new Date().toISOString();
  const label = typeof body.label === 'string' ? body.label.trim().slice(0, 120) : '';
  const snapshot = await env.CMS_DB.prepare('SELECT draft FROM cms_state WHERE id = 1 AND revision = ?')
    .bind(expected).first<{ draft: string }>();
  if (!snapshot) throw new HttpError(409, 'A newer draft is saved. Reload the editor before publishing.');
  const ids = referencedImages(JSON.parse(snapshot.draft) as SiteDocument, new URL(request.url).origin);
  const [, , update] = await env.CMS_DB.batch([
    env.CMS_DB.prepare(`UPDATE cms_media SET is_public = 1 WHERE is_public = 0 AND id IN (SELECT value FROM json_each(?))
      AND EXISTS (SELECT 1 FROM cms_state WHERE id = 1 AND revision = ?)`).bind(JSON.stringify(ids), expected),
    env.CMS_DB.prepare(`INSERT INTO cms_revision (id, snapshot, created_at, label)
      SELECT revision + 1, draft, ?, ? FROM cms_state WHERE id = 1 AND revision = ?`).bind(now, label || 'Website published', expected),
    env.CMS_DB.prepare(`UPDATE cms_state SET published = draft, published_at = ?, updated_at = ?, published_revision = revision + 1, revision = revision + 1
      WHERE id = 1 AND revision = ?`).bind(now, now, expected),
  ]);
  confirmChange(update.meta.changes);
  return state(env);
}

export async function restore(request: Request, env: Env) {
  const body = await readJson(request, 4096);
  const id = revisionNumber(body.id);
  const expected = revisionNumber(body.revision);
  const snapshot = await env.CMS_DB.prepare('SELECT snapshot FROM cms_revision WHERE id = ?').bind(id).first<{ snapshot: string }>();
  if (!snapshot) throw new HttpError(404, 'That revision could not be found.');
  const result = await env.CMS_DB.prepare('UPDATE cms_state SET draft = ?, updated_at = ?, revision = revision + 1 WHERE id = 1 AND revision = ?')
    .bind(snapshot.snapshot, new Date().toISOString(), expected).run();
  confirmChange(result.meta.changes);
  return state(env);
}
