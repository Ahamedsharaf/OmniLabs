import { useState } from 'react';
import { blockKinds, styleFields, validStyle, type Block, type BlockKind, type Styles } from '../cms/model';
import { ImageControl, type PickImage } from './media';

const labels: Record<BlockKind, string> = {
  text: 'Text', image: 'Image', split: 'Image and text', button: 'Button', video: 'Video', space: 'Divider',
};

export function StyleFields({ value = {}, onChange }: { value?: Styles; onChange: (styles: Styles) => void }) {
  const [selected, setSelected] = useState('font-size');
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  function apply() {
    const next = input.trim();
    if (!validStyle(selected, next)) {
      setError('Use a valid CSS value. Lengths can use px, %, rem or vw.');
      return;
    }
    onChange({ ...value, [selected]: next });
    setInput('');
    setError('');
  }
  return <div className="style-fields">
    {Object.entries(value).map(([property, raw]) => <div className="style-value" key={property}>
      <div><strong>{styleFields.find(([key]) => key === property)?.[1] ?? property}</strong><small>{raw}</small></div>
      <button type="button" onClick={() => {
        const next = { ...value };
        delete next[property];
        onChange(next);
      }} aria-label={`Remove ${property}`}>×</button>
    </div>)}
    <label>Property<select value={selected} onChange={event => { setSelected(event.target.value); setError(''); }}>
      {styleFields.map(([name, label]) => <option key={name} value={name}>{label}</option>)}
    </select></label>
    <div className="inline-actions style-input">
      <input aria-label="Style value" placeholder={selected === 'translate' ? '24px -12px' : selected.includes('color') ? '#128078' : 'Enter value'}
        value={input} onChange={event => { setInput(event.target.value); setError(''); }}
        onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); apply(); } }} />
      <button type="button" onClick={apply}>Apply</button>
    </div>
    {error && <small className="error" role="alert">{error}</small>}
  </div>;
}

export function moveItem<T>(items: T[], from: number, to: number) {
  if (from === to || from < 0 || to < 0 || to >= items.length) return items;
  const next = [...items];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
}

export function BlockEditor({ blocks, onChange, onPick }: { blocks: Block[]; onChange: (blocks: Block[]) => void; onPick: PickImage }) {
  const [open, setOpen] = useState<string | null>(null);
  const [drag, setDrag] = useState<string | null>(null);
  const [kind, setKind] = useState<BlockKind>('text');
  return <div className="blocks-editor">
    {blocks.map((block, index) => {
      const patch = (values: Partial<Block>) => onChange(blocks.map(item => item.id === block.id ? { ...item, ...values } : item));
      return <div className="block-editor-row" key={block.id}
        onDragOver={event => { if (drag) event.preventDefault(); }}
        onDrop={event => {
          if (!drag) return;
          event.preventDefault();
          onChange(moveItem(blocks, blocks.findIndex(item => item.id === drag), index));
          setDrag(null);
        }}>
        <div className="block-row-top">
          <span className="grip" draggable tabIndex={0} role="img" aria-label="Drag to reorder"
            onDragStart={event => { event.dataTransfer.setData('text/plain', block.id); setDrag(block.id); }}
            onDragEnd={() => setDrag(null)}>⠿</span>
          <button type="button" className="block-toggle" onClick={() => setOpen(open === block.id ? null : block.id)}
            aria-expanded={open === block.id}>
            <strong>{block.title || labels[block.kind]}</strong><span>{labels[block.kind]}</span>
          </button>
          <button type="button" aria-label="Move block up" disabled={index === 0} onClick={() => onChange(moveItem(blocks, index, index - 1))}>↑</button>
          <button type="button" aria-label="Move block down" disabled={index === blocks.length - 1} onClick={() => onChange(moveItem(blocks, index, index + 1))}>↓</button>
        </div>
        {open === block.id && <div className="block-fields">
          {block.kind !== 'space' && <label>{block.kind === 'button' ? 'Button label' : 'Heading'}
            <input value={block.title} onChange={event => patch({ title: event.target.value })} maxLength={200} /></label>}
          {['text', 'image', 'split', 'video'].includes(block.kind) && <label>Text
            <textarea value={block.text} onChange={event => patch({ text: event.target.value })} rows={4} maxLength={35000} /></label>}
          {['button', 'video'].includes(block.kind) && <label>{block.kind === 'video' ? 'HTTPS video file URL' : 'Link'}
            <input value={block.href ?? ''} onChange={event => patch({ href: event.target.value || undefined })} placeholder="https://…" /></label>}
          {['image', 'split', 'video'].includes(block.kind) && <ImageControl label={block.kind === 'video' ? 'Poster' : 'Image'}
            value={block.media} onChange={media => patch({ media })} onPick={onPick} />}
          {['image', 'split'].includes(block.kind) && <label>Alt text
            <input value={block.alt ?? ''} maxLength={350} onChange={event => patch({ alt: event.target.value })} /></label>}
          <details><summary>Block styles</summary><StyleFields value={block.style} onChange={style => patch({ style })} /></details>
          <button type="button" className="danger-link" onClick={() => onChange(blocks.filter(item => item.id !== block.id))}>Remove block</button>
        </div>}
      </div>;
    })}
    <div className="inline-actions block-add">
      <select aria-label="Block type" value={kind} onChange={event => setKind(event.target.value as BlockKind)}>
        {blockKinds.map(kind => <option key={kind} value={kind}>{labels[kind]}</option>)}
      </select>
      <button type="button" onClick={() => {
        const id = crypto.randomUUID();
        onChange([...blocks, { id, kind, title: '', text: '' }]);
        setOpen(id);
      }}>+ Add block</button>
    </div>
  </div>;
}
