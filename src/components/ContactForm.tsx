import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { siteConfig } from '../site/config';
import { inquiryServices } from '../site/inquiries';
import { RouteAction } from './RouteAction';

type Props = { screen?: string; embedded?: boolean };

export function ContactForm({ screen = 'home', embedded = false }: Props) {
  const id = useId();
  const preset = Object.hasOwn(inquiryServices, screen) ? screen : '';
  const [service, setService] = useState('');
  useEffect(() => setService(preset), [preset]);
  const attempt = useRef<string | null>(null);
  const pending = useRef(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    attempt.current ??= crypto.randomUUID();
    pending.current = true;
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, id: attempt.current }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json() as { received?: unknown; error?: unknown } | null;
      if (!response.ok || result?.received !== true) {
        setError(typeof result?.error === 'string' ? result.error : 'Your inquiry could not be sent. Please try again.');
        setStatus('error');
        return;
      }
      form.reset();
      setService(preset);
      attempt.current = null;
      setStatus('sent');
    } catch {
      setError('We couldn’t confirm your inquiry. Try sending again.');
      setStatus('error');
    } finally {
      pending.current = false;
    }
  }

  return <form className={`inquiry-form ${embedded ? 'inquiry-embedded' : ''}`} onSubmit={send} onInput={() => {
    attempt.current = null;
    if (status === 'sent' || status === 'error') setStatus('idle');
  }}>
    {!embedded && <div className="inquiry-head">
      <h2 id="contact-dialog-title">Send a project inquiry</h2>
      <p>Tell us what you’re working on and where you could use our help.</p>
      <RouteAction to="dismiss" className="circle-button inquiry-close" data-dialog-close aria-label="Close contact form">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
      </RouteAction>
    </div>}
    <fieldset className="inquiry-fields" disabled={status === 'sending'} aria-label="Project inquiry">
      <div className="inquiry-identity">
        <label htmlFor={`${id}-name`}>Name<input id={`${id}-name`} name="name" autoComplete="name" required maxLength={160} /></label>
        <label htmlFor={`${id}-email`}>Work email<input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      {embedded && <label htmlFor={`${id}-company`}>Company (optional)<input id={`${id}-company`} name="company" autoComplete="organization" maxLength={200} /></label>}
      <label htmlFor={`${id}-service`}>Service<select id={`${id}-service`} name="service" value={service} onChange={event => setService(event.target.value)}>
        <option value="">Help me choose</option>
        {Object.entries(inquiryServices).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </select></label>
      <label htmlFor={`${id}-budget`}>Budget (optional)<input id={`${id}-budget`} name="budget" placeholder="Range and currency" maxLength={100} /></label>
      <label htmlFor={`${id}-timeline`}>Timeline (optional)<input id={`${id}-timeline`} name="timeline" placeholder="Target date or timeframe" maxLength={100} /></label>
      <label className="inquiry-details" htmlFor={`${id}-details`}>Project details<textarea id={`${id}-details`} name="details" placeholder="What would you like to build or improve?" rows={4} required maxLength={4000} /></label>
      <div hidden><input name="website" tabIndex={-1} autoComplete="off" aria-label="Leave blank" /></div>
    </fieldset>
    <div className="inquiry-actions">
      <button type="submit" className="pill pill-dark" disabled={status === 'sending' || status === 'sent'}>{status === 'sending' ? 'Sending…' : 'Send inquiry'}</button>
      {siteConfig.contactEmail && <a className="booking-link" href={`mailto:${siteConfig.contactEmail}`}>Email us</a>}
    </div>
    {status === 'sent' && <p className="inquiry-status" role="status">Your inquiry was received. We’ll reply by email.</p>}
    {status === 'error' && <p className="inquiry-status" role="alert">{error}</p>}
  </form>;
}
