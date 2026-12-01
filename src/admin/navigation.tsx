import { useState } from 'react';
import type { NavigationLink } from '../cms/model';
import { moveItem } from './blocks';
import type { PageOption } from './visual';

export function NavigationEditor({ links, pages, onChange }: {
  links: NavigationLink[];
  pages: PageOption[];
  onChange: (links: NavigationLink[]) => void;
}) {
  const [dragging, setDragging] = useState<string | null>(null);
  return <section className="wide-panel">
    <div className="section-header"><div><h1>Navigation</h1>
      <p className="subtle">Add links to the header’s More menu or the Company column in the footer.</p></div>
      <button type="button" className="primary" disabled={links.length >= 30} onClick={() => onChange([...links, {
        id: crypto.randomUUID(), placement: 'footer', label: '', href: '',
      }])}>+ Add link</button>
    </div>
    {!links.length && <p className="subtle">Add a link to a page, project, article, or external website.</p>}
    <datalist id="studio-website-pages">{pages.map(page => <option key={page.path} value={page.path}>{page.title}</option>)}</datalist>
    {links.map((link, index) => {
      const patch = (changes: Partial<NavigationLink>) => onChange(links.map(item => item.id === link.id ? { ...link, ...changes } : item));
      return <div className="entry-card navigation-editor-row" key={link.id} onDragOver={event => {
        if (dragging) event.preventDefault();
      }} onDrop={event => {
        if (!dragging) return;
        event.preventDefault();
        onChange(moveItem(links, links.findIndex(item => item.id === dragging), index));
        setDragging(null);
      }}>
        <label>Link label<input value={link.label} maxLength={65} onChange={event => patch({ label: event.target.value })} /></label>
        <label>Destination<input list="studio-website-pages" value={link.href} maxLength={1500} placeholder="/your-page or https://…"
          onChange={event => patch({ href: event.target.value })} /></label>
        <label>Show in<select value={link.placement} onChange={event => patch({ placement: event.target.value === 'header' ? 'header' : 'footer' })}>
          <option value="header">Header menu</option><option value="footer">Footer</option>
        </select></label>
        <div className="inline-actions">
          <span className="grip" draggable role="img" aria-label="Drag link to reorder" onDragStart={event => {
            event.dataTransfer.setData('text/plain', link.id); setDragging(link.id);
          }} onDragEnd={() => setDragging(null)}>⠿</span>
          <button type="button" aria-label="Move navigation link earlier" disabled={index === 0} onClick={() => onChange(moveItem(links, index, index - 1))}>↑</button>
          <button type="button" aria-label="Move navigation link later" disabled={index + 1 === links.length} onClick={() => onChange(moveItem(links, index, index + 1))}>↓</button>
          <button type="button" className="danger-link" onClick={() => onChange(links.filter(item => item.id !== link.id))}>Remove</button>
        </div>
      </div>;
    })}
  </section>;
}
