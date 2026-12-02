import { inquiryServices, type Inquiry, type InquiryPage } from '../site/inquiries';
import { HttpError, json, readJson, requireOrigin, type Env } from './http';

const inquiryId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const pageSize = 25;

export async function submitInquiry(request: Request, env: Env) {
  if (request.method !== 'POST') throw new HttpError(405, 'Use the contact form to send an inquiry.');
  requireOrigin(request, 'Open the contact form on this website and try again.');
  const body = await readJson(request, 24 * 1024);
  if (body.website) return json({ received: true }, 202);

  function field(key: string, label: string, max: number, required = false) {
    const value = body[key];
    const text = typeof value === 'string' ? value.trim() : '';
    if (text.length > max || (required && !text)) {
      throw new HttpError(422, `Check the ${label} field and try again.`);
    }
    return text;
  }

  const id = field('id', 'submission', 36, true);
  const name = field('name', 'name', 160, true);
  const email = field('email', 'email address', 254, true);
  const company = field('company', 'company', 200);
  const service = field('service', 'service', 30);
  const budget = field('budget', 'budget', 100);
  const timeline = field('timeline', 'timeline', 100);
  const details = field('details', 'project details', 4000, true);
  if (!inquiryId.test(id)) throw new HttpError(422, 'Reload the form and try again.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(422, 'Enter a valid email address.');
  if (service && !Object.hasOwn(inquiryServices, service)) throw new HttpError(422, 'Choose a service from the list.');

  await env.CMS_DB.prepare(`
    INSERT INTO site_inquiry (id, created_at, name, email, company, service, budget, timeline, details)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO NOTHING
  `).bind(id, new Date().toISOString(), name, email, company, service, budget, timeline, details).run();

  return json({ received: true }, 202);
}

export async function listInquiries(env: Env, cursor: string | null): Promise<InquiryPage> {
  const select = 'SELECT id, created_at AS createdAt, name, email, company, service, budget, timeline, details FROM site_inquiry';
  const order = ' ORDER BY created_at DESC, id DESC LIMIT ?';
  let query = env.CMS_DB.prepare(select + order).bind(pageSize + 1);
  if (cursor) {
    const [createdAt, id, extra] = cursor.split('|');
    if (extra !== undefined || !inquiryId.test(id) || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(createdAt)) {
      throw new HttpError(400, 'That inbox page is unavailable.');
    }
    query = env.CMS_DB.prepare(select + ' WHERE (created_at, id) < (?, ?)' + order).bind(createdAt, id, pageSize + 1);
  }
  const { results } = await query.all<Inquiry>();
  const items = results.slice(0, pageSize);
  const last = items.at(-1);
  return { items, next: results.length > pageSize && last ? `${last.createdAt}|${last.id}` : null };
}
