import type { SiteDocument } from './model';

export type VisualNode = {
  id: string;
  unit: string;
  parent: string | null;
  tag: string;
  label: string;
  text: string;
  href: string;
  alt: string;
  source: string;
  shared: boolean;
  visible: boolean;
  depth: number;
};

export type PreviewEvent =
  | { type: 'orsen:ready' }
  | { type: 'orsen:tree'; nodes: VisualNode[] }
  | { type: 'orsen:select'; id: string }
  | { type: 'orsen:move'; id: string; x: number; y: number }
  | { type: 'orsen:reorder'; id: string; target: string };

export type EditorEvent =
  | { type: 'orsen:draft'; site: SiteDocument }
  | { type: 'orsen:target'; id: string | null; scroll?: boolean }
  | { type: 'orsen:mode'; mode: 'select' | 'move' | 'browse' };
