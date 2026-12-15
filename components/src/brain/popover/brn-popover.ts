// Brain (headless) Popover: a non-modal dialog anchored to its trigger, in a CDK overlay. No styles.
// Follows the WAI-ARIA APG dialog pattern for the content and the disclosure pattern for the trigger.
//   - Trigger: aria-haspopup="dialog", aria-expanded, aria-controls (while open). Click toggles.
//   - Content: role="dialog", labelled by its title and described by its description when present.
//   - Open: focus moves into the popover (first tabbable element, or the panel itself).
//   - Escape closes and returns focus to the trigger. A click outside closes without moving focus.
//   - Non-modal (default): the page stays usable. Tab past the last element (or Shift+Tab before the
//     first) closes the popover and continues from the trigger, so focus never lands at the end of the page.
//   - modal: focus is trapped inside, aria-modal="true", and a click on the (transparent) backdrop closes.
// Placement uses side/align with collision fallbacks from @ds/brain/menu.
import {
  Directive, ElementRef, Injector, forwardRef, OnDestroy, TemplateRef, ViewContainerRef, booleanAttribute, computed,
  contentChild, effect, inject, input, model, output, signal, untracked, afterNextRender,
} from '@angular/core';
import { FocusTrapFactory, InteractivityChecker, type FocusTrap } from '@angular/cdk/a11y';
import {
  createFlexibleConnectedPositionStrategy, createOverlayRef, createRepositionScrollStrategy,
  type FlexibleConnectedPositionStrategy, type OverlayRef,
} from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { type MenuAlign, type MenuSide } from '@ds/brain/menu';
import { sideFromPair, tooltipPositions } from '@ds/brain/tooltip';
import { Subscription } from 'rxjs';

let nextId = 0;
const uid = (p: string) => `${p}-${nextId++}`;
const OFFSET = 8;
const TABBABLE = 'a[href], area[href], button, input, select, textarea, iframe, [tabindex], [contenteditable="true"], audio[controls], video[controls], summary';

/** Template for the popover content: <hlm-popover-content *brnPopoverContent>. */
@Directive({ selector: '[brnPopoverContent]' })
export class BrnPopoverContent<T = unknown> {
  readonly template = inject<TemplateRef<T>>(TemplateRef);
}

@Directive({ selector: '[brnPopover], brn-popover', exportAs: 'brnPopover' })
export class BrnPopover implements OnDestroy {
  /** Open state. Two-way bindable: [(open)]. */
  readonly open = model(false);
  /** Preferred side. Flips when there isn't room. */
  readonly side = input<MenuSide>('bottom');
  readonly align = input<MenuAlign>('start');
  /** Trap focus inside and block the page behind a transparent backdrop. Default false (non-modal). */
  readonly modal = input(false, { transform: booleanAttribute });
  /** Where focus goes on open: 'first-tabbable' (default), 'dialog' (the panel itself) or a CSS selector inside. */
  readonly autoFocus = input<'first-tabbable' | 'dialog' | string>('first-tabbable');
  /** Return focus to the trigger on Escape and close buttons. Default true. */
  readonly restoreFocus = input(true, { transform: booleanAttribute });
  /** Close when the pointer goes down outside the popover and its trigger. Default true. */
  readonly closeOnOutsideClick = input(true, { transform: booleanAttribute });
  readonly opened = output<void>();
  readonly closed = output<void>();

  readonly id = uid('brn-popover');
  readonly isOpen = signal(false);
  /** The side actually used after collision handling. */
  readonly actualSide = signal<MenuSide>('bottom');
  readonly labelledBy = signal<string | null>(null);
  readonly describedBy = signal<string | null>(null);
  /** Helm sets these to style the pane and backdrop. */
  readonly panelClass = signal<string[]>([]);
  readonly backdropClass = signal<string[]>([]);

  readonly trigger = contentChild<BrnPopoverTrigger>(forwardRef(() => BrnPopoverTrigger));
  private readonly _content = contentChild(BrnPopoverContent);
  private readonly _vcr = inject(ViewContainerRef);
  private readonly _injector = inject(Injector);
  private readonly _traps = inject(FocusTrapFactory);
  private readonly _checker = inject(InteractivityChecker);
  private _overlay: OverlayRef | null = null;
  private _strategy: FlexibleConnectedPositionStrategy | null = null;
  private _trap: FocusTrap | null = null;
  private _subs = new Subscription();
  private _restoreOnClose = true;

  constructor() {
    effect(() => {
      const want = this.open();
      untracked(() => { if (want && !this.isOpen()) this._attach(); else if (!want && this.isOpen()) this._detach(); });
    });
  }

  show() { this.open.set(true); }
  toggle() { this.open.update((v) => !v); }
  /** Close. focus: return focus to the trigger (defaults to restoreFocus). */
  close(focus = this.restoreFocus()) {
    if (!this.isOpen()) return;
    this._restoreOnClose = focus;
    this.open.set(false);
  }

  /** The panel element (role="dialog") while open. */
  get panel(): HTMLElement | null { return this._overlay?.overlayElement.querySelector<HTMLElement>('[data-brn-popover-panel]') ?? null; }

  private _attach() {
    const content = this._content();
    const trigger = this.trigger()?.el;
    if (!content || !trigger) { this.open.set(false); return; }
    // A fresh overlay per opening, so modal, side and classes always match the current inputs.
    this._strategy = createFlexibleConnectedPositionStrategy(this._injector, trigger)
      .withFlexibleDimensions(false).withPush(true).withViewportMargin(OFFSET)
      .withPositions(tooltipPositions(this.side(), this.align(), OFFSET));
    this._strategy.positionChanges.subscribe((c) => this.actualSide.set(sideFromPair(c.connectionPair, this.side())));
    this._overlay = createOverlayRef(this._injector, {
      positionStrategy: this._strategy,
      scrollStrategy: createRepositionScrollStrategy(this._injector),
      panelClass: this.panelClass(),
      hasBackdrop: this.modal(),
      backdropClass: this.backdropClass(),
    });
    this.actualSide.set(this.side());
    this._restoreOnClose = this.restoreFocus();
    this._overlay.attach(new TemplatePortal(content.template, this._vcr, undefined, this._injector));
    this.isOpen.set(true);

    const ov = this._overlay;
    this._subs = new Subscription();
    this._subs.add(ov.keydownEvents().subscribe((e) => {
      if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); this.close(true); }
    }));
    this._subs.add(ov.outsidePointerEvents().subscribe((e) => {
      if (this.modal() || !this.closeOnOutsideClick()) return;
      if (trigger.contains(e.target as Node)) return; // the trigger toggles itself
      this.close(false);
    }));
    this._subs.add(ov.backdropClick().subscribe(() => this.close(false)));

    afterNextRender(() => {
      ov.updatePosition();
      const panel = this.panel ?? ov.overlayElement;
      this._trap = this._traps.create(panel);
      this._trap.enabled = this.modal();
      const target = this.autoFocus();
      if (target === 'dialog') panel.focus();
      else if (target === 'first-tabbable') { if (!this._trap.focusFirstTabbableElement()) panel.focus(); }
      else (panel.querySelector<HTMLElement>(target) ?? panel).focus();
      this.opened.emit();
    }, { injector: this._injector });
  }

  private _detach() {
    const panel = this.panel;
    const focusWasInside = !!panel && (panel.contains(document.activeElement) || document.activeElement === document.body);
    this._subs.unsubscribe();
    this._trap?.destroy();
    this._trap = null;
    this._overlay?.dispose();
    this._overlay = null;
    this.isOpen.set(false);
    if (this._restoreOnClose && focusWasInside) this.trigger()?.el.focus();
    this.closed.emit();
  }

  /** Non-modal Tab handling: leaving the popover closes it and continues from the trigger. */
  handleTab(e: KeyboardEvent) {
    if (e.key !== 'Tab' || this.modal() || !this.panel) return;
    const panel = this.panel;
    const items = [...panel.querySelectorAll<HTMLElement>(TABBABLE)].filter((el) => this._checker.isFocusable(el) && this._checker.isTabbable(el));
    const first = items[0], last = items[items.length - 1];
    const active = document.activeElement as HTMLElement | null;
    const leavingBack = e.shiftKey && (!items.length || active === first || active === panel);
    const leavingForward = !e.shiftKey && (!items.length || active === last);
    if (!leavingBack && !leavingForward) return;
    e.preventDefault();
    const trigger = this.trigger()?.el;
    this._restoreOnClose = false;
    this.open.set(false);
    if (!trigger) return;
    if (leavingBack) { trigger.focus(); return; }
    // Focus the next tabbable element after the trigger in the page.
    const all = [...document.querySelectorAll<HTMLElement>(TABBABLE)].filter((el) =>
      !el.closest('.cdk-overlay-container') && this._checker.isFocusable(el) && this._checker.isTabbable(el));
    const i = all.indexOf(trigger);
    (all[i + 1] ?? trigger).focus();
  }

  ngOnDestroy() {
    this._subs.unsubscribe();
    this._trap?.destroy();
    this._overlay?.dispose();
  }
}

/** Opens and closes the parent brnPopover / hlm-popover. Put it on a <button>. */
@Directive({
  selector: 'button[brnPopoverTrigger]',
  exportAs: 'brnPopoverTrigger',
  host: {
    'aria-haspopup': 'dialog',
    '[attr.aria-expanded]': '_popover.isOpen() ? "true" : "false"',
    '[attr.aria-controls]': '_popover.isOpen() ? _popover.id : null',
    '[attr.data-state]': '_popover.isOpen() ? "open" : "closed"',
    '(click)': '_popover.toggle()',
  },
})
export class BrnPopoverTrigger {
  protected readonly _popover = inject(BrnPopover);
  readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}

/** The panel: role="dialog" plus labelling. The helm content component uses it as a host directive. */
@Directive({
  selector: '[brnPopoverPanel]',
  host: {
    'data-brn-popover-panel': '',
    role: 'dialog',
    tabindex: '-1',
    '[id]': '_popover.id',
    '[attr.aria-modal]': '_popover.modal() ? "true" : null',
    '[attr.aria-labelledby]': '_popover.labelledBy()',
    '[attr.aria-describedby]': '_popover.describedBy()',
    '[attr.data-side]': '_popover.actualSide()',
    '(keydown)': '_popover.handleTab($event)',
  },
})
export class BrnPopoverPanel {
  protected readonly _popover = inject(BrnPopover);
}

/** Closes the popover it is in and returns focus to the trigger. */
@Directive({ selector: 'button[brnPopoverClose]', exportAs: 'brnPopoverClose', host: { '(click)': '_popover.close(true)' } })
export class BrnPopoverClose {
  protected readonly _popover = inject(BrnPopover);
}

/** Names the popover: its id becomes the panel's aria-labelledby. */
@Directive({ selector: '[brnPopoverTitle]', host: { '[id]': 'id' } })
export class BrnPopoverTitle implements OnDestroy {
  readonly id = uid('brn-popover-title');
  private readonly _popover = inject(BrnPopover);
  constructor() { this._popover.labelledBy.set(this.id); }
  ngOnDestroy() { if (this._popover.labelledBy() === this.id) this._popover.labelledBy.set(null); }
}

/** Describes the popover: its id becomes the panel's aria-describedby. */
@Directive({ selector: '[brnPopoverDescription]', host: { '[id]': 'id' } })
export class BrnPopoverDescription implements OnDestroy {
  readonly id = uid('brn-popover-description');
  private readonly _popover = inject(BrnPopover);
  constructor() { this._popover.describedBy.set(this.id); }
  ngOnDestroy() { if (this._popover.describedBy() === this.id) this._popover.describedBy.set(null); }
}
