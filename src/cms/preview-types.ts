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
  video: string;
  shared: boolean;
  visible: boolean;
  needsInlineBlock: boolean;
  depth: number;
};

export type PreviewEvent =
  | { type: 'orsen:ready' }
  | { type: 'orsen:tree'; nodes: VisualNode[] }
  | { type: 'orsen:select'; id: string }
  | { type: 'orsen:move'; id: string; x: number; y: number }
  | { type: 'orsen:history'; direction: 'undo' | 'redo' }
  | { type: 'orsen:navigate'; path: string }
  | { type: 'orsen:resize'; id: string; width: number; height: number };

export type EditorEvent =
  | { type: 'orsen:draft'; site: SiteDocument }
  | { type: 'orsen:target'; id: string | null; scroll?: boolean }
  | { type: 'orsen:mode'; mode: 'select' | 'move' | 'resize' | 'browse' };
