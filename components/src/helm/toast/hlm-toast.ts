// Helm Toast. Put <hlm-toaster /> once at the app root, then call the service from anywhere:
//   private readonly toast = inject(HlmToastService);
//   this.toast.success('Ticket saved', { description: 'Assigned to Billing.' });
//   this.toast.show({ title: 'Ticket deleted', action: { label: 'Undo', onClick: () => this.restore() } });
// Behaviour (queue, timers that pause on hover/focus, announcements) is in @ds/brain/toast.
import { ChangeDetectionStrategy, Component, ElementRef, ViewEncapsulation, booleanAttribute, effect, inject, input, numberAttribute, viewChild } from '@angular/core';
import { BrnToastService, type ToastItem, type ToastVariant } from '@ds/brain/toast';
import { HlmButton } from '@ds/helm/button';
import { HlmIcon, phCheckCircleFill, phInfoFill, phWarningCircleFill, phWarningFill, phXBold, type IconDef } from '@ds/helm/icon';

export type ToastPosition = 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end';
const ICON: Record<ToastVariant, IconDef | null> = { neutral: null, info: phInfoFill, success: phCheckCircleFill, warning: phWarningFill, danger: phWarningCircleFill };

/** The service, under its helm name (Spartan's `toast()` equivalent). */
export { BrnToastService as HlmToastService } from '@ds/brain/toast';
export type { ToastOptions, ToastAction, ToastVariant } from '@ds/brain/toast';

@Component({
  selector: 'hlm-toaster',
  exportAs: 'hlmToaster',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmButton, HlmIcon],
  host: { class: 'ds-toaster-host', '(document:keydown)': '_hotkey($event)' },
  template: `
    @if (_svc.visible().length) {
      <section #region class="ds-toaster" [attr.data-position]="position()" tabindex="-1" [attr.aria-label]="label()"
        (mouseenter)="_svc.setInteracting(true)" (mouseleave)="_onLeave()" (focusin)="_svc.setInteracting(true)" (focusout)="_onFocusOut($event)">
        <ol class="ds-toaster__list">
          @for (t of _svc.visible(); track t.id) {
            <li class="ds-toast" [class]="'ds-toast ds-toast--' + t.variant" [attr.data-state]="t.state" [attr.data-toast-id]="t.id"
              (animationend)="_onAnimationEnd(t, $event)" (keydown.escape)="_escape(t, $event)">
              @if (_icon(t.variant); as def) { <hlm-icon class="ds-toast__icon" [icon]="def" /> }
              <div class="ds-toast__content">
                <p class="ds-toast__title">{{ t.title }}</p>
                @if (t.description) { <p class="ds-toast__description">{{ t.description }}</p> }
              </div>
              @if (t.action; as a) {
                <button hlmBtn size="sm" variant="secondary" class="ds-toast__action" (click)="_svc.runAction(t)">{{ a.label }}</button>
              }
              @if (t.dismissible) {
                <button hlmBtn size="sm" variant="ghost" iconOnly class="ds-toast__close" [attr.aria-label]="closeLabel()" (click)="_svc.dismiss(t.id)"><hlm-icon [icon]="_x" /></button>
              }
            </li>
          }
        </ol>
      </section>
    }
    <div class="ds-visually-hidden" role="status" aria-live="polite" aria-atomic="true">{{ _svc.politeMessage() }}</div>
    <div class="ds-visually-hidden" role="alert" aria-live="assertive" aria-atomic="true">{{ _svc.assertiveMessage() }}</div>
  `,
})
export class HlmToaster {
  protected readonly _x = phXBold;
  /** Corner or edge of the viewport the stack sits in. */
  readonly position = input<ToastPosition>('bottom-end');
  /** How many toasts show at once. Newer ones push older ones into a queue. */
  readonly max = input(3, { transform: numberAttribute });
  /** Name of the notifications region (a landmark). Mention the hotkey. */
  readonly label = input('Notifications (F8)');
  /** Key that moves focus to the newest toast. Set '' to turn it off. */
  readonly hotkey = input('F8');
  /** Accessible name of each close button. */
  readonly closeLabel = input('Dismiss notification');
  /** Keep every toast open (timers paused). For docs and visual tests, not production. */
  readonly pauseAll = input(false, { transform: booleanAttribute });

  protected readonly _svc = inject(BrnToastService);
  private readonly _region = viewChild<ElementRef<HTMLElement>>('region');
  private _returnFocus: HTMLElement | null = null;

  constructor() {
    effect(() => this._svc.setVisibleLimit(this.max()));
    effect(() => { if (this.pauseAll()) this._svc.setInteracting(true); });
    // When the last toast goes while focus was inside, hand focus back to where it came from.
    effect(() => {
      if (!this._svc.visible().length && this._returnFocus) {
        const back = this._returnFocus; this._returnFocus = null;
        if (back.isConnected && (document.activeElement === document.body || !document.activeElement)) back.focus();
        this._svc.setInteracting(this.pauseAll());
      }
    });
  }

  protected _icon(v: ToastVariant) { return ICON[v]; }

  protected _hotkey(e: KeyboardEvent) {
    if (!this.hotkey() || e.key !== this.hotkey()) return;
    const region = this._region()?.nativeElement;
    if (!region) return;
    e.preventDefault();
    if (!region.contains(document.activeElement)) this._returnFocus = document.activeElement as HTMLElement;
    (region.querySelector<HTMLElement>('.ds-toast button') ?? region).focus();
  }

  protected _escape(t: ToastItem, e: Event) { e.stopPropagation(); this._svc.dismiss(t.id); }

  protected _onLeave() {
    if (!this._region()?.nativeElement.contains(document.activeElement)) this._svc.setInteracting(this.pauseAll());
  }
  protected _onFocusOut(e: FocusEvent) {
    const region = this._region()?.nativeElement;
    const next = e.relatedTarget as Node | null;
    if (region && next && region.contains(next)) return;
    if (next) this._returnFocus = null; // the user moved on: don't pull focus back later
    if (!region?.matches(':hover')) this._svc.setInteracting(this.pauseAll());
  }

  protected _onAnimationEnd(t: ToastItem, e: AnimationEvent) {
    if (t.state !== 'closing' || e.target !== e.currentTarget) return;
    const li = e.currentTarget as HTMLElement;
    if (li.contains(document.activeElement)) {
      // Keep focus in the stack: the next toast's first button, otherwise the region.
      const sibling = (li.nextElementSibling ?? li.previousElementSibling) as HTMLElement | null;
      const target = sibling?.querySelector<HTMLElement>('button') ?? null;
      if (target) target.focus();
      else if (this._returnFocus?.isConnected) { const back = this._returnFocus; this._returnFocus = null; back.focus(); }
    }
    this._svc.remove(t.id);
  }
}

export const HlmToastImports = [HlmToaster] as const;
