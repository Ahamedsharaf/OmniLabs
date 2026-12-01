import { cloneElement, createContext, createElement, Fragment, isValidElement, useContext, type ElementType, type ReactElement, type ReactNode } from 'react';
import { cmsHash, ElementScope, useCmsPage } from './context';
import { inlineStyles, srcSet, type Media } from './model';
import { Blocks } from './blocks';

type Input = Record<string, unknown> & { children?: ReactNode };
export type ElementInput = {
  tag: ElementType;
  input: Input;
  source: string;
  itemKey?: string | number;
};

const PictureReplacement = createContext<Media | undefined>(undefined);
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

function replaceText(children: ReactNode, text: string) {
  if (!Array.isArray(children)) {
    return isValidElement(children) ? [text, children] : text;
  }
  let inserted = false;
  function replace(items: ReactNode[]): ReactNode[] {
    return items.map(child => {
      if (Array.isArray(child)) return replace(child);
      if (typeof child !== 'string' && typeof child !== 'number') return child;
      if (inserted) return null;
      inserted = true;
      return text;
    });
  }
  const updated = replace(children);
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
  const inheritedImage = useContext(PictureReplacement);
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
    ...(input.style as Record<string, unknown> | undefined),
    ...inlineStyles(sharedEdit?.desktop),
    ...inlineStyles(localEdit?.desktop),
  } : {};
  let actualTag = tag;

  const ownImage = patch?.media;
  if (tag === 'source' && inheritedImage) return null;
  if (tag === 'picture') {
    const img = flatten(children).map(cmsChild).find(child => child?.tag === 'img');
    const imgId = img && nodeId(img, childrenScope);
    const replacement = ownImage || (imgId && (page?.nodes[imgId]?.media ?? defaults?.nodes[imgId]?.media));
    if (replacement) children = <PictureReplacement.Provider value={replacement}>{children}</PictureReplacement.Provider>;
  }
  if (tag === 'img' && (ownImage || inheritedImage)) {
    const image = (ownImage ?? inheritedImage)!;
    Object.assign(next, {
      src: image.src, srcSet: srcSet(image),
      sizes: image.variants?.length ? input.sizes ?? '(max-width: 720px) 100vw, 65vw' : undefined,
      width: image.width ?? input.width, height: image.height ?? input.height,
    });
  } else if (tag === 'video' && ownImage) {
    Object.assign(next, { poster: ownImage.src });
  } else if (ownImage && !['img', 'picture', 'source'].includes(String(tag))) {
    styles.backgroundImage = 'url(' + JSON.stringify(ownImage.src) + ')';
    styles.backgroundSize ??= 'cover';
    styles.backgroundPosition ??= 'center';
  }
  if (patch?.hidden) styles.display = 'none';
  if (patch) Object.assign(next, { style: styles });
  if (patch?.text !== undefined) {
    if (tag === 'input' || tag === 'textarea') Object.assign(next, { placeholder: patch.text });
    else children = replaceText(children, patch.text);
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
