import { routes } from '../site/routes.mjs';
import {
  blockKinds, entryKinds, entryPath, nodeIdPattern, safeLink, slugPattern, validStyle,
  type Block, type Entry, type Media, type NavigationLink, type NodeEdit, type PageEdit, type SiteDocument, type Styles, type PortfolioVideo,
} from './model';

export class ValidationError extends Error {}

function expect(value: unknown, message: string): asserts value {
  if (!value) throw new ValidationError(message);
}

function record(value: unknown, name: string): Record<string, unknown> {
  expect(value !== null && typeof value === 'object' && !Array.isArray(value), `${name} must be an object.`);
  return value as Record<string, unknown>;
}

function text(value: unknown, name: string, limit: number) {
  expect(typeof value === 'string' && value.length <= limit, `${name} must be text of at most ${limit} characters.`);
  return value;
}

function list(value: unknown, name: string, limit: number): unknown[] {
  expect(Array.isArray(value) && value.length <= limit, `${name} exceeds the limit of ${limit}.`);
  return value;
}

function identifier(value: unknown) {
  const id = text(value, 'Element ID', 145);
  expect(nodeIdPattern.test(id) && !['constructor', 'prototype', '__proto__'].includes(id), 'An element ID is invalid.');
  return id;
}

function dimension(value: unknown): number | undefined {
  if (value === undefined) return undefined;
  expect(typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 10000, 'Image size is invalid.');
  return value;
}

function link(value: unknown, label: string, isMedia = false) {
  const url = text(value, label, 1500);
  expect(safeLink(url, isMedia), `${label} must be a site path or a valid ${isMedia ? 'HTTPS URL' : 'link'}.`);
  return url;
}

function media(value: unknown): Media {
  const item = record(value, 'Image');
  const variants = item.variants === undefined ? undefined : list(item.variants, 'Image sizes', 8).map(raw => {
    const variant = record(raw, 'Image size');
    const width = dimension(variant.width);
    expect(width, 'Image width is missing.');
    return { width, src: link(variant.src, 'Image URL', true) };
  }).sort((a, b) => a.width - b.width);
  return { src: link(item.src, 'Image URL', true), width: dimension(item.width), height: dimension(item.height), variants };
}

function styles(value: unknown): Styles {
  return Object.fromEntries(Object.entries(record(value, 'Style')).map(([property, raw]) => {
    const value = text(raw, property, 100);
    expect(validStyle(property, value), `“${value}” is invalid for ${property}.`);
    return [property, value];
  }));
}

function edit(value: unknown): NodeEdit {
  const item = record(value, 'Element');
  const next: NodeEdit = {};
  if (item.text !== undefined) next.text = text(item.text, 'Element text', 35000);
  if (item.alt !== undefined) next.alt = text(item.alt, 'Alt text', 350);
  if (item.href !== undefined) next.href = link(item.href, 'Destination');
  if (item.media !== undefined) next.media = media(item.media);
  if (item.video !== undefined) next.video = link(item.video, 'Video source', true);
  if (item.hidden !== undefined) {
    expect(typeof item.hidden === 'boolean', 'Element visibility is invalid.');
    next.hidden = item.hidden;
  }
  if (item.desktop !== undefined) next.desktop = styles(item.desktop);
  if (item.mobile !== undefined) next.mobile = styles(item.mobile);
  return next;
}

function blocks(value: unknown): Block[] {
  const results = list(value, 'Blocks', 120).map(raw => {
    const item = record(raw, 'Block');
    const kind = blockKinds.find(kind => kind === item.kind);
    expect(kind, 'Unknown block type.');
    return {
      id: identifier(item.id), kind, title: text(item.title, 'Block title', 200),
      text: text(item.text, 'Block text', 35000),
      href: item.href === undefined ? undefined : link(item.href, 'Block link', kind === 'video'),
      media: item.media === undefined ? undefined : media(item.media),
      alt: item.alt === undefined ? undefined : text(item.alt, 'Alt text', 350),
      style: item.style === undefined ? undefined : styles(item.style),
    };
  });
  expect(new Set(results.map(block => block.id)).size === results.length, 'Block IDs must be unique.');
  return results;
}

export function validateSite(value: unknown): SiteDocument {
  const raw = record(value, 'Website');
  expect(raw.version === 1, 'The editor data uses an unsupported version.');
  const paths = new Set(routes.map(route => route.path));
  const entryIds = new Set<string>();
  const entries: Entry[] = list(raw.entries, 'Entries', 200).map(row => {
    const item = record(row, 'Entry');
    const kind = entryKinds.find(kind => kind === item.kind);
    const slug = text(item.slug, 'URL slug', 95);
    const id = identifier(item.id);
    expect(kind && slugPattern.test(slug), 'Use lowercase letters, numbers, and hyphens in the URL slug.');
    const path = entryPath({ kind, slug });
    expect(!paths.has(path) && !entryIds.has(id) && !/^\/(?:admin|api|media|assets|downloads|images|fonts|videos|404|_cms-shell)$/.test(path),
      `The URL ${path} is reserved or already in use.`);
    paths.add(path);
    entryIds.add(id);
    const title = text(item.title, 'Entry title', 160);
    expect(title.trim(), 'Give every entry a title.');
    return {
      id, kind, slug, title, summary: text(item.summary, 'Summary', 450),
      cover: item.cover === undefined ? undefined : media(item.cover),
      alt: item.alt === undefined ? undefined : text(item.alt, 'Image alt text', 350),
      blocks: blocks(item.blocks),
    };
  });
  const pages = Object.fromEntries(Object.entries(record(raw.pages, 'Pages')).map(([path, rawPage]): [string, PageEdit] => {
    expect(path === '/@shared' || paths.has(path), `Unknown page ${path}.`);
    const page = record(rawPage, 'Page');
    const nodes = Object.entries(record(page.nodes, 'Elements'));
    expect(nodes.length <= 1500, 'This page has too many edited elements.');
    return [path, {
      nodes: Object.fromEntries(nodes.map(([id, item]) => [identifier(id), edit(item)])),
      orders: Object.fromEntries(Object.entries(record(page.orders, 'Layout order')).map(([id, items]) => [
        identifier(id), [...new Set(list(items, 'Element order', 200).map(identifier))],
      ])),
      insertions: page.insertions === undefined ? undefined : Object.fromEntries(
        Object.entries(record(page.insertions, 'Inserted sections')).map(([id, items]) => [identifier(id), blocks(items)]),
      ),
      blocks: blocks(page.blocks),
      title: page.title === undefined ? undefined : text(page.title, 'Page title', 160),
      description: page.description === undefined ? undefined : text(page.description, 'Page description', 450),
      socialImage: page.socialImage === undefined ? undefined : media(page.socialImage),
    }];
  }));
  const linkIds = new Set<string>();
  const links = raw.links === undefined ? undefined : list(raw.links, 'Navigation links', 30).map((raw): NavigationLink => {
    const item = record(raw, 'Navigation link');
    const id = identifier(item.id);
    const label = text(item.label, 'Link label', 65);
    const placement = item.placement;
    expect(placement === 'header' || placement === 'footer', 'Choose the header or footer for this link.');
    expect(label.trim() && !linkIds.has(id), 'Every navigation item needs a unique ID and a label.');
    linkIds.add(id);
    return { id, label, placement, href: link(item.href, 'Navigation destination') };
  });
  const videoIds = new Set<string>();
  const portfolioVideos = raw.portfolioVideos === undefined ? undefined : list(raw.portfolioVideos, 'Portfolio videos', 200).map((value): PortfolioVideo => {
    const video = record(value, 'Portfolio video');
    const id = identifier(video.id);
    const category = video.category;
    expect(category === 'commercial' || category === 'ugc' || category === 'hyper-motion' || category === 'motion', 'Choose a valid video category.');
    expect(!videoIds.has(id), 'Portfolio video IDs must be unique.');
    videoIds.add(id);
    const title = text(video.title, 'Video label', 160);
    expect(title.trim(), 'Give every video a label.');
    return { id, category, title, src: link(video.src, 'Video URL', true), poster: video.poster ? link(video.poster, 'Poster URL', true) : undefined };
  });
  return { version: 1, entries, pages, links, portfolioVideos };
}
