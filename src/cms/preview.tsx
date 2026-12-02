import { useEffect } from 'react';
import { textElements, type SiteDocument } from './model';
import { movePosition } from './position.mjs';
import { historyShortcut } from './shortcuts.mjs';
import type { EditorEvent, PreviewEvent, VisualNode } from './preview-types';

function nodeById(id: string) {
  return document.querySelector<Element>(`[data-cms-id="${CSS.escape(id)}"]`);
}

function directText(element: Element) {
  if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) return element.placeholder;
  const direct = Array.from(element.childNodes).filter(node => node.nodeType === Node.TEXT_NODE)
    .map(node => node.textContent || '').join('').trim();
  if (!textElements.has(element.tagName.toLowerCase())) return direct;
  if (element instanceof HTMLElement && element.innerText.trim()) {
    return element.innerText.trim().replace(/[ \t]*\n[ \t]*/g, '\n');
  }
  return direct;
}

function describe(element: Element): VisualNode {
  const parent = element.parentElement?.closest('[data-cms-id]');
  let depth = 0;
  for (let item = parent; item; item = item.parentElement?.closest('[data-cms-id]') ?? null) depth++;
  const tag = element.tagName.toLowerCase();
  const text = directText(element);
  const label = element.getAttribute('data-node-label') || (tag === 'img'
    ? element.parentElement?.closest('[data-node-label]')?.getAttribute('data-node-label') : '');
  const box = element.getBoundingClientRect();
  const computed = getComputedStyle(element);
  const childImage = element.querySelector(':scope > img, :scope > picture > img');
  return {
    id: element.getAttribute('data-cms-id')!,
    unit: element.getAttribute('data-cms-unit')!,
    parent: parent?.getAttribute('data-cms-id') ?? null, tag, depth,
    label: label || text.slice(0, 65) || element.getAttribute('aria-label') || element.id || tag,
    text, shared: element.getAttribute('data-cms-shared') === 'true',
    alt: element.getAttribute('alt') ?? element.getAttribute('aria-label') ?? '',
    href: element.getAttribute('href') ?? '',
    source: element.getAttribute(tag === 'video' ? 'poster' : 'src') ?? childImage?.getAttribute('src') ?? '',
    video: element.getAttribute('src') || element.querySelector('source')?.getAttribute('src') || '',
    visible: Boolean(box.width || box.height) && computed.visibility !== 'hidden',
    needsInlineBlock: element instanceof HTMLElement && computed.display === 'inline'
      && !['img', 'video', 'canvas', 'input', 'textarea', 'select', 'iframe', 'embed', 'object', 'audio'].includes(tag),
  };
}

export function PreviewBridge({ onDraft }: { onDraft: (site: SiteDocument) => void }) {
  useEffect(() => {
    if (window.parent === window) return;
    const send = (payload: PreviewEvent) => window.parent.postMessage(payload, window.location.origin);
    const outline = document.createElement('div');
    outline.style.cssText = 'position:fixed;pointer-events:none;z-index:2147483647;border:2px solid #26bdb2;box-shadow:0 0 0 1px #fff9;display:none;box-sizing:border-box';
    outline.setAttribute('aria-hidden', 'true');
    document.body.appendChild(outline);
    let selected: string | null = null;
    let mode: 'select' | 'move' | 'resize' | 'browse' = 'select';
    let frame = 0;
    let queue = 0;
    let pointer: { id: string; startX: number; startY: number; x: number; y: number;
      pointerId: number; width: number; height: number; mode: 'move' | 'resize'; element: HTMLElement | SVGElement;
      translate: string; savedTranslate: string; translatePriority: string; savedDisplay: string; displayPriority: string;
      needsInlineBlock: boolean } | null = null;
    function paint() {
      const box = selected && mode !== 'browse' ? nodeById(selected)?.getBoundingClientRect() : undefined;
      outline.style.display = box && (box.width || box.height) ? 'block' : 'none';
      if (box) {
        outline.style.left = `${box.left}px`;
        outline.style.top = `${box.top}px`;
        outline.style.width = `${Math.max(0, box.width + (pointer?.mode === 'resize' ? pointer.x : 0))}px`;
        outline.style.height = `${Math.max(0, box.height + (pointer?.mode === 'resize' ? pointer.y : 0))}px`;
      }
    }
    function tree() {
      window.clearTimeout(queue);
      queue = window.setTimeout(() => {
        if (pointer) return;
        const nodes = Array.from(document.querySelectorAll('[data-cms-id]:not(source)')).map(describe);
        send({ type: 'orsen:tree', nodes });
        paint();
      }, 80);
    }
    function receive(event: MessageEvent<EditorEvent>) {
      if (event.source !== window.parent || event.origin !== location.origin || !event.data) return;
      if (event.data.type === 'orsen:draft') {
        onDraft(event.data.site);
        tree();
      } else if (event.data.type === 'orsen:target') {
        selected = event.data.id;
        if (selected && event.data.scroll) nodeById(selected)?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        paint();
      } else if (event.data.type === 'orsen:mode') {
        mode = event.data.mode;
        document.body.dataset.cmsTool = mode;
        paint();
      }
    }
    function targetElement(event: Event) {
      return event.target instanceof Element ? event.target.closest('[data-cms-id]') : null;
    }
    function manipulationTarget(event: Event) {
      const target = targetElement(event);
      const current = selected ? nodeById(selected) : null;
      return current && target && current.contains(target) ? current : target;
    }
    function onClick(event: MouseEvent) {
      const target = mode === 'move' || mode === 'resize' ? manipulationTarget(event) : targetElement(event);
      if (mode === 'browse') {
        const link = target?.closest('a');
        if (link && !link.getAttribute('href')?.startsWith('#') && link instanceof HTMLAnchorElement) {
          event.preventDefault();
          event.stopPropagation();
          const url = new URL(link.href, location.href);
          if (url.origin === location.origin) send({ type: 'orsen:navigate', path: url.pathname });
        }
        return;
      }
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      const id = target.getAttribute('data-cms-id')!;
      selected = id;
      paint();
      send({ type: 'orsen:select', id });
    }
    function onPointerDown(event: PointerEvent) {
      if ((mode !== 'move' && mode !== 'resize') || event.button !== 0) return;
      const target = manipulationTarget(event);
      if (!(target instanceof HTMLElement || target instanceof SVGElement)) return;
      event.preventDefault();
      const id = target.getAttribute('data-cms-id')!;
      selected = id;
      const { width, height } = target.getBoundingClientRect();
      const style = target.style;
      pointer = { id, startX: event.clientX, startY: event.clientY, x: 0, y: 0, pointerId: event.pointerId, width, height, mode,
        element: target, translate: getComputedStyle(target).getPropertyValue('translate'),
        savedTranslate: style.getPropertyValue('translate'), translatePriority: style.getPropertyPriority('translate'),
        savedDisplay: style.getPropertyValue('display'), displayPriority: style.getPropertyPriority('display'),
        needsInlineBlock: describe(target).needsInlineBlock };
      target.setPointerCapture?.(event.pointerId);
      paint();
      send({ type: 'orsen:select', id });
    }
    function onPointerMove(event: PointerEvent) {
      if (!pointer || pointer.pointerId !== event.pointerId) return;
      pointer.x = Math.round(event.clientX - pointer.startX);
      pointer.y = Math.round(event.clientY - pointer.startY);
      if (pointer.mode === 'move') {
        if (pointer.needsInlineBlock) pointer.element.style.setProperty('display', 'inline-block', 'important');
        pointer.element.style.setProperty('translate', movePosition(pointer.translate, pointer.x, pointer.y), 'important');
      }
      paint();
    }
    function onPointerUp(event: PointerEvent) {
      if (!pointer || pointer.pointerId !== event.pointerId) return;
      const { id, x, y, mode, width, height, element, savedTranslate, translatePriority, savedDisplay, displayPriority } = pointer;
      pointer = null;
      if (mode === 'move') {
        if (savedTranslate) element.style.setProperty('translate', savedTranslate, translatePriority);
        else element.style.removeProperty('translate');
        if (savedDisplay) element.style.setProperty('display', savedDisplay, displayPriority);
        else element.style.removeProperty('display');
      }
      if (event.type !== 'pointercancel' && (x || y)) {
        if (mode === 'move') send({ type: 'orsen:move', id, x, y });
        else send({ type: 'orsen:resize', id, width: Math.max(1, Math.min(9999, Math.round(width + x))),
          height: Math.max(1, Math.min(9999, Math.round(height + y))) });
      }
      paint();
      tree();
    }
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    }
    function onResize() {
      onScroll();
      tree();
    }
    const observer = new MutationObserver(records => {
      if (records.some(record => record.target !== outline)) tree();
    });
    observer.observe(document.body, { attributes: true, childList: true, characterData: true, subtree: true });
    function preventSubmit(event: SubmitEvent) {
      event.preventDefault();
      event.stopPropagation();
    }
    function onKeyDown(event: KeyboardEvent) {
      const direction = historyShortcut(event);
      if (direction === 'undo' || direction === 'redo') {
        event.preventDefault();
        send({ type: 'orsen:history', direction });
      }
    }
    window.addEventListener('message', receive);
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('submit', preventSubmit, true);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onResize);
    document.addEventListener('click', onClick, true);
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('pointermove', onPointerMove, true);
    document.addEventListener('pointerup', onPointerUp, true);
    document.addEventListener('pointercancel', onPointerUp, true);
    send({ type: 'orsen:ready' });
    tree();
    return () => {
      if (pointer?.mode === 'move') {
        const { element, savedTranslate, translatePriority, savedDisplay, displayPriority } = pointer;
        if (savedTranslate) element.style.setProperty('translate', savedTranslate, translatePriority);
        else element.style.removeProperty('translate');
        if (savedDisplay) element.style.setProperty('display', savedDisplay, displayPriority);
        else element.style.removeProperty('display');
      }
      observer.disconnect();
      window.clearTimeout(queue);
      cancelAnimationFrame(frame);
      outline.remove();
      delete document.body.dataset.cmsTool;
      document.removeEventListener('submit', preventSubmit, true);
      window.removeEventListener('message', receive);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('pointermove', onPointerMove, true);
      document.removeEventListener('pointerup', onPointerUp, true);
      document.removeEventListener('pointercancel', onPointerUp, true);
    };
  }, [onDraft]);
  return null;
}
