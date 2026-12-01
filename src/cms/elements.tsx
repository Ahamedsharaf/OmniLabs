import { cloneElement, createContext, createElement, Fragment, isValidElement, useContext, type ElementType, type ReactElement, type ReactNode } from 'react';
import { cmsHash, ElementScope, useCmsPage } from './context';
import { inlineStyles, srcSet, textElements, type Media } from './model';
import { Blocks } from './blocks';

type Input = Record<string, unknown> & { children?: ReactNode };
export type ElementInput = {
  tag: ElementType;
  input: Input;
  source: string;
  itemKey?: string | number;
};

type ArtOverride = { image?: Media; alt?: string; styles?: Record<string, unknown> };
const PictureReplacement = createContext<ArtOverride | undefined>(undefined);
const nodeId = ({ source, itemKey }: ElementInput, scope: string) =>
  source + '~' + (itemKey == null ? scope : cmsHash(scope + '/' + itemKey));

function cmsChild(child: ReactNode): ElementInput | undefined {
  return isValidElement<ElementInput>(child) && (child.type === CmsHost || child.type === CmsComponent) ? child.props : undefined;
}

function flatten(children: ReactNode): ReactNode[] {
  if (Array.isArray(children)) return children.flatMap(flatten);
  if (isValidElement<{ children: ReactNode }>(children) && children.type === Fragment) return flatten(children.props.children);
  return [children];
}

function orderedChildren(children: ReactNode, order: string[], scope: string): ReactNode {
  const ranks = new Map(order.map((key, index) => [key, index]));
  const slots: number[] = [];
  const ordered: { node: ReactNode; rank: number }[] = [];
  const flat = flatten(children);
  flat.forEach((child, index) => {
    const input = cmsChild(child);
    const rank = input && ranks.get(nodeId(input, scope));
    if (rank !== undefined) {
      slots.push(index);
      ordered.push({ node: child, rank });
    }
  });
  if (slots.length < 2) return children;
  ordered.sort((a, b) => a.rank - b.rank);
  slots.forEach((slot, i) => { flat[slot] = ordered[i].node; });
  return flat;
}

function keyChildren(children: ReactNode, scope: string): ReactNode {
  if (!Array.isArray(children)) return children;
  return children.map((child, index) => {
    if (Array.isArray(child)) return keyChildren(child, scope);
    if (!isValidElement(child) || child.key !== null) return child;
    const input = cmsChild(child);
    return cloneElement(child, { key: input ? nodeId(input, scope) : 'original-' + index });
  });
}

const inlineText = new Set(['span', 'em', 'strong', 'b', 'i', 'u', 's', 'mark', 'sup', 'sub', 'small', 'wbr', 'br', 'del', 'ins']);
function textualChild(child: ReactNode): boolean {
  if (child == null || typeof child === 'boolean' || typeof child === 'string' || typeof child === 'number') return true;
  if (Array.isArray(child)) return child.every(textualChild);
  const input = cmsChild(child);
  return typeof input?.tag === 'string' && inlineText.has(input.tag) && textualChild(input.input.children);
}

function replaceText(children: ReactNode, text: string, aggregate: boolean) {
  if (!aggregate && !Array.isArray(children)) return isValidElement(children) ? [text, children] : text;
  let inserted = false;
  function replace(items: ReactNode[]): ReactNode[] {
    return items.map(child => {
      if (Array.isArray(child)) return replace(child);
      const input = aggregate ? cmsChild(child) : undefined;
      const ownText = typeof child === 'string' || typeof child === 'number';
      if (!ownText && (!input || !textualChild(child))) return child;
      if (inserted) return null;
      inserted = true;
      if (input && !['br', 'wbr'].includes(String(input.tag)) && isValidElement<ElementInput>(child)) {
        return cloneElement(child, { input: { ...input.input, children: text } });
      }
      return text;
    });
  }
  const updated = replace(Array.isArray(children) ? children : [children]);
  return inserted ? updated : [text, ...updated];
}

export function CmsComponent({ tag, source, itemKey, input }: ElementInput) {
  const parent = useContext(ElementScope);
  const id = nodeId({ tag, source, itemKey, input }, parent.scope);
  const scope = cmsHash(id);
  return <ElementScope.Provider value={{ ...parent, scope, unit: parent.unit ?? id }}>
    {createElement(tag, { ...input, children: keyChildren(input.children, scope) })}
  </ElementScope.Provider>;
}

export function CmsHost({ tag, source, itemKey, input }: ElementInput): ReactElement | null {
  const parent = useContext(ElementScope);
  const { page, defaults } = useCmsPage();
  const inherited = useContext(PictureReplacement);
  const id = nodeId({ tag, source, itemKey, input }, parent.scope);
  const unit = parent.unit ?? id;
  const sharedEdit = defaults?.nodes[id];
  const localEdit = page?.nodes[id];
  const patch = localEdit || sharedEdit ? { ...sharedEdit, ...localEdit } : undefined;
  const order = page?.orders[id] ?? defaults?.orders[id];
  const next = { 'data-cms-id': id, 'data-cms-unit': unit, 'data-cms-shared': parent.shared ? 'true' : undefined, ...input };
  const childrenScope = itemKey == null ? parent.scope : cmsHash(id);
  let children: ReactNode = order ? orderedChildren(input.children, order, childrenScope) : input.children;
  const styles: Record<string, unknown> = patch ? {
    ...inlineStyles(sharedEdit?.desktop),
    ...inlineStyles(localEdit?.desktop),
  } : {};
  let actualTag = tag;

  const ownImage = patch?.media;
  if (tag === 'source' && inherited?.image) return null;
  const inspectArtwork = tag === 'picture' && (page || defaults)
    || ownImage || styles.objectPosition || styles.objectFit || patch?.alt !== undefined;
  const artwork = inspectArtwork
    ? flatten(children).map(cmsChild).find(child => child?.tag === 'img' || child?.tag === 'picture')
    : undefined;
  const artworkId = artwork && nodeId(artwork, childrenScope);
  const artworkEdit = artworkId ? page?.nodes[artworkId] ?? defaults?.nodes[artworkId] : undefined;

  if (tag === 'picture' && (ownImage || artworkEdit?.media)) {
    children = <PictureReplacement.Provider value={{
      ...inherited, image: ownImage ?? artworkEdit?.media,
    }}>{children}</PictureReplacement.Provider>;
  }
  if (tag === 'img') {
    const image = ownImage ?? inherited?.image;
    if (image) Object.assign(next, {
      src: image.src, srcSet: srcSet(image),
      sizes: image.variants?.length ? input.sizes ?? '(max-width: 720px) 100vw, 65vw' : undefined,
      width: image.width ?? input.width, height: image.height ?? input.height,
    });
    if (inherited?.alt !== undefined) Object.assign(next, { alt: inherited.alt });
  } else if (tag === 'video' && ownImage) {
    Object.assign(next, { poster: ownImage.src });
  } else if (tag !== 'picture' && artwork && (ownImage || styles.objectPosition || styles.objectFit || patch?.alt !== undefined)) {
    children = <PictureReplacement.Provider value={{
      image: ownImage, alt: patch?.alt,
      styles: Object.fromEntries(Object.entries({
        objectPosition: styles.objectPosition, objectFit: styles.objectFit,
      }).filter(([, value]) => value !== undefined)),
    }}>{children}</PictureReplacement.Provider>;
  } else if (ownImage && tag !== 'picture') {
    styles.backgroundImage = 'url(' + JSON.stringify(ownImage.src) + ')';
    styles.backgroundSize ??= 'cover';
    styles.backgroundPosition ??= 'center';
  }
  if (patch?.hidden) styles.display = 'none';
  if (patch?.text?.includes('\n') && textElements.has(String(tag))) styles.whiteSpace = 'pre-line';
  if (patch || tag === 'img' && inherited?.styles) {
    Object.assign(next, { style: { ...input.style as object, ...(tag === 'img' ? inherited?.styles : undefined), ...styles } });
  }
  if (patch?.text !== undefined) {
    if (tag === 'input' || tag === 'textarea') Object.assign(next, { placeholder: patch.text });
    else {
      children = replaceText(children, patch.text, textElements.has(String(tag)));
      if (/^h[1-6]$/.test(String(tag)) && input['aria-label']) Object.assign(next, { 'aria-label': patch.text });
    }
  }
  if (tag === 'video' && patch?.video) {
    Object.assign(next, { src: patch.video });
    children = flatten(children).filter(child => cmsChild(child)?.tag !== 'source');
  }
  if (patch?.alt !== undefined) {
    Object.assign(next, tag === 'img' ? { alt: patch.alt } : { 'aria-label': patch.alt });
  }
  if (patch?.href && (tag === 'a' || tag === 'button')) {
    actualTag = 'a';
    Object.assign(next, { href: patch.href, type: undefined, onClick: undefined, onPointerEnter: undefined, onFocus: undefined });
  }

  children = keyChildren(children, childrenScope);
  if ((parent.unit || itemKey != null) && children != null && typeof children === 'object') {
    children = <ElementScope.Provider value={{ shared: parent.shared, scope: childrenScope }}>{children}</ElementScope.Provider>;
  }
  const element = createElement(actualTag, { ...next, children });
  const insertions = page?.insertions?.[id] ?? defaults?.insertions?.[id];
  return insertions?.length ? <>{element}<Blocks blocks={insertions} /></> : element;
}
