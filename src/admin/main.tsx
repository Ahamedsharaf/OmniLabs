import { StrictMode, useEffect, useRef, useState, type FormEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { routes } from '../site/routes.mjs';
import { collections, emptyPage, entryKinds, entryPath, type CmsState, type Entry, type EntryKind, type PageEdit,
  type Revision, type SiteDocument } from '../cms/model';
import { api, ApiError, errorMessage } from './api';
import { BlockEditor, moveItem } from './blocks';
import { Dialog, ImageControl, MediaLibrary, type PickImage } from './media';
import { VideoManager } from './videos';
import { VisualEditor, type PageOption } from './visual';
import { InquiryInbox } from './inquiries';
import { NavigationEditor } from './navigation';
import { historyShortcut } from '../cms/shortcuts.mjs';
import './studio.css';

type Session = { authenticated: boolean; configured: boolean; setupReady: boolean };
type Navigation = 'editor' | 'content' | 'navigation' | 'media' | 'history' | 'inquiries' | 'videos';
type Notice = { text: string; error?: boolean; conflict?: boolean };

function Logo() {
  return <img className="admin-logo" src="/images/orsen-logo-black-640-v1.webp" width="640" height="111" alt="Orsen Labs" />;
}

function date(value: string | null) {
  return value ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value)) : 'Never';
}

function AuthForm({ session, reload, onSignIn }: { session: Session; reload: () => void; onSignIn: () => void }) {
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);
  const setup = !session.configured;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProblem('');
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      await api(setup ? 'setup' : 'login', {
        method: 'POST',
        body: JSON.stringify({ email: form.get('email'), password: form.get('password'), key: form.get('key') }),
      });
      onSignIn();
    } catch (error) { setProblem(errorMessage(error)); }
    finally { setBusy(false); }
  }
  return <div className="login-page">
    <header className="login-header"><Logo /><a href="/">Visit website ↗</a></header>
    <main className="login-shell">
      <div className="login-copy"><p className="login-eyebrow">Orsen Labs workspace</p>
        <h1>Website<br />Studio<span>.</span></h1><p>Edit the website, manage projects and articles, and publish changes from one place.</p>
      </div>
      <div className="login-card">
        <h2>{setup ? 'Set up owner access' : 'Sign in'}</h2>
        {setup && !session.setupReady ? <>
          <p>In Cloudflare, add <code>CMS_OWNER_SETUP_KEY</code> as a Worker secret using a random value of at least 32 characters.</p>
          <p>Once the secret is active, come back here to choose your owner email and password.</p>
          <button className="primary" type="button" onClick={reload}>Check setup</button>
        </> : <form onSubmit={event => void submit(event)}>
          {setup && <label>Setup key<input type="password" name="key" autoComplete="off" minLength={32} required /></label>}
          <label>Owner email<input type="email" name="email" autoComplete="username" required /></label>
          <label>Password<input type="password" name="password" autoComplete={setup ? 'new-password' : 'current-password'}
            minLength={setup ? 16 : undefined} maxLength={256} required /></label>
          {setup && <small className="subtle">Use at least 16 characters.</small>}
          {problem && <p className="error" role="alert">{problem}</p>}
          <button className="primary" disabled={busy} type="submit">{busy ? 'Working…' : setup ? 'Create owner account' : 'Sign in'}</button>
        </form>}
      </div>
    </main>
  </div>;
}

function options(site: SiteDocument): PageOption[] {
  return [
    ...routes.map(route => ({
      path: route.path, title: route.path === '/' ? 'Home' : route.title,
      group: route.path.startsWith('/solutions/') ? 'Solutions'
        : route.path.startsWith('/industries/') ? 'Industries'
        : route.path.startsWith('/blog/') || route.path.startsWith('/portfolio/') ? 'Projects and stories' : 'Website',
    })),
    ...site.entries.map(entry => ({ path: entryPath(entry), title: entry.title, group: collections[entry.kind].label })),
  ];
}

function EntryEditor({ entries, selected, select, update, add, remove, preview, onPick, reorder }: {
  entries: Entry[]; selected: string | null; select: (id: string) => void; update: (entry: Entry) => void;
  add: () => void; remove: (entry: Entry) => void; preview: (path: string) => void; onPick: PickImage;
  reorder: (from: number, to: number) => void;
}) {
  const [filter, setFilter] = useState('');
  const [drag, setDrag] = useState<number | null>(null);
  const index = entries.findIndex(item => item.id === selected);
  const entry = entries[index];
  const existing = routes.filter(route => route.path.startsWith('/blog/') || route.path.startsWith('/portfolio/'));
  const query = filter.trim().toLowerCase();
  const matches = (label: string) => !query || label.toLowerCase().includes(query);
  return <div className="content-layout">
    <aside className="content-nav">
      <div className="rail-label"><h2>Entries</h2><span>{entries.length + existing.length}</span></div>
      <button className="primary create-content" type="button" onClick={add}>+ New entry</button>
      <input aria-label="Find content" type="search" placeholder="Find content" value={filter} onChange={event => setFilter(event.target.value)} />
      {entries.map((item, index) => matches(item.title) && <button className={`content-select${item.id === selected ? ' selected-control' : ''}`}
        type="button" key={item.id} onClick={() => select(item.id)} draggable
        onDragStart={event => { event.dataTransfer.setData('text/plain', item.id); setDrag(index); }}
        onDragOver={event => { if (drag !== null) event.preventDefault(); }}
        onDragEnd={() => setDrag(null)}
        onDrop={event => { if (drag !== null) { event.preventDefault(); reorder(drag, index); setDrag(null); } }}>
        <strong>{item.title || 'Untitled'}</strong><small>{collections[item.kind].label}</small>
      </button>)}
      <div className="existing-content">
        <h3>Existing projects and stories</h3>
        {existing.filter(route => matches(route.title)).map(route => <button type="button" className="content-select" key={route.id}
          onClick={() => preview(route.path)}>
          <strong>{route.title.replace(/ [—|] [^—|]+$/, '')}</strong><small>Edit in preview ↗</small>
        </button>)}
      </div>
    </aside>
    <div className="content-form">
      {entry ? <>
        <div className="section-header"><div><p className="subtle">{collections[entry.kind].label}</p><h1>{entry.title || 'Untitled'}</h1></div>
          <div className="inline-actions">
            <button type="button" aria-label="Move entry earlier" disabled={index < 1} onClick={() => reorder(index, index - 1)}>↑</button>
            <button type="button" aria-label="Move entry later" disabled={index + 1 === entries.length} onClick={() => reorder(index, index + 1)}>↓</button>
            <button type="button" onClick={() => preview(entryPath(entry))}>Open preview ↗</button>
          </div></div>
        <div className="entry-card" key={entry.id}>
          <label>Title<input value={entry.title} maxLength={160} onChange={event => update({ ...entry, title: event.target.value })} /></label>
          <label>URL slug<input value={entry.slug} maxLength={95} pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
            onChange={event => update({ ...entry, slug: event.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, '-') })} /></label>
          <small className="subtle">{entryPath(entry)}</small>
          <label>Summary<textarea value={entry.summary} maxLength={450} rows={3} onChange={event => update({ ...entry, summary: event.target.value })} /></label>
          <ImageControl label="Cover image" value={entry.cover} onPick={onPick} onChange={cover => update({ ...entry, cover })} />
          <label>Cover image alt text<input value={entry.alt ?? ''} maxLength={350} onChange={event => update({ ...entry, alt: event.target.value })} /></label>
        </div>
        <div className="entry-card">
          <h2>Sections</h2><BlockEditor blocks={entry.blocks} onPick={onPick} onChange={blocks => update({ ...entry, blocks })} />
        </div>
        <button className="danger-link" type="button" onClick={() => remove(entry)}>Remove entry from draft</button>
      </> : <div className="empty-content">
        <h1>Content</h1>
        <p>Add pages, blog posts, portfolio projects and case studies. Edit existing work in the Visual editor.</p>
        <button className="primary" type="button" onClick={add}>Create an entry</button>
      </div>}
    </div>
  </div>;
}

function History({ onRestore, busy, publishedAt }: { onRestore: (revision: Revision) => void; busy: boolean; publishedAt: string | null }) {
  const [revisions, setRevisions] = useState<Revision[]>([]);
  const [status, setStatus] = useState('Loading history…');
  useEffect(() => {
    let active = true;
    void api<Revision[]>('revisions').then(items => {
      if (active) { setRevisions(items); setStatus(''); }
    }).catch(error => { if (active) setStatus(errorMessage(error)); });
    return () => { active = false; };
  }, [publishedAt]);
  return <section className="wide-panel">
    <div className="section-header"><div><h1>Publish history</h1>
      <p className="subtle">Restore a published version to the draft, then review and publish it.</p></div></div>
    {status && <p role="status">{status}</p>}
    {!status && !revisions.length && <p className="subtle">Published versions will appear here.</p>}
    {revisions.map(item => <div className="history-row" key={item.id}>
      <div><strong>{item.label}</strong><span>{date(item.createdAt)}</span></div>
      <button type="button" disabled={busy} onClick={() => onRestore(item)}>Restore to draft</button>
    </div>)}
  </section>;
}

function Studio({ exit }: { exit: () => void }) {
  const [state, setState] = useState<CmsState | null>(null);
  const [content, setContent] = useState<SiteDocument | null>(null);
  const current = useRef<SiteDocument | null>(null);
  const [nav, setNav] = useState<Navigation>('editor');
  const [path, setPath] = useState('/');
  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [picker, setPicker] = useState<Parameters<PickImage>[0] | null>(null);
  const [create, setCreate] = useState(false);
  const [remove, setRemove] = useState<Entry | null>(null);
  const [restore, setRestore] = useState<Revision | null>(null);
  const [kind, setKind] = useState<EntryKind>('blog');
  const previous = useRef<SiteDocument[]>([]);
  const future = useRef<SiteDocument[]>([]);
  const dirty = content !== state?.draft;

  function load() {
    setNotice(null);
    void api<CmsState>('draft').then(value => {
      setState(value);
      current.current = value.draft;
      setContent(value.draft);
    }).catch(error => {
      if (error instanceof ApiError && error.status === 401) exit();
      else setNotice({ text: errorMessage(error), error: true });
    });
  }
  useEffect(load, []);
  useEffect(() => {
    function guard(event: BeforeUnloadEvent) {
      if (state && dirty) { event.preventDefault(); event.returnValue = ''; }
    }
    window.addEventListener('beforeunload', guard);
    return () => window.removeEventListener('beforeunload', guard);
  }, [dirty, state]);

  function setDocument(site: SiteDocument) {
    current.current = site;
    setContent(site);
  }
  function changeSite(update: (site: SiteDocument) => SiteDocument) {
    if (!current.current) return;
    const before = current.current;
    previous.current = [...previous.current.slice(-49), before];
    future.current = [];
    setDocument(update(before));
  }
  function step(undo: boolean) {
    if (busy) return;
    const from = undo ? previous.current : future.current;
    const to = undo ? future.current : previous.current;
    const snapshot = from.pop();
    if (snapshot && current.current) {
      to.push(current.current);
      setDocument(snapshot);
    }
  }
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (busy) return;
      const direction = historyShortcut(event);
      if (direction) {
        event.preventDefault();
        step(direction === 'undo');
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [busy]);
  function changePage(pagePath: string, change: (page: PageEdit) => PageEdit) {
    changeSite(site => ({ ...site, pages: { ...site.pages, [pagePath]: change(site.pages[pagePath] ?? emptyPage) } }));
  }
  const pickImage: PickImage = apply => setPicker(() => apply);
  function accept(result: CmsState, expected: SiteDocument | null) {
    setState(result);
    if (current.current === expected) setDocument(result.draft);
  }
  async function save(alsoPublish: boolean) {
    if (!state || !current.current || busy) return;
    setBusy(true);
    setNotice(null);
    const snapshot = current.current;
    try {
      const saved = dirty ? await api<CmsState>('draft', {
        method: 'PUT', body: JSON.stringify({ site: snapshot, revision: state.revision }),
      }) : state;
      accept(saved, snapshot);
      if (alsoPublish) {
        const published = await api<CmsState>('publish', { method: 'POST', body: JSON.stringify({ revision: saved.revision }) });
        accept(published, saved.draft);
        setNotice({ text: current.current === published.draft ? 'Website published.' : 'The saved version was published. You have newer unsaved changes.' });
      } else setNotice({ text: current.current === saved.draft ? 'Draft saved.' : 'The earlier draft was saved. You have newer unsaved changes.' });
    } catch (error) {
      setNotice({ text: errorMessage(error), error: true, conflict: error instanceof ApiError && error.status === 409 });
    } finally { setBusy(false); }
  }
  async function applyRestore(item: Revision) {
    if (!state) return;
    const snapshot = current.current;
    setBusy(true);
    setRestore(null);
    try {
      const result = await api<CmsState>('restore', { method: 'POST', body: JSON.stringify({ id: item.id, revision: state.revision }) });
      if (snapshot) previous.current.push(snapshot);
      accept(result, snapshot);
      setNotice({ text: 'Version restored to the draft.' });
    } catch (error) { setNotice({ text: errorMessage(error), error: true }); }
    finally { setBusy(false); }
  }
  async function logout() {
    if (dirty && !window.confirm('You have unsaved changes. Sign out and discard them?')) return;
    try {
      await api('logout', { method: 'POST' });
      exit();
    } catch (error) { setNotice({ text: errorMessage(error), error: true }); }
  }
  function addEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get('title') ?? '').trim();
    if (!title || !current.current) return;
    const base = title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 75).replace(/-$/, '') || 'new-entry';
    const paths = new Set(options(current.current).map(item => item.path));
    const entry: Entry = { id: crypto.randomUUID(), kind, title, slug: base, summary: '', blocks: [] };
    let suffix = 2;
    while (paths.has(entryPath(entry)) || ['admin', 'api', 'media', 'assets', 'images', 'fonts', 'videos', 'downloads', '404'].includes(entry.slug)) {
      entry.slug = `${base}-${suffix++}`;
    }
    changeSite(site => ({ ...site, entries: [...site.entries, entry] }));
    setSelected(entry.id);
    setCreate(false);
    setNav('content');
  }
  function updateEntry(entry: Entry) {
    changeSite(site => {
      const original = site.entries.find(item => item.id === entry.id);
      const oldPath = original && entryPath(original);
      const nextPath = entryPath(entry);
      const pages = { ...site.pages };
      if (oldPath && oldPath !== nextPath && pages[oldPath]) {
        pages[nextPath] = pages[oldPath];
        delete pages[oldPath];
      }
      const links = oldPath && oldPath !== nextPath ? site.links?.map(link =>
        link.href === oldPath ? { ...link, href: nextPath } : link) : site.links;
      return { ...site, entries: site.entries.map(item => item.id === entry.id ? entry : item), pages, links };
    });
  }
  function deleteEntry(item: Entry) {
    changeSite(site => {
      const pages = { ...site.pages };
      delete pages[entryPath(item)];
      const links = site.links?.filter(link => link.href !== entryPath(item));
      return { ...site, pages, links, entries: site.entries.filter(entry => entry.id !== item.id) };
    });
    setSelected(null);
    setRemove(null);
  }

  const pages = content ? options(content) : [];
  const activePath = pages.some(page => page.path === path) ? path : '/';
  return <div className="studio">
    <header className="studio-header">
      <div className="studio-brand"><Logo /><span>Website Studio</span></div>
      <nav className="tabs studio-tabs" aria-label="Studio tools">
        {([['editor', 'Visual editor'], ['content', 'Content'], ['navigation', 'Navigation'], ['videos', 'Videos'], ['media', 'Media'], ['inquiries', 'Inquiries'], ['history', 'History']] as const).map(([value, label]) =>
          <button type="button" key={value} aria-pressed={nav === value} onClick={() => setNav(value)}>{label}</button>)}
      </nav>
      <div className="studio-right">
        <a href="/" target="_blank" rel="noreferrer">Live site ↗</a>
        <button type="button" className="quiet" onClick={() => void logout()}>Sign out</button>
      </div>
    </header>
    <div className="studio-actions">
      <div className="save-status" aria-live="polite"><span data-dirty={dirty || state?.hasDraftChanges} />
        {state ? dirty ? 'Unsaved changes' : state.hasDraftChanges ? 'Draft saved' : state.publishedAt ? 'Published' : 'Ready to edit' : 'Loading website…'}</div>
      <div className="action-buttons">
        <button type="button" aria-label="Undo change" aria-keyshortcuts="Control+Z Meta+Z" title="Undo (Ctrl+Z or ⌘Z)" onClick={() => step(true)} disabled={busy || !previous.current.length}>↶</button>
        <button type="button" aria-label="Redo change" aria-keyshortcuts="Control+Y Control+Shift+Z Meta+Shift+Z" title="Redo (Ctrl+Y, Ctrl+Shift+Z or ⌘⇧Z)" onClick={() => step(false)} disabled={busy || !future.current.length}>↷</button>
        <button type="button" disabled={busy || !state || !dirty} onClick={() => void save(false)}>Save draft</button>
        <button type="button" className="primary" disabled={busy || !state || !(dirty || state.hasDraftChanges || !state.publishedAt)}
          onClick={() => void save(true)}>{busy ? 'Working…' : 'Publish'}</button>
      </div>
    </div>
    {notice && <div className={`notice${notice.error ? ' notice-error' : ''}`} role={notice.error ? 'alert' : 'status'}>
      <span>{notice.text}</span><div className="inline-actions">
        {notice.conflict && <button type="button" onClick={() => {
          if (!dirty || window.confirm('Replace your local edits with the newer saved draft?')) load();
        }}>Reload saved draft</button>}
        <button type="button" className="quiet" aria-label="Dismiss notice" onClick={() => setNotice(null)}>×</button>
      </div></div>}
    {content && state ? <>
      {nav === 'editor' && <VisualEditor key={activePath} site={content} path={activePath} pages={pages} selectPage={setPath} changePage={changePage} onPick={pickImage} onHistory={step} />}
      {nav === 'content' && <EntryEditor entries={content.entries} selected={selected} select={setSelected} update={updateEntry}
        add={() => setCreate(true)} remove={setRemove} preview={path => { setPath(path); setNav('editor'); }} onPick={pickImage}
        reorder={(from, to) => changeSite(site => ({ ...site, entries: moveItem(site.entries, from, to) }))} />}
      {nav === 'navigation' && <NavigationEditor pages={pages} links={content.links ?? []}
        onChange={links => changeSite(site => ({ ...site, links }))} />}
      {nav === 'videos' && <VideoManager site={content} change={changeSite} />}
      {nav === 'media' && <section className="wide-panel"><div className="section-header"><div><h1>Media library</h1>
        <p className="subtle">Upload an image or select one to copy its link.</p></div></div><MediaLibrary /></section>}
      {nav === 'inquiries' && <InquiryInbox />}
      {nav === 'history' && <History onRestore={setRestore} busy={busy} publishedAt={state.publishedAt} />}
    </> : notice && <div className="wide-panel"><button type="button" onClick={load}>Reload editor</button></div>}
    {picker && <Dialog title="Choose an image" onClose={() => setPicker(null)}><MediaLibrary onPick={image => {
      picker(image);
      setPicker(null);
    }} /></Dialog>}
    {create && <Dialog title="Create an entry" onClose={() => setCreate(false)}>
      <form className="dialog-form" onSubmit={addEntry}>
        <label>Type<select value={kind} onChange={event => setKind(event.target.value as EntryKind)}>
          {entryKinds.map(item => <option value={item} key={item}>{collections[item].label}</option>)}
        </select></label>
        <label>Title<input name="title" required maxLength={160} autoFocus /></label>
        <button type="submit" className="primary">Create draft entry</button>
      </form>
    </Dialog>}
    {remove && <Dialog title="Remove draft entry" onClose={() => setRemove(null)}>
      <p>Remove “{remove.title}” from the draft? Published visitors will see the change after the next publish.</p>
      <button type="button" className="danger-link" onClick={() => deleteEntry(remove)}>Remove entry</button>
    </Dialog>}
    {restore && <Dialog title="Restore a revision" onClose={() => setRestore(null)}>
      <p>Load the version from {date(restore.createdAt)} into the current draft?</p>
      <button type="button" className="primary" onClick={() => void applyRestore(restore)}>Restore to draft</button>
    </Dialog>}
  </div>;
}

function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [failure, setFailure] = useState('');
  function refresh() {
    setFailure('');
    void api<Session>('session').then(setSession).catch(error => setFailure(errorMessage(error)));
  }
  useEffect(refresh, []);
  if (!session) return <div className="startup"><Logo />
    <p role={failure ? 'alert' : 'status'}>{failure || 'Opening Website Studio…'}</p>
    {failure && <button type="button" onClick={refresh}>Try again</button>}</div>;
  if (!session.authenticated) return <AuthForm session={session} reload={refresh}
    onSignIn={() => setSession({ ...session, authenticated: true })} />;
  return <Studio exit={() => setSession({ ...session, authenticated: false, configured: true })} />;
}

createRoot(document.getElementById('admin-root')!).render(<StrictMode><Admin /></StrictMode>);
