// Brain (headless) Toast: a service with the queue, timers and announcements, no styles or DOM.
// Same idea as Spartan's sonner (ngx-sonner): call it from anywhere, render once with a toaster.
//   inject(BrnToastService).show({ title: 'Ticket saved', variant: 'success' })
// Timers pause while the toaster is hovered or has focus, and while the tab is hidden (WCAG 2.2.1).
// Text is announced through live regions the toaster renders up front, so screen readers hear each
// toast once: role=status (polite) for most, role=alert (assertive) for danger.
import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';

export type ToastVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface ToastAction {
  label: string;
  /** Runs on click. The toast closes afterwards unless this returns false. */
  onClick: () => void | boolean;
}

export interface ToastOptions {
  /** Short message. Required. */
  title: string;
  description?: string;
  variant?: ToastVariant;
  /** Milliseconds before it closes. Default 5000, 10000 with an action. Infinity keeps it until dismissed. */
  duration?: number;
  action?: ToastAction;
  /** Show the close button. Default true. */
  dismissible?: boolean;
  /** Reuse an id to update a toast in place instead of stacking a new one. */
  id?: string;
}

export interface ToastItem extends Required<Pick<ToastOptions, 'title' | 'variant' | 'duration' | 'dismissible'>> {
  id: string;
  description?: string;
  action?: ToastAction;
  /** 'open' while shown, 'closing' while its exit animation runs. */
  state: 'open' | 'closing';
  createdAt: number;
}

interface Timer { remaining: number; started: number; handle: ReturnType<typeof setTimeout> | null; }

let seq = 0;

@Injectable({ providedIn: 'root' })
export class BrnToastService {
  private readonly _items = signal<ToastItem[]>([]);
  private readonly _timers = new Map<string, Timer>();
  private _hoverOrFocus = false;
  private _hidden = false;
  private _visible = 3;

  /** All toasts, newest first. */
  readonly toasts = this._items.asReadonly();
  /** Text for the polite and assertive live regions. */
  readonly politeMessage = signal('');
  readonly assertiveMessage = signal('');
  readonly paused = signal(false);

  /** How many toasts show at once (the toaster sets this). Older ones wait, with their timers stopped. */
  readonly visibleLimit = signal(3);
  readonly visible = computed(() => this._items().slice(0, this.visibleLimit()));

  constructor() {
    const doc = inject(DOCUMENT);
    const onVis = () => { this._hidden = doc.visibilityState === 'hidden'; this._sync(); };
    doc.addEventListener('visibilitychange', onVis);
    inject(DestroyRef).onDestroy(() => doc.removeEventListener('visibilitychange', onVis));
  }

  show(o: ToastOptions): string {
    const id = o.id ?? `toast-${++seq}`;
    const item: ToastItem = {
      id, title: o.title, description: o.description, variant: o.variant ?? 'neutral', action: o.action,
      dismissible: o.dismissible ?? true, duration: o.duration ?? (o.action ? 10000 : 5000), state: 'open', createdAt: Date.now(),
    };
    const exists = this._items().some((t) => t.id === id);
    this._items.update((list) => (exists ? list.map((t) => (t.id === id ? item : t)) : [item, ...list]));
    this._clear(id);
    this._timers.set(id, { remaining: item.duration, started: 0, handle: null });
    this._announce(item);
    this._sync();
    return id;
  }
  neutral(title: string, o: Omit<ToastOptions, 'title' | 'variant'> = {}) { return this.show({ ...o, title, variant: 'neutral' }); }
  info(title: string, o: Omit<ToastOptions, 'title' | 'variant'> = {}) { return this.show({ ...o, title, variant: 'info' }); }
  success(title: string, o: Omit<ToastOptions, 'title' | 'variant'> = {}) { return this.show({ ...o, title, variant: 'success' }); }
  warning(title: string, o: Omit<ToastOptions, 'title' | 'variant'> = {}) { return this.show({ ...o, title, variant: 'warning' }); }
  danger(title: string, o: Omit<ToastOptions, 'title' | 'variant'> = {}) { return this.show({ ...o, title, variant: 'danger' }); }

  /** Start closing a toast (or all). The toaster removes it when its exit animation ends. */
  dismiss(id?: string) {
    const ids = id ? [id] : this._items().map((t) => t.id);
    for (const i of ids) this._clear(i);
    this._items.update((list) => list.map((t) => (ids.includes(t.id) ? { ...t, state: 'closing' as const } : t)));
    // Fallback if no animation runs (e.g. the toaster isn't rendered).
    setTimeout(() => ids.forEach((i) => this.remove(i)), 400);
  }
  /** Remove immediately. */
  remove(id: string) {
    this._clear(id);
    if (this._items().some((t) => t.id === id)) { this._items.update((list) => list.filter((t) => t.id !== id)); this._sync(); }
  }
  runAction(t: ToastItem) { if (t.action?.onClick() !== false) this.dismiss(t.id); }

  /** The toaster reports pointer hover and focus inside it. */
  setInteracting(v: boolean) { this._hoverOrFocus = v; this._sync(); }
  setVisibleLimit(n: number) { this._visible = Math.max(1, n); this.visibleLimit.set(this._visible); this._sync(); }

  private _announce(t: ToastItem) {
    const text = [t.title, t.description].filter(Boolean).join('. ');
    const target = t.variant === 'danger' ? this.assertiveMessage : this.politeMessage;
    // Clear first so the same text is announced again if it repeats.
    target.set('');
    setTimeout(() => target.set(text), 50);
  }

  // Run timers only for visible, open toasts and only when nobody is reading or hovering them.
  private _sync() {
    const pause = this._hoverOrFocus || this._hidden;
    this.paused.set(pause);
    const visibleIds = new Set(this._items().slice(0, this._visible).filter((t) => t.state === 'open').map((t) => t.id));
    for (const [id, tm] of this._timers) {
      const run = !pause && visibleIds.has(id) && Number.isFinite(tm.remaining);
      if (run && !tm.handle) {
        tm.started = Date.now();
        tm.handle = setTimeout(() => { tm.handle = null; this.dismiss(id); }, tm.remaining);
      } else if (!run && tm.handle) {
        clearTimeout(tm.handle); tm.handle = null;
        tm.remaining = Math.max(0, tm.remaining - (Date.now() - tm.started));
      }
    }
  }
  private _clear(id: string) {
    const tm = this._timers.get(id);
    if (tm?.handle) clearTimeout(tm.handle);
    this._timers.delete(id);
  }
}
