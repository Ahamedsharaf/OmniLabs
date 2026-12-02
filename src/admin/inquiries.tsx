import { useEffect, useState } from 'react';
import { inquiryServices, type InquiryPage } from '../site/inquiries';
import { api, errorMessage } from './api';

export function InquiryInbox() {
  const [cursor, setCursor] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [page, setPage] = useState<InquiryPage | null>(null);
  const [problem, setProblem] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setPage(null);
    setProblem('');
    const query = cursor ? '?' + new URLSearchParams({ after: cursor }) : '';
    void api<InquiryPage>('inquiries' + query, { signal: controller.signal }).then(result => {
      if (!controller.signal.aborted) setPage(result);
    }).catch(error => {
      if (!controller.signal.aborted) setProblem(errorMessage(error));
    });
    return () => controller.abort();
  }, [cursor, refresh]);

  return <section className="wide-panel">
    <div className="section-header">
      <h1>Inquiries</h1>
      <button type="button" onClick={() => { setCursor(null); setRefresh(count => count + 1); }}>Refresh inbox</button>
    </div>
    {problem && <p role="alert">{problem}</p>}
    {!page && !problem && <p role="status">Loading inquiries…</p>}
    {page?.items.length === 0 && <p className="subtle">No inquiries on this page yet.</p>}
    {page?.items.map(item => (
      <article className="entry-card inquiry-inbox-entry" key={item.id}>
        <h2>{item.name}</h2>
        <p className="subtle"><time dateTime={item.createdAt}>{new Date(item.createdAt).toLocaleString()}</time>
          {item.company && <> · {item.company}</>}</p>
        <p><a href={'mailto:' + encodeURIComponent(item.email)}>{item.email}</a></p>
        <dl>
          <div><dt>Service</dt><dd>{inquiryServices[item.service as keyof typeof inquiryServices] || 'To discuss'}</dd></div>
          {item.budget && <div><dt>Budget</dt><dd>{item.budget}</dd></div>}
          {item.timeline && <div><dt>Timeline</dt><dd>{item.timeline}</dd></div>}
        </dl>
        <p className="inquiry-inbox-message">{item.details}</p>
      </article>
    ))}
    {page?.next && <button type="button" onClick={() => setCursor(page.next)}>Older inquiries</button>}
  </section>;
}
