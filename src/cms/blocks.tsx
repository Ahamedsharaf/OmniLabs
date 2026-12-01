import { inlineStyles, srcSet, type Block, type Media } from './model';

export function ContentImage({ image, alt = '', eager = false, sizes = '(max-width: 720px) 100vw, 65vw' }:
  { image: Media; alt?: string; eager?: boolean; sizes?: string }) {
  const candidates = srcSet(image);
  return <img src={image.src} srcSet={candidates} sizes={candidates ? sizes : undefined}
    width={image.width} height={image.height} alt={alt} decoding="async"
    loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />;
}

function ContentBlock({ block }: { block: Block }) {
  const copy = <div>{block.title && <h2>{block.title}</h2>}
    {block.text.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>;
  const image = block.media && <ContentImage image={block.media} alt={block.alt} />;
  return <section className={`cms-block cms-block--${block.kind}`} style={inlineStyles(block.style)}>
    {block.kind === 'text' && copy}
    {block.kind === 'image' && <>{image}{block.text && <p>{block.text}</p>}</>}
    {block.kind === 'split' && <>{copy}{image}</>}
    {block.kind === 'button' && block.href && <a className="pill pill-dark" href={block.href}>{block.title || 'Learn more'}</a>}
    {block.kind === 'video' && block.href && <>{block.title && <h2>{block.title}</h2>}
      <video controls preload="metadata" poster={block.media?.src} src={block.href} aria-label={block.title || 'Video'} />
      {block.text && <p>{block.text}</p>}</>}
  </section>;
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.length > 0 && <div className="cms-content-blocks">
    {blocks.map(block => <ContentBlock key={block.id} block={block} />)}
  </div>;
}
