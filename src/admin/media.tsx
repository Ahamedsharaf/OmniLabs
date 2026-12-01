import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Media, MediaRecord } from '../cms/model';
import { safeLink } from '../cms/model';
import { api, errorMessage, mediaReference, optimizeImage } from './api';

type Page = { items: MediaRecord[]; next: number | null };
export type PickImage = (apply: (image: Media) => void) => void;

export function Dialog({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialog.current?.showModal(); }, []);
  return <dialog className="admin-dialog" ref={dialog} onCancel={event => { event.preventDefault(); onClose(); }}
    onClick={event => { if (event.target === event.currentTarget) onClose(); }} aria-label={title}>
    <div className="dialog-body">
      <div className="dialog-top"><h2>{title}</h2><button className="icon-button" type="button" aria-label="Close" onClick={onClose}>×</button></div>
      {children}
    </div>
  </dialog>;
}

export function MediaLibrary({ onPick }: { onPick?: (media: Media) => void }) {
  const [items, setItems] = useState<MediaRecord[]>([]);
  const [next, setNext] = useState<number | null>(null);
  const [busy, setBusy] = useState('Loading media…');
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    let active = true;
    void api<Page>('media').then(page => {
      if (active) { setItems(page.items); setNext(page.next); }
    }).catch(error => { if (active) setError(errorMessage(error)); })
      .finally(() => { if (active) setBusy(''); });
    return () => { active = false; };
  }, []);

  async function loadMore() {
    if (next === null) return;
    setBusy('Loading media…');
    setError('');
    try {
      const page = await api<Page>(`media?offset=${next}`);
      setItems(current => [...current, ...page.items.filter(item => !current.some(previous => previous.id === item.id))]);
      setNext(page.next);
    } catch (error) { setError(errorMessage(error)); }
    finally { setBusy(''); }
  }

  async function upload(file?: File) {
    if (!file || busy) return;
    setBusy('Opening image…');
    setError('');
    try {
      const body = await optimizeImage(file, setBusy);
      setBusy('Uploading responsive images…');
      const uploaded = await api<MediaRecord>('media', { method: 'POST', body });
      setItems(current => [uploaded, ...current]);
      if (onPick) onPick(mediaReference(uploaded));
    } catch (error) { setError(errorMessage(error)); }
    finally { setBusy(''); }
  }

  const displayed = items.filter(item => item.name.toLowerCase().includes(query.toLowerCase()));
  return <div className="media-library">
    <div className="media-tools">
      <input aria-label="Search media" type="search" placeholder="Search uploaded images" value={query} onChange={event => setQuery(event.target.value)} />
      <button className="primary" type="button" disabled={!!busy} onClick={() => input.current?.click()}>Upload image</button>
      <input ref={input} type="file" accept="image/*" hidden onChange={event => {
        const file = event.target.files?.[0];
        event.target.value = '';
        void upload(file);
      }} />
    </div>
    <div className={`upload-zone${dragging ? ' is-dragging' : ''}`}
      onDragOver={event => { event.preventDefault(); if (!busy) setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={event => { event.preventDefault(); setDragging(false); void upload(event.dataTransfer.files[0]); }}>
      <strong>{busy || 'Drop an image here'}</strong>
      {!busy && <span>Responsive WebP sizes are created automatically.</span>}
    </div>
    {error && <p className="error" role="alert">{error}</p>}
    {displayed.length ? <div className="media-grid">
      {displayed.map(item => <button type="button" className="media-tile" key={item.id} onClick={() => {
        if (onPick) onPick(mediaReference(item));
        else void navigator.clipboard.writeText(new URL(item.src, location.origin).href)
          .then(() => setCopied(item.id)).catch(() => setError('The browser could not copy this URL.'));
      }}>
        <img src={item.variants?.[0]?.src || item.src} alt="" loading="lazy" decoding="async" />
        <span><strong>{item.name}</strong><small>{copied === item.id ? 'URL copied' : `${item.width} × ${item.height}`}</small></span>
      </button>)}
    </div> : !busy && <p className="subtle">{query ? 'No loaded images match that search.' : 'Uploaded images will appear here.'}</p>}
    {next !== null && <button type="button" disabled={!!busy} onClick={() => void loadMore()}>Load more</button>}
  </div>;
}

export function ImageControl({ label = 'Image', value, fallback, onChange, onPick }:
  { label?: string; value?: Media; fallback?: string; onChange: (image?: Media) => void; onPick: PickImage }) {
  const [manual, setManual] = useState(false);
  const source = value?.src || fallback;
  return <div className="image-control">
    <div className="field-title">{label}</div>
    {source && <img src={value?.variants?.[0]?.src || source} alt="" loading="lazy" decoding="async" />}
    <div className="inline-actions">
      <button type="button" onClick={() => onPick(onChange)}>{source ? 'Replace image' : 'Choose image'}</button>
      <button type="button" onClick={() => setManual(current => !current)}>Image URL</button>
      {value && <button type="button" onClick={() => onChange(undefined)}>Reset</button>}
    </div>
    {manual && <label>Image URL <input type="text" defaultValue={value?.src ?? fallback ?? ''} placeholder="https://…"
      onBlur={event => {
        const src = event.target.value.trim();
        if (!src) { onChange(undefined); return; }
        if (safeLink(src, true)) onChange({ src });
        else event.target.setCustomValidity('Enter an HTTPS image URL or a path on this website.');
        event.target.reportValidity();
      }} onInput={event => event.currentTarget.setCustomValidity('')}
      onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur(); }} /></label>}
  </div>;
}
