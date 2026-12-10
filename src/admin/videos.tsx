import { useState, type ChangeEvent } from 'react';
import { portfolioVideoData } from '../site/portfolio-videos.mjs';
import type { MediaRecord, PortfolioVideo, SiteDocument } from '../cms/model';
import { api, errorMessage } from './api';

const categories = portfolioVideoData as { id: PortfolioVideo['category']; title: string; items: { id: string; title: string }[] }[];
export const defaultPortfolioVideos: PortfolioVideo[] = categories.flatMap(category => category.items.map(item => ({
  id: item.id, title: item.title, category: category.id,
  src: `https://sharaf.bond/media/${item.id}?v=web-v1`,
  poster: `https://sharaf.bond/media/${item.id}?poster=web-v1`,
})));

type Props = { site: SiteDocument; change: (fn: (site: SiteDocument) => SiteDocument) => void };
export function VideoManager({ site, change }: Props) {
  const [category, setCategory] = useState<PortfolioVideo['category']>('commercial');
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const items = site.portfolioVideos ?? defaultPortfolioVideos;
  function update(fn: (items: PortfolioVideo[]) => PortfolioVideo[]) {
    change(current => ({ ...current, portfolioVideos: fn(current.portfolioVideos ?? defaultPortfolioVideos) }));
  }
  function edit(id: string, changes: Partial<PortfolioVideo>) { update(list => list.map(item => item.id === id ? { ...item, ...changes } : item)); }
  function remove(item: PortfolioVideo) {
    if (window.confirm(`Remove “${item.title}” from the draft portfolio?`)) update(list => list.filter(video => video.id !== item.id));
  }
  function move(id: string, direction: number) {
    update(list => {
      const index = list.findIndex(item => item.id === id);
      const same = list.map((item, position) => ({ item, position })).filter(row => row.item.category === list[index]?.category);
      const next = same.findIndex(row => row.position === index) + direction;
      if (index < 0 || next < 0 || next >= same.length) return list;
      const target = same[next].position, result = [...list];
      [result[index], result[target]] = [result[target], result[index]];
      return result;
    });
  }
  function addLink() {
    const trimmed = url.trim();
    if (!/^https:\/\//i.test(trimmed) && !(trimmed.startsWith('/') && !trimmed.startsWith('//'))) { setMessage('Enter a direct HTTPS video link or a site video path.'); return; }
    update(list => [...list, { id: crypto.randomUUID(), title: title.trim() || 'Portfolio video', category, src: trimmed }]);
    setUrl(''); setTitle(''); setMessage('Video added to the draft. Select Publish to make it live.');
  }
  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget, file = input.files?.[0];
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) { setMessage('Choose an MP4 smaller than 25 MB.'); input.value = ''; return; }
    setBusy(true); setMessage('Uploading video…');
    try {
      const form = new FormData(); form.append('video', file);
      const result = await api<MediaRecord>('video', { method: 'POST', body: form });
      update(list => [...list, { id: result.id, title: title.trim() || file.name.replace(/\.mp4$/i, '') || 'Portfolio video', category, src: result.src }]);
      setTitle(''); setMessage('Video added to the draft. Select Publish to make it live.');
    } catch (error) { setMessage(errorMessage(error)); }
    finally { setBusy(false); input.value = ''; }
  }
  return <section className="wide-panel video-manager">
    <div className="section-header"><div><h1>Video portfolio</h1><p className="subtle">Add, edit, reorder or remove videos. Changes appear on the website after you publish.</p></div></div>
    <div className="video-add">
      <h2>Add a video</h2>
      <div className="video-add-fields">
        <label>Category<select value={category} onChange={e => setCategory(e.target.value as PortfolioVideo['category'])}>{categories.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select></label>
        <label>Video label <span className="subtle">(admin only)</span><input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Product campaign" maxLength={160} /></label>
        <label>Direct video link<input type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://…/video.mp4" /></label>
      </div>
      <div className="video-add-actions"><button type="button" onClick={addLink} disabled={busy || !url.trim()}>Add video link</button><label className="video-upload">{busy ? 'Uploading…' : 'Upload MP4'}<input type="file" accept="video/mp4,.mp4" disabled={busy} onChange={upload} /></label><span className="subtle">MP4 up to 25 MB</span></div>
      {message && <p role="status" className="subtle">{message}</p>}
    </div>
    {categories.map(group => {
      const videos = items.filter(item => item.category === group.id);
      return <section className="video-group" key={group.id}><h2>{group.title} <span>{videos.length}</span></h2>
        {!videos.length && <p className="subtle">No videos in this category yet.</p>}
        {videos.map((item, index) => <details className="video-row" key={item.id}><summary><span className="video-number">{String(index + 1).padStart(2, '0')}</span><strong>{item.title}</strong><span className="subtle">Edit video</span></summary>
          <div className="video-fields"><label>Label (admin only)<input value={item.title} maxLength={160} onChange={e => edit(item.id, { title: e.target.value })} /></label>
          <label>Category<select value={item.category} onChange={e => edit(item.id, { category: e.target.value as PortfolioVideo['category'] })}>{categories.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select></label>
          <label>Video link<input value={item.src} onChange={e => edit(item.id, { src: e.target.value })} /></label>
          <label>Cover image link (optional)<input value={item.poster ?? ''} onChange={e => edit(item.id, { poster: e.target.value || undefined })} placeholder="https://…/image.jpg" /></label></div>
          <div className="video-row-actions"><button type="button" onClick={() => move(item.id, -1)} disabled={index === 0}>Move up</button><button type="button" onClick={() => move(item.id, 1)} disabled={index === videos.length - 1}>Move down</button><button type="button" className="danger-link" onClick={() => remove(item)}>Remove video</button></div>
        </details>)}
      </section>;
    })}
  </section>;
}
