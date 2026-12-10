export const entryKinds = ['page', 'blog', 'creative', 'automation', 'software'] as const;
export type EntryKind = typeof entryKinds[number];

export const collections: Record<EntryKind, { label: string; prefix: string; listing: string }> = {
  page: { label: 'Page', prefix: '/', listing: '' },
  blog: { label: 'Blog post', prefix: '/blog/', listing: '/blog' },
  creative: { label: 'Creative project', prefix: '/portfolio/creative-marketing/', listing: '/portfolio/creative-marketing' },
  automation: { label: 'Automation case study', prefix: '/portfolio/automation/', listing: '/portfolio/automation' },
  software: { label: 'Software case study', prefix: '/portfolio/software/', listing: '/portfolio/software' },
};

export const responsiveImageWidths = [480, 960, 1600, 2400, 3840];

export const blockKinds = ['text', 'image', 'split', 'button', 'video', 'space'] as const;
export type BlockKind = typeof blockKinds[number];
export type Media = {
  src: string;
  width?: number;
  height?: number;
  variants?: { src: string; width: number }[];
};
export type MediaRecord = Media & { id: string; name: string; bytes: number; createdAt: string };
export type Styles = Record<string, string>;
export type NodeEdit = {
  text?: string;
  href?: string;
  alt?: string;
  media?: Media;
  video?: string;
  hidden?: boolean;
  desktop?: Styles;
  mobile?: Styles;
};
export type Block = {
  id: string;
  kind: BlockKind;
  title: string;
  text: string;
  href?: string;
  media?: Media;
  alt?: string;
  style?: Styles;
};
export type Entry = {
  id: string;
  kind: EntryKind;
  slug: string;
  title: string;
  summary: string;
  cover?: Media;
  alt?: string;
  blocks: Block[];
};
export type PageEdit = {
  nodes: Record<string, NodeEdit>;
  orders: Record<string, string[]>;
  insertions?: Record<string, Block[]>;
  blocks: Block[];
  title?: string;
  description?: string;
  socialImage?: Media;
};
export type NavigationLink = { id: string; label: string; href: string; placement: 'header' | 'footer' };
export type PortfolioVideo = { id: string; title: string; category: 'commercial' | 'ugc' | 'hyper-motion' | 'motion'; src: string; poster?: string };
export type SiteDocument = { version: 1; pages: Record<string, PageEdit>; entries: Entry[]; links?: NavigationLink[]; portfolioVideos?: PortfolioVideo[] };
export type Revision = { id: number; createdAt: string; label: string };
export type CmsState = {
  draft: SiteDocument;
  revision: number;
  updatedAt: string | null;
  publishedAt: string | null;
  hasDraftChanges: boolean;
};
export const emptyPage: PageEdit = { nodes: {}, orders: {}, blocks: [] };
export const emptySite: SiteDocument = { version: 1, pages: {}, entries: [] };

export function entryPath(entry: Pick<Entry, 'kind' | 'slug'>) {
  return collections[entry.kind].prefix + entry.slug;
}

export function entryForPath(site: SiteDocument, path: string) {
  return site.entries.find(entry => entryPath(entry) === path);
}

export const styleFields = [
  ['color', 'Text color'], ['background-color', 'Background'], ['border-color', 'Border color'],
  ['fill', 'Icon fill'], ['stroke', 'Icon stroke'],
  ['font-size', 'Font size'], ['font-weight', 'Weight'], ['font-style', 'Font style'], ['line-height', 'Line height'],
  ['letter-spacing', 'Letter spacing'], ['text-align', 'Text alignment'], ['text-transform', 'Text case'],
  ['width', 'Width'], ['max-width', 'Max width'], ['height', 'Height'], ['min-height', 'Min height'], ['max-height', 'Max height'],
  ['padding', 'Padding'], ['margin', 'Margin'], ['gap', 'Gap'], ['border-width', 'Border width'], ['border-style', 'Border style'],
  ['border-radius', 'Radius'], ['object-fit', 'Image fit'], ['object-position', 'Image position'],
  ['background-size', 'Background sizing'], ['background-position', 'Background position'],
  ['display', 'Display'],
  ['translate', 'X and Y position'], ['rotate', 'Rotation'], ['scale', 'Scale'],
  ['opacity', 'Opacity'], ['z-index', 'Layer'], ['align-self', 'Align within parent'],
  ['justify-content', 'Content alignment'], ['align-items', 'Item alignment'], ['flex-direction', 'Direction'],
] as const;

const colors = /^(?:#[\da-f]{3,8}|transparent|currentcolor|white|black|(?:rgba?|hsla?)\([\d.,% /+-]{1,70}\))$/i;
const length = '(?:-?(?:\\d{1,4}(?:\\.\\d{1,3})?|\\.\\d{1,3})(?:px|rem|em|%|vw|vh|svh|ch)?|auto|none|min-content|max-content|fit-content)';
const lengths = new RegExp('^' + length + '(?: ' + length + '){0,3}$');
const alignment = /^(?:normal|start|end|center|stretch|baseline|flex-start|flex-end|space-around|space-between|space-evenly|auto)$/;
const options: Record<string, RegExp> = {
  color: colors, 'background-color': colors, 'border-color': colors, fill: colors, stroke: colors,
  'font-weight': /^(?:[1-9]00|normal|bold)$/,
  'font-style': /^(?:normal|italic|oblique)$/,
  'text-transform': /^(?:none|uppercase|lowercase|capitalize)$/,
  'border-style': /^(?:none|solid|dashed|dotted|double)$/,
  'text-align': /^(?:left|right|center|justify|start|end)$/,
  'object-fit': /^(?:cover|contain|fill|none|scale-down)$/,
  'object-position': /^(?:(?:\d{1,3}%|left|right|top|bottom|center)(?: (?:\d{1,3}%|left|right|top|bottom|center))?)$/,
  'background-position': /^(?:(?:\d{1,3}%|left|right|top|bottom|center)(?: (?:\d{1,3}%|left|right|top|bottom|center))?)$/,
  'background-size': /^(?:cover|contain|auto|\d{1,3}%|\d{1,4}px)$/,
  display: /^(?:block|inline|inline-block|flex|inline-flex|grid|inline-grid)$/,
  translate: /^-?\d{1,4}(?:\.\d{1,2})?px(?: -?\d{1,4}(?:\.\d{1,2})?px)?$/,
  rotate: /^-?\d{1,3}(?:\.\d{1,2})?deg$/,
  scale: /^(?:0(?:\.\d{1,3})?|[1-9](?:\.\d{1,3})?)$/,
  opacity: /^(?:0(?:\.\d{1,3})?|1)$/,
  'z-index': /^-?\d{1,4}$/,
  'align-self': alignment, 'justify-content': alignment, 'align-items': alignment,
  'flex-direction': /^(?:row|row-reverse|column|column-reverse)$/,
};
const allowedStyles = new Set<string>(styleFields.map(([key]) => key));
export function validStyle(property: string, value: string) {
  return allowedStyles.has(property) && (options[property] ?? lengths).test(value);
}

export function safeLink(value: string, media = false): boolean {
  if (!value || value.length > 1500 || /[\u0000-\u0020\\<>"']/.test(value)) return false;
  if (value.startsWith('/') && !value.startsWith('//')) return true;
  if (!media && value.startsWith('#')) return true;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password
      || !media && ['mailto:', 'tel:'].includes(url.protocol);
  } catch {
    return false;
  }
}

export const nodeIdPattern = /^[a-zA-Z0-9._~-]{1,145}$/;
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function srcSet(media: Media) {
  return media.variants?.map(variant => `${variant.src} ${variant.width}w`).join(', ') || undefined;
}

export function inlineStyles(styles?: Styles) {
  return Object.fromEntries(Object.entries(styles ?? {}).map(([name, value]) =>
    [name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase()), value],
  ));
}

export const textElements = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'a', 'button', 'span',
  'em', 'strong', 'small', 'b', 'i', 'li', 'dt', 'dd', 'figcaption', 'label', 'summary',
]);

export function mediaAssetId(path: string, origin: string) {
  if (!safeLink(path, true)) return undefined;
  const url = new URL(path, origin);
  if (url.origin !== origin) return undefined;
  return /^\/media\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/(?:[1-9][0-9]{0,3}\.webp|video\.mp4)$/.exec(url.pathname)?.[1];
}
