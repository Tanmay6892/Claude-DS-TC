// Brain (headless) Dialog on @angular/cdk/dialog. No styles.
// CDK gives the overlay, focus trap, focus return, scroll blocking and aria-hidden on everything
// behind the dialog. This layer adds: dialog vs alertdialog roles, aria-modal, a title and
// description that label the dialog automatically, per-dialog Escape and backdrop rules (an alert
// dialog ignores backdrop clicks), a trigger with aria-haspopup/expanded/controls, and a service.
import {
  Directive, ElementRef, InjectionToken, Injectable, Injector, OnDestroy, TemplateRef, Type, booleanAttribute,
  computed, contentChild, effect, inject, input, model, output, signal, untracked,
} from '@angular/core';
import { Dialog, DialogRef, type AutoFocusTarget, type DialogConfig } from '@angular/cdk/dialog';
import type { BasePortalOutlet } from '@angular/cdk/portal';
import { Subscription } from 'rxjs';

export type DialogRole = 'dialog' | 'alertdialog';

export interface BrnDialogOptions<D = unknown> {
  /** 'alertdialog' for confirmations that interrupt (destructive actions). Default 'dialog'. */
  role?: DialogRole;
  /** Close when the backdrop is clicked. Default true, false for alertdialog. */
  closeOnBackdrop?: boolean;
  /** Close on Escape. Default true. */
  closeOnEscape?: boolean;
  /** Where focus goes on open: 'first-tabbable' (default), 'dialog', 'first-heading' or a CSS selector. */
  autoFocus?: AutoFocusTarget | string;
  /** Return focus to the element that opened the dialog. Default true. */
  restoreFocus?: boolean;
  /** Data for the content (DIALOG_DATA, or `let ctx` in a template). */
  data?: D;
  /** Extra classes for the overlay pane and the backdrop (the helm layer uses these). */
  panelClass?: string | string[];
  backdropClass?: string | string[];
  /** Id of the dialog element (role=dialog). Generated if omitted. */
  id?: string;
  injector?: Injector;
}

let nextId = 0;
const uid = (p: string) => `${p}-${nextId++}`;

/** Lets the title and description inside the dialog label the dialog element. */
export interface BrnDialogContainerRef { labelledBy(id: string): () => void; describedBy(id: string): () => void; }
export const BRN_DIALOG_CONTAINER = new InjectionToken<BrnDialogContainerRef>('BRN_DIALOG_CONTAINER');

@Injectable({ providedIn: 'root' })
export class BrnDialogService {
  private readonly _cdk = inject(Dialog);

  /** Open a component or template as a modal dialog. Returns CDK's DialogRef (closed, close(result)). */
  open<R = unknown, D = unknown, C = unknown>(content: Type<C> | TemplateRef<C>, o: BrnDialogOptions<D> = {}): DialogRef<R, C> {
    const role = o.role ?? 'dialog';
    const closeOnBackdrop = o.closeOnBackdrop ?? role === 'dialog';
    const closeOnEscape = o.closeOnEscape ?? true;
    const id = o.id ?? uid('brn-dialog');
    const config: DialogConfig<D, DialogRef<R, C>> = {
      id, role, data: o.data, ariaModal: true, hasBackdrop: true,
      // Escape and backdrop are handled below so each dialog can choose; CDK's own handling is off.
      disableClose: true,
      autoFocus: o.autoFocus ?? 'first-tabbable', restoreFocus: o.restoreFocus ?? true,
      panelClass: o.panelClass, backdropClass: o.backdropClass, injector: o.injector,
      providers: (_ref, _cfg, container) => [{ provide: BRN_DIALOG_CONTAINER, useValue: containerRef(container) }],
    };
    const ref = this._cdk.open<R, D, C>(content, config);
    const subs = new Subscription();
    subs.add(ref.keydownEvents.subscribe((e) => {
      if (e.key === 'Escape' && closeOnEscape && !e.defaultPrevented) { e.preventDefault(); ref.close(); }
    }));
    subs.add(ref.backdropClick.subscribe(() => { if (closeOnBackdrop) ref.close(); }));
    subs.add(ref.closed.subscribe(() => subs.unsubscribe()));
    return ref;
  }
}

function containerRef(container: BasePortalOutlet): BrnDialogContainerRef {
  // CdkDialogContainer keeps an aria-labelledby queue (what Material's dialog title uses).
  // aria-describedby is a host binding on the container that reads its config, so update both the
  // config (for later change detection) and the attribute (for now).
  const c = container as unknown as {
    _addAriaLabelledBy?(id: string): void; _removeAriaLabelledBy?(id: string): void;
    _elementRef: ElementRef<HTMLElement>; _config: { ariaDescribedBy?: string | null };
  };
  return {
    labelledBy(id) { c._addAriaLabelledBy?.(id); return () => c._removeAriaLabelledBy?.(id); },
    describedBy(id) {
      const el = c._elementRef.nativeElement;
      c._config.ariaDescribedBy = id;
      el.setAttribute('aria-describedby', id);
      return () => {
        if (c._config.ariaDescribedBy === id) c._config.ariaDescribedBy = null;
        if (el.getAttribute('aria-describedby') === id) el.removeAttribute('aria-describedby');
      };
    },
  };
}

/** Template for the dialog's content: <hlm-dialog-content *brnDialogContent="let ctx">. */
@Directive({ selector: '[brnDialogContent]' })
export class BrnDialogContent<T = unknown> {
  readonly template = inject<TemplateRef<T>>(TemplateRef);
}

/** Declarative dialog: holds the open state, the options and the content template. */
@Directive({ selector: '[brnDialog], brn-dialog', exportAs: 'brnDialog' })
export class BrnDialog<R = unknown> implements OnDestroy {
  /** Open state. Two-way bindable: [(open)]. */
  readonly open = model(false);
  readonly role = input<DialogRole>('dialog');
  readonly closeOnBackdrop = input<boolean | undefined, unknown>(undefined, { transform: (v: unknown) => (v === undefined ? undefined : booleanAttribute(v)) });
  readonly closeOnEscape = input(true, { transform: booleanAttribute });
  readonly autoFocus = input<AutoFocusTarget | string>('first-tabbable');
  readonly restoreFocus = input(true, { transform: booleanAttribute });
  readonly data = input<unknown>(undefined);
  /** Fires with the close result (undefined for Escape, backdrop or a close button without a result). */
  readonly closed = output<R | undefined>();
  readonly opened = output<void>();

  readonly id = uid('brn-dialog');
  readonly isOpen = signal(false);
  /** Helm sets these to style the pane and backdrop. */
  readonly panelClass = signal<string[]>([]);
  readonly backdropClass = signal<string[]>([]);

  private readonly _content = contentChild(BrnDialogContent);
  private readonly _service = inject(BrnDialogService);
  private readonly _injector = inject(Injector);
  private _ref: DialogRef<R> | null = null;

  constructor() {
    effect(() => {
      const want = this.open();
      untracked(() => { if (want && !this._ref) this._open(); else if (!want && this._ref) this._ref.close(); });
    });
  }

  show() { this.open.set(true); }
  close(result?: R) { this._ref?.close(result); }

  private _open() {
    const content = this._content();
    if (!content) { this.open.set(false); return; }
    const ref = this._service.open<R>(content.template as TemplateRef<unknown>, {
      id: this.id, role: this.role(), closeOnBackdrop: this.closeOnBackdrop(), closeOnEscape: this.closeOnEscape(),
      autoFocus: this.autoFocus(), restoreFocus: this.restoreFocus(), data: this.data(),
      panelClass: this.panelClass(), backdropClass: this.backdropClass(), injector: this._injector,
    }) as DialogRef<R>;
    this._ref = ref; this.isOpen.set(true); this.opened.emit();
    ref.closed.subscribe((result) => {
      this._ref = null; this.isOpen.set(false); this.open.set(false); this.closed.emit(result);
    });
  }

  ngOnDestroy() { this._ref?.close(); }
}

/** Opens its dialog: the parent brnDialog/hlm-dialog, or one passed as [brnDialogTrigger]="dlg". */
@Directive({
  selector: 'button[brnDialogTrigger]',
  exportAs: 'brnDialogTrigger',
  host: {
    'aria-haspopup': 'dialog',
    '[attr.aria-expanded]': '_dialog()?.isOpen() ? "true" : "false"',
    '[attr.aria-controls]': '_dialog()?.isOpen() ? _dialog()?.id : null',
    '(click)': '_dialog()?.show()',
  },
})
export class BrnDialogTrigger {
  readonly brnDialogTrigger = input<BrnDialog | '' | undefined>(undefined);
  private readonly _parent = inject(BrnDialog, { optional: true });
  protected readonly _dialog = computed(() => this.brnDialogTrigger() || this._parent);
}

/** Closes the dialog it is in, with an optional result: <button brnDialogClose [result]="true">. */
@Directive({ selector: 'button[brnDialogClose]', exportAs: 'brnDialogClose', host: { '(click)': '_ref?.close(result())' } })
export class BrnDialogClose {
  readonly result = input<unknown>(undefined);
  protected readonly _ref = inject(DialogRef, { optional: true });
}

/** Names the dialog: its id goes into the dialog's aria-labelledby. */
@Directive({ selector: '[brnDialogTitle]', host: { '[id]': 'id' } })
export class BrnDialogTitle implements OnDestroy {
  readonly id = uid('brn-dialog-title');
  private readonly _off = inject(BRN_DIALOG_CONTAINER, { optional: true })?.labelledBy(this.id);
  ngOnDestroy() { this._off?.(); }
}

/** Describes the dialog: its id becomes the dialog's aria-describedby. */
@Directive({ selector: '[brnDialogDescription]', host: { '[id]': 'id' } })
export class BrnDialogDescription implements OnDestroy {
  readonly id = uid('brn-dialog-description');
  private readonly _off = inject(BRN_DIALOG_CONTAINER, { optional: true })?.describedBy(this.id);
  ngOnDestroy() { this._off?.(); }
}

