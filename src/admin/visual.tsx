import { useEffect, useMemo, useRef, useState } from 'react';
import { emptyPage, type NodeEdit, type PageEdit, type SiteDocument } from '../cms/model';
import type { EditorEvent, PreviewEvent, VisualNode } from '../cms/preview-types';
import { BlockEditor, moveItem, StyleFields } from './blocks';
import { ImageControl, type PickImage } from './media';
import { moveNodePosition } from '../cms/position.mjs';

export type PageOption = { path: string; title: string; group: string };
type ChangePage = (path: string, change: (page: PageEdit) => PageEdit) => void;
type Tool = 'select' | 'move' | 'resize' | 'browse';
type InspectorTab = 'content' | 'design' | 'layout';

function pageTitle(title: string) { return title.replace(/\s+[—|]\s+Orsen Labs$|^Orsen Labs\s+\|\s+/g, ''); }

function useFrameSize() {
  const target = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 800, height: 650 });
  useEffect(() => {
    const element = target.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return { target, size };
}

function Layers({ nodes, selected, select, reorder }: {
  nodes: VisualNode[]; selected: string | null; select: (id: string) => void;
  reorder: (source: string, target: string) => void;
}) {
  const [filter, setFilter] = useState('');
  const [closed, setClosed] = useState(new Set<string>());
  const [dragging, setDragging] = useState<string | null>(null);
  const children = useMemo(() => new Set(nodes.map(node => node.parent)), [nodes]);
  const nodeById = useMemo(() => new Map(nodes.map(node => [node.id, node])), [nodes]);
  useEffect(() => {
    if (!selected) return;
    setClosed(current => {
      const next = new Set(current);
      let parent = nodeById.get(selected)?.parent;
      while (parent) {
        next.delete(parent);
        parent = nodeById.get(parent)?.parent;
      }
      return next.size === current.size ? current : next;
    });
  }, [selected, nodeById]);

  function matches(node: VisualNode) {
    if (filter.trim()) {
      return `${node.label} ${node.text} ${node.tag}`.toLowerCase().includes(filter.trim().toLowerCase());
    }
    let parent = node.parent;
    while (parent) {
      if (closed.has(parent)) return false;
      parent = nodeById.get(parent)?.parent ?? null;
    }
    return true;
  }
  return <section className="layer-panel" aria-label="Page layers">
    <div className="rail-label"><h2>Layers</h2><span>{nodes.length}</span></div>
    <input className="layer-search" aria-label="Find an element" type="search" placeholder="Find an element" value={filter} onChange={event => setFilter(event.target.value)} />
    <div className="layer-list">
      {nodes.filter(matches).map(node => <div className={`layer-row${selected === node.id ? ' selected' : ''}`}
        style={{ '--level': filter ? 0 : Math.min(node.depth, 6) } as React.CSSProperties}
        key={node.id} draggable={Boolean(node.parent)} onDragStart={event => {
          event.dataTransfer.setData('text/plain', node.id);
          event.dataTransfer.effectAllowed = 'move';
          setDragging(node.id);
        }} onDragEnd={() => setDragging(null)} onDragOver={event => {
          if (dragging && nodeById.get(dragging)?.parent === node.parent) event.preventDefault();
        }} onDrop={event => {
          if (!dragging) return;
          event.preventDefault();
          reorder(dragging, node.id);
          setDragging(null);
        }}>
        {children.has(node.id) && !filter ? <button type="button" className="layer-expand" aria-label={closed.has(node.id) ? 'Expand layer' : 'Collapse layer'}
          onClick={() => setClosed(current => {
            const next = new Set(current);
            if (next.has(node.id)) next.delete(node.id); else next.add(node.id);
            return next;
          })}>{closed.has(node.id) ? '›' : '⌄'}</button> : <span className="layer-spacer" />}
        <button className="layer-name" type="button" onClick={() => select(node.id)}
          title={`${node.label} · ${node.tag}`} aria-pressed={selected === node.id}>
          <span>{node.label}</span><small>{node.tag}</small>
        </button>
      </div>)}
    </div>
    {!nodes.length && <p className="subtle rail-help">Select an element once the preview loads.</p>}
  </section>;
}

export function VisualEditor({ site, path, pages, changePage, selectPage, onPick, onHistory }: {
  site: SiteDocument; path: string; pages: PageOption[]; changePage: ChangePage;
  selectPage: (path: string) => void; onPick: PickImage; onHistory: (undo: boolean) => void;
}) {
  const iframe = useRef<HTMLIFrameElement>(null);
  const { target, size } = useFrameSize();
  const [nodes, setNodes] = useState<VisualNode[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<InspectorTab>('content');
  const [tool, setTool] = useState<Tool>('select');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [shared, setShared] = useState(true);
  const [ready, setReady] = useState(false);
  const [previewAttempt, setPreviewAttempt] = useState(0);
  const [previewError, setPreviewError] = useState(false);
  useEffect(() => {
    if (ready) return;
    const timeout = window.setTimeout(() => setPreviewError(true), 12000);
    return () => window.clearTimeout(timeout);
  }, [ready, previewAttempt]);
  const picked = nodes.find(node => node.id === selectedId);
  const page = site.pages[path] ?? emptyPage;
  const targetPath = picked?.shared && shared ? '/@shared' : path;
  const patch = (picked && site.pages[targetPath]?.nodes[picked.id]) ?? {};
  const virtualWidth = device === 'mobile' ? 390 : 1440;
  const virtualHeight = device === 'mobile' ? 844 : 900;
  const scale = Math.max(.12, Math.min(1, (size.width - 14) / virtualWidth, (size.height - 9) / virtualHeight));
  const location = path + '?cms-preview=1';

  function send(message: EditorEvent) {
    iframe.current?.contentWindow?.postMessage(message, window.location.origin);
  }
  function select(id: string | null, scroll = false) {
    setSelectedId(id);
    send({ type: 'orsen:target', id, scroll });
  }
  function changeNode(node: VisualNode, values: Partial<NodeEdit> | ((current: NodeEdit) => Partial<NodeEdit>)) {
    changePage(node.shared && shared ? '/@shared' : path, current => {
      const nodes = { ...current.nodes };
      const previous = nodes[node.id] ?? {};
      const next = { ...previous, ...(typeof values === 'function' ? values(previous) : values) };
      Object.keys(next).forEach(key => {
        const property = key as keyof NodeEdit;
        if (next[property] === undefined) delete next[property];
      });
      if (Object.keys(next).length) nodes[node.id] = next; else delete nodes[node.id];
      return { ...current, nodes };
    });
  }
  function siblings(node: VisualNode) {
    return [...new Set(nodes.filter(item => item.parent === node.parent).map(item => item.unit))];
  }
  function storeOrder(node: VisualNode, order: string[]) {
    if (!node.parent) return;
    const parent = node.parent;
    changePage(node.shared && shared ? '/@shared' : path, current => ({
      ...current, orders: { ...current.orders, [parent]: order },
    }));
  }
  function reorder(id: string, target: string) {
    const node = nodes.find(item => item.id === id);
    const destination = nodes.find(item => item.id === target);
    if (!node?.parent || !destination || node.parent !== destination.parent) return;
    const order = siblings(node);
    storeOrder(node, moveItem(order, order.indexOf(node.unit), order.indexOf(destination.unit)));
  }
  function nudge(node: VisualNode, x: number, y: number) {
    const key = device === 'desktop' ? 'desktop' : 'mobile';
    const sharedNode = node.shared && !shared ? site.pages['/@shared']?.nodes[node.id] : undefined;
    changeNode(node, previous => moveNodePosition(previous, sharedNode, key, node.needsInlineBlock, x, y));
  }
  useEffect(() => {
    function receive(event: MessageEvent<PreviewEvent>) {
      if (event.origin !== window.location.origin || event.source !== iframe.current?.contentWindow || !event.data) return;
      if (event.data.type === 'orsen:ready') {
        setPreviewError(false);
        setReady(true);
        send({ type: 'orsen:draft', site });
        send({ type: 'orsen:mode', mode: tool });
        send({ type: 'orsen:target', id: selectedId });
      } else if (event.data.type === 'orsen:tree') setNodes(event.data.nodes);
      else if (event.data.type === 'orsen:select') setSelectedId(event.data.id);
      else if (event.data.type === 'orsen:history') onHistory(event.data.direction === 'undo');
      else if (event.data.type === 'orsen:navigate') {
        const path = event.data.path;
        if (pages.some(page => page.path === path) && path !== location.split('?')[0]) selectPage(path);
      } else if (event.data.type === 'orsen:resize') {
        const { id, width, height } = event.data;
        const item = nodes.find(node => node.id === id);
        if (item) {
          const key = device === 'desktop' ? 'desktop' : 'mobile';
          changeNode(item, previous => ({ [key]: { ...previous[key],
            ...(item.needsInlineBlock ? { display: 'inline-block' } : {}), width: width + 'px', height: height + 'px' } }));
        }
      } else if (event.data.type === 'orsen:move') {
        const { id, x, y } = event.data;
        const item = nodes.find(node => node.id === id);
        if (item) nudge(item, x, y);
      }
    }
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  });
  useEffect(() => { if (ready) send({ type: 'orsen:draft', site }); }, [site, ready]);
  useEffect(() => { if (ready) send({ type: 'orsen:mode', mode: tool }); }, [tool, ready]);
  const selectedPage = pages.find(item => item.path === path);
  const availableSiblings = picked ? siblings(picked) : [];
  const rank = picked ? availableSiblings.indexOf(picked.unit) : -1;

  return <div className="visual-workspace">
    <aside className="left-rail">
      <div className="page-selector">
        <label>Page<select aria-label="Select a page" value={path} onChange={event => selectPage(event.target.value)}>
          {[...new Set(pages.map(item => item.group))].map(group => <optgroup key={group} label={group}>
            {pages.filter(item => item.group === group).map(item => <option key={item.path} value={item.path}>{pageTitle(item.title)}</option>)}
          </optgroup>)}
        </select></label>
        <button className={!picked ? 'selected-control' : ''} type="button" onClick={() => select(null)}>Page settings</button>
      </div>
      <Layers nodes={nodes} selected={selectedId} select={id => select(id, true)} reorder={reorder} />
    </aside>
    <section className="visual-canvas" aria-label="Website preview">
      <div className="canvas-bar">
        <span className="canvas-path" title={path}>{path}</span>
        <div className="segmented" aria-label="Preview size">
          <button type="button" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}>Desktop</button>
          <button type="button" aria-pressed={device === 'mobile'} onClick={() => setDevice('mobile')}>Mobile</button>
        </div>
        <div className="segmented" aria-label="Preview tools">
          <button type="button" aria-pressed={tool === 'select'} onClick={() => setTool('select')}>Select</button>
          <button type="button" aria-pressed={tool === 'move'} onClick={() => setTool('move')}>Move</button>
          <button type="button" aria-pressed={tool === 'resize'} onClick={() => setTool('resize')}>Resize</button>
          <button type="button" aria-pressed={tool === 'browse'} onClick={() => setTool('browse')}>Browse</button>
        </div>
      </div>
      <div className="canvas-area">
        <div ref={target} className="frame-area">
          {!ready && <div className="canvas-loading" role="status">{previewError ? <div>
            <p>The preview could not connect.</p>
            <button type="button" onClick={() => { setPreviewError(false); setPreviewAttempt(attempt => attempt + 1); }}>Reload preview</button>
          </div> : 'Loading page preview…'}</div>}
          <div className="scaled-frame" style={{ width: Math.round(virtualWidth * scale), height: Math.round(virtualHeight * scale) }}>
            <iframe key={previewAttempt} ref={iframe} title="Editable website preview" src={location}
              style={{ width: virtualWidth, height: virtualHeight, transform: `scale(${scale})` }} />
          </div>
        </div>
      </div>
    </section>
    <aside className="inspector" aria-label="Element settings">
      {picked ? <>
        <div className="inspector-heading"><span>{picked.tag}</span><h2>{picked.label}</h2>
          {picked.shared && <label className="check"><input type="checkbox" checked={shared} onChange={event => setShared(event.target.checked)} /> Apply across the site</label>}
        </div>
        <div className="tabs mini-tabs" aria-label="Inspector">
          {(['content', 'design', 'layout'] as const).map(tab => <button type="button" aria-pressed={activeTab === tab}
            key={tab} onClick={() => setActiveTab(tab)}>{tab}</button>)}
        </div>
        <div className="inspector-fields" key={picked.id}>
          {activeTab === 'content' && <>
            {!['img', 'svg', 'path', 'video'].includes(picked.tag) && <label>{['input', 'textarea'].includes(picked.tag) ? 'Placeholder' : 'Text'}
              <textarea aria-label="Element text" rows={4} value={patch.text ?? picked.text} maxLength={35000}
                onChange={event => changeNode(picked, { text: event.target.value })} /></label>}
            {['a', 'button'].includes(picked.tag) && <label>Link destination<input value={patch.href ?? picked.href}
              onChange={event => changeNode(picked, { href: event.target.value || undefined })} placeholder="https://…" /></label>}
            {picked.tag === 'video' && <label>Video file URL<input value={patch.video ?? picked.video}
              onChange={event => changeNode(picked, { video: event.target.value || undefined })} placeholder="https://…" /></label>}
            <ImageControl label={picked.tag === 'video' ? 'Video poster' : ['img', 'picture'].includes(picked.tag) ? 'Image' : 'Background image'}
              value={patch.media} fallback={picked.source} onChange={media => changeNode(picked, { media })} onPick={onPick} />
            <label>{picked.tag === 'img' ? 'Alt text' : 'Accessibility label'}
              <input value={patch.alt ?? picked.alt} maxLength={350} onChange={event => changeNode(picked, { alt: event.target.value })} /></label>
          </>}
          {activeTab === 'design' && <>
            <label className="check"><input type="checkbox" checked={Boolean(patch.hidden)} onChange={event => changeNode(picked, { hidden: event.target.checked || undefined })} /> Hide element</label>
            <h3>Default styles</h3><StyleFields value={patch.desktop} onChange={desktop => changeNode(picked, { desktop })} />
            <h3>Mobile styles</h3><StyleFields value={patch.mobile} onChange={mobile => changeNode(picked, { mobile })} />
          </>}
          {activeTab === 'layout' && <>
            <h3>Position</h3>
            <p className="subtle">Use Move or Resize and drag the element in the preview. Use the arrows to move it by 8 pixels.</p>
            <div className="inline-actions">
              {[[-8, 0, '←', 'Move left'], [0, -8, '↑', 'Move up'], [0, 8, '↓', 'Move down'], [8, 0, '→', 'Move right']].map(([x, y, label, name]) =>
                <button type="button" key={label} aria-label={`${name} 8 pixels`} onClick={() => nudge(picked, Number(x), Number(y))}>{label}</button>)}
            </div>
            <h3>Layer order</h3>
            <div className="inline-actions">
              <button type="button" disabled={!picked.parent || rank < 1} onClick={() => storeOrder(picked, moveItem(availableSiblings, rank, rank - 1))}>Move earlier</button>
              <button type="button" disabled={!picked.parent || rank >= availableSiblings.length - 1} onClick={() => storeOrder(picked, moveItem(availableSiblings, rank, rank + 1))}>Move later</button>
            </div>
            {['section', 'article', 'div'].includes(picked.tag) && !picked.shared && <>
              <h3>Sections after this element</h3>
              <BlockEditor blocks={site.pages[targetPath]?.insertions?.[picked.id] ?? []} onPick={onPick}
                onChange={blocks => changePage(targetPath, page => ({
                  ...page, insertions: { ...page.insertions, [picked.id]: blocks },
                }))} />
            </>}
          </>}
          {Object.keys(patch).length > 0 && <button type="button" className="danger-link" onClick={() => changePage(targetPath, current => {
            const nodes = { ...current.nodes };
            delete nodes[picked.id];
            return { ...current, nodes };
          })}>Reset element edits</button>}
        </div>
      </> : <>
        <div className="inspector-heading"><span>Page settings</span><h2>{pageTitle(selectedPage?.title ?? path)}</h2></div>
        <div className="inspector-fields">
          <p className="subtle">Select a layer or click the preview to edit an element.</p>
          <h3>Search and sharing</h3>
          <label>Page title<input value={page.title ?? ''} placeholder={selectedPage?.title} maxLength={160}
            onChange={event => changePage(path, page => ({ ...page, title: event.target.value || undefined }))} /></label>
          <label>Meta description<textarea value={page.description ?? ''} maxLength={450} rows={3}
            onChange={event => changePage(path, page => ({ ...page, description: event.target.value || undefined }))} /></label>
          <ImageControl label="Social image" value={page.socialImage} onPick={onPick}
            onChange={socialImage => changePage(path, page => ({ ...page, socialImage }))} />
          <h3>Added sections</h3>
          <BlockEditor blocks={page.blocks} onPick={onPick} onChange={blocks => changePage(path, page => ({ ...page, blocks }))} />
        </div>
      </>}
    </aside>
  </div>;
}
