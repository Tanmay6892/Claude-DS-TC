// Brain (headless) Tooltip, following the WAI-ARIA APG tooltip pattern and WCAG 1.4.13 (content on
// hover or focus). No styles.
//   - Opens on pointer hover after showDelay, and at once on keyboard focus (:focus-visible).
//   - Hoverable: the pointer can move onto the tooltip without it closing. Dismissable: Escape closes it
//     without moving focus (and without closing a dialog or popover it sits in). Persistent: it stays
//     until hover or focus leaves, Escape, or a click on the trigger.
//   - Text content is wired with CDK's AriaDescriber: the trigger gets aria-describedby pointing at a
//     hidden message that always exists, so screen readers read it on focus even before the tooltip
//     shows. The visible copy is then aria-hidden to avoid a double read. Template content is linked
//     with aria-describedby to the visible role="tooltip" element while it is open.
//   - Moving quickly from one trigger to the next skips the delay (like native toolbars).
// Rendered in a CDK overlay with side/align placement and collision fallbacks from @ds/brain/menu.
import {
  ChangeDetectionStrategy, Component, ComponentRef, Directive, ElementRef, Injector, OnDestroy, TemplateRef,
  booleanAttribute, effect, inject, input, numberAttribute, output, signal, untracked,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { AriaDescriber } from '@angular/cdk/a11y';
import {
  createFlexibleConnectedPositionStrategy, createOverlayRef, createRepositionScrollStrategy,
  type ConnectionPositionPair, type FlexibleConnectedPositionStrategy, type OverlayRef,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { createMenuPosition, type MenuAlign, type MenuSide } from '@ds/brain/menu';

let nextId = 0;
/** When the last tooltip closed; a new one opening within SKIP_DELAY_MS shows at once. */
let lastClosedAt = 0;
const SKIP_DELAY_MS = 300;
/** Gap between trigger and tooltip, in px (CDK positions take numbers). */
const OFFSET = 8;

export type TooltipContent = string | TemplateRef<unknown> | null | undefined;

/** Which side the overlay actually used, after collision handling. */
export function sideFromPair(p: ConnectionPositionPair, fallback: MenuSide): MenuSide {
  if (p.originY === 'top' && p.overlayY === 'bottom') return 'top';
  if (p.originY === 'bottom' && p.overlayY === 'top') return 'bottom';
  if (p.originX === 'start' && p.overlayX === 'end') return 'left';
  if (p.originX === 'end' && p.overlayX === 'start') return 'right';
  return fallback;
}

/** Positions for a side and alignment, each offset away from the trigger. */
export function tooltipPositions(side: MenuSide, align: MenuAlign, offset = OFFSET) {
  return createMenuPosition(align, side).map((p) => ({
    ...p,
    offsetY: p.originY === 'top' && p.overlayY === 'bottom' ? -offset : p.originY === 'bottom' && p.overlayY === 'top' ? offset : 0,
    offsetX: p.originX === 'start' && p.overlayX === 'end' ? -offset : p.originX === 'end' && p.overlayX === 'start' ? offset : 0,
  }));
}

/** The floating element. Rendered by BrnTooltipTrigger; the helm layer styles it through panelClass. */
@Component({
  selector: 'brn-tooltip-panel',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'tooltip',
    '[id]': 'id',
    '[class]': 'panelClass()',
    '[attr.aria-hidden]': 'describedElsewhere() ? "true" : null',
    '[attr.data-side]': 'side()',
    '(mouseenter)': 'trigger?.cancelHide()',
    '(mouseleave)': 'trigger?.scheduleHide()',
  },
  template: `@if (template(); as t) { <ng-container [ngTemplateOutlet]="t" /> } @else { {{ text() }} }`,
})
export class BrnTooltipPanel {
  readonly id = `brn-tooltip-${nextId++}`;
  readonly text = signal('');
  readonly template = signal<TemplateRef<unknown> | null>(null);
  readonly side = signal<MenuSide>('top');
  readonly panelClass = signal('');
  /** True when AriaDescriber already describes the trigger with the same text. */
  readonly describedElsewhere = signal(false);
  trigger: BrnTooltipTrigger | null = null;
}

@Directive({
  selector: '[brnTooltipTrigger]',
  exportAs: 'brnTooltipTrigger',
  host: {
    '[attr.data-tooltip-state]': 'isOpen() ? "open" : "closed"',
    '(mouseenter)': 'show()',
    '(mouseleave)': 'scheduleHide()',
    '(focusin)': '_onFocus()',
    '(focusout)': 'scheduleHide()',
    '(pointerdown)': 'hide(true)',
    '(click)': 'hide(true)',
  },
})
export class BrnTooltipTrigger implements OnDestroy {
  /** The tooltip: a short string (preferred) or a template for richer, still non-interactive, content. */
  readonly content = input<TooltipContent>(null, { alias: 'brnTooltipTrigger' });
  /** Preferred side. Flips to the opposite side when there isn't room. */
  readonly tooltipSide = input<MenuSide>('top');
  readonly tooltipAlign = input<MenuAlign>('center');
  /** Hover delay before showing, ms. Keyboard focus shows at once. */
  readonly showDelay = input(500, { transform: numberAttribute });
  /** Delay before hiding once hover or focus leaves, ms. Gives the pointer time to reach the tooltip. */
  readonly hideDelay = input(100, { transform: numberAttribute });
  /** Turns the tooltip off (and removes its description). */
  readonly tooltipDisabled = input(false, { transform: booleanAttribute });
  /** Emits true when the tooltip shows and false when it hides. */
  readonly tooltipOpenChange = output<boolean>();

  /** Class for the floating element. Set by the helm layer. */
  readonly panelClass = signal('');
  readonly isOpen = signal(false);

  private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly _injector = inject(Injector);
  private readonly _describer = inject(AriaDescriber);
  private _overlay: OverlayRef | null = null;
  private _strategy: FlexibleConnectedPositionStrategy | null = null;
  private _panel: ComponentRef<BrnTooltipPanel> | null = null;
  private _showTimer: ReturnType<typeof setTimeout> | undefined;
  private _hideTimer: ReturnType<typeof setTimeout> | undefined;
  private _described: string | null = null;
  private readonly _onKeydown = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !this.isOpen()) return;
    // Escape closes the tooltip only: mark it handled so an enclosing dialog or popover stays open.
    e.preventDefault();
    e.stopImmediatePropagation();
    this.hide(true);
  };

  constructor() {
    // Keep the always-present description in step with the text.
    effect(() => {
      const c = this.content();
      const off = this.tooltipDisabled();
      untracked(() => {
        if (this._described) { this._describer.removeDescription(this._el, this._described); this._described = null; }
        if (!off && typeof c === 'string' && c.trim()) { this._describer.describe(this._el, c); this._described = c; }
        if (off || !this._hasContent()) this.hide(true);
        else if (this._panel) this._syncPanel();
      });
    });
  }

  /** Show after the hover delay (or at once when another tooltip just closed). */
  show(delay = this.showDelay()) {
    clearTimeout(this._hideTimer);
    if (this.tooltipDisabled() || !this._hasContent() || this.isOpen()) return;
    clearTimeout(this._showTimer);
    if (Date.now() - lastClosedAt < SKIP_DELAY_MS) delay = 0;
    if (delay <= 0) this._open();
    else this._showTimer = setTimeout(() => this._open(), delay);
  }

  /** Hide after hideDelay, or at once with immediate = true. */
  hide(immediate = false) {
    clearTimeout(this._showTimer);
    clearTimeout(this._hideTimer);
    if (!this.isOpen()) return;
    if (immediate) this._close();
    else this._hideTimer = setTimeout(() => this._close(), this.hideDelay());
  }

  scheduleHide() { clearTimeout(this._showTimer); this.hide(false); }
  cancelHide() { clearTimeout(this._hideTimer); }

  protected _onFocus() {
    // Keyboard focus shows at once; focus from a mouse click does not (the click just closed it).
    let visible = true;
    try { visible = this._el.matches(':focus-visible') || !!this._el.querySelector(':focus-visible'); } catch { /* old browsers */ }
    if (visible) this.show(0);
  }

  private _hasContent() {
    const c = this.content();
    return typeof c === 'string' ? !!c.trim() : !!c;
  }

  private _open() {
    if (this.isOpen() || !this._el.isConnected) return;
    if (!this._overlay) {
      this._strategy = createFlexibleConnectedPositionStrategy(this._injector, this._el)
        .withFlexibleDimensions(false).withPush(false).withViewportMargin(OFFSET);
      this._strategy.positionChanges.subscribe((c) => this._panel?.instance.side.set(sideFromPair(c.connectionPair, this.tooltipSide())));
      this._overlay = createOverlayRef(this._injector, {
        positionStrategy: this._strategy,
        scrollStrategy: createRepositionScrollStrategy(this._injector, { scrollThrottle: 20 }),
        panelClass: 'brn-tooltip-pane',
      });
    }
    this._strategy!.withPositions(tooltipPositions(this.tooltipSide(), this.tooltipAlign()));
    this._panel = this._overlay.attach(new ComponentPortal(BrnTooltipPanel, null, this._injector));
    this._panel.instance.trigger = this;
    this._panel.instance.side.set(this.tooltipSide());
    this._syncPanel();
    this._panel.changeDetectorRef.detectChanges();
    this._overlay.updatePosition();
    document.addEventListener('keydown', this._onKeydown, true);
    this.isOpen.set(true);
    this.tooltipOpenChange.emit(true);
  }

  private _syncPanel() {
    const p = this._panel!.instance;
    const c = this.content();
    p.panelClass.set(this.panelClass());
    p.template.set(c instanceof TemplateRef ? c : null);
    p.text.set(typeof c === 'string' ? c : '');
    p.describedElsewhere.set(typeof c === 'string');
    // Template content: describe the trigger by the visible tooltip while it is open.
    this._setTemplateDescription(c instanceof TemplateRef ? p.id : null);
  }

  private _templateDescId: string | null = null;
  private _setTemplateDescription(id: string | null) {
    const ids = (this._el.getAttribute('aria-describedby') ?? '').split(/\s+/).filter((x) => x && x !== this._templateDescId);
    if (id) ids.push(id);
    this._templateDescId = id;
    if (ids.length) this._el.setAttribute('aria-describedby', ids.join(' '));
    else this._el.removeAttribute('aria-describedby');
  }

  private _close() {
    document.removeEventListener('keydown', this._onKeydown, true);
    this._setTemplateDescription(null);
    this._overlay?.detach();
    this._panel = null;
    lastClosedAt = Date.now();
    this.isOpen.set(false);
    this.tooltipOpenChange.emit(false);
  }

  ngOnDestroy() {
    clearTimeout(this._showTimer);
    clearTimeout(this._hideTimer);
    document.removeEventListener('keydown', this._onKeydown, true);
    if (this._described) this._describer.removeDescription(this._el, this._described);
    this._overlay?.dispose();
  }
}
