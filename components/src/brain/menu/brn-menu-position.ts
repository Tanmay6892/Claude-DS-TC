// Brain (headless) menu helpers on top of @angular/cdk/menu.
// CDK already gives us the hard parts of the WAI-ARIA menu pattern: roles, arrow keys with wrap,
// Home/End, typeahead, Escape, Tab, submenu open/close with ArrowRight/ArrowLeft, focus return to the
// trigger, outside-click close, and overlay positioning. This file adds side/align placement with
// collision fallbacks (flip to the opposite side, then the other alignments), like Spartan's brain/core.
import { InjectionToken, type Signal } from '@angular/core';
import type { ConnectedPosition } from '@angular/cdk/overlay';

export type MenuSide = 'top' | 'right' | 'bottom' | 'left';
export type MenuAlign = 'start' | 'center' | 'end';

/** Provided by triggers so the opened content knows which side it was asked to open on and who labels it. */
export interface MenuTriggerRef { side: Signal<MenuSide>; triggerId: string }
export const MENU_SIDE = new InjectionToken<MenuTriggerRef>('MENU_SIDE');

let nextTriggerId = 0;
/** Gives a trigger element an id (keeping one you set) so its menu can use aria-labelledby. */
export function ensureTriggerId(el: HTMLElement): string {
  if (!el.id) el.id = `brn-menu-trigger-${nextTriggerId++}`;
  return el.id;
}

const OPPOSITE: Record<MenuSide, MenuSide> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

function one(side: MenuSide, align: MenuAlign): ConnectedPosition {
  const vertical = side === 'top' || side === 'bottom';
  if (vertical) {
    const x = align === 'center' ? 'center' : align;
    return { originX: x, overlayX: x, originY: side === 'bottom' ? 'bottom' : 'top', overlayY: side === 'bottom' ? 'top' : 'bottom' };
  }
  const y = align === 'center' ? 'center' : align === 'start' ? 'top' : 'bottom';
  return { originY: y, overlayY: y, originX: side === 'right' ? 'end' : 'start', overlayX: side === 'right' ? 'start' : 'end' };
}

/**
 * Ordered position list for the CDK overlay. The overlay uses the first that fits:
 * preferred side + align, then the opposite side, then the other alignments on both sides.
 */
export function createMenuPosition(align: MenuAlign, side: MenuSide): ConnectedPosition[] {
  const aligns: MenuAlign[] = [align, ...(['start', 'end', 'center'] as MenuAlign[]).filter((a) => a !== align)];
  const list: ConnectedPosition[] = [];
  for (const a of aligns) for (const s of [side, OPPOSITE[side]]) list.push(one(s, a));
  return list;
}

/** Reads the side the overlay actually used, from the transform-origin CDK writes on the content. */
export function sideFromTransformOrigin(origin: string, fallback: MenuSide): MenuSide {
  if (!origin) return fallback;
  const [x, y] = origin.split(' ');
  if (fallback === 'top' || fallback === 'bottom') return y === 'top' ? 'bottom' : y === 'bottom' ? 'top' : fallback;
  return x === 'left' ? 'right' : x === 'right' ? 'left' : fallback;
}
