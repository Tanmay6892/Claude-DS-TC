// Helm Alert: an inline, persistent message about the page or a section. Like Spartan's alert it is
// helm-only (no brain): it has no behaviour beyond an optional dismiss.
//   <hlm-alert variant="warning">
//     <h3 hlmAlertTitle>Your trial ends in 3 days</h3>
//     <p hlmAlertDescription>Add a payment method to keep your tickets and settings.</p>
//     <div hlmAlertActions><button hlmBtn size="sm" variant="secondary">Add payment method</button></div>
//   </hlm-alert>
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, booleanAttribute, computed, input, output, signal } from '@angular/core';
import { HlmButton } from '@ds/helm/button';
import { HlmIcon, phBellFill, phCheckCircleFill, phInfoFill, phWarningCircleFill, phWarningFill, phXBold, type IconDef } from '@ds/helm/icon';

export type AlertVariant = 'info' | 'success' | 'warning' | 'danger' | 'neutral';
/** auto: danger is role="alert" (assertive), every other variant role="status" (polite). none: no live role. */
export type AlertRole = 'auto' | 'status' | 'alert' | 'none';

const ICON: Record<AlertVariant, IconDef> = { info: phInfoFill, success: phCheckCircleFill, warning: phWarningFill, danger: phWarningCircleFill, neutral: phBellFill };

@Component({
  selector: 'hlm-alert',
  exportAs: 'hlmAlert',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmButton, HlmIcon],
  host: {
    '[class]': '"ds-alert ds-alert--" + variant()',
    '[attr.role]': '_role()',
    '[hidden]': '_dismissed()',
  },
  template: `
    @if (_icon(); as def) { <hlm-icon class="ds-alert__icon" [icon]="def" /> }
    <div class="ds-alert__content"><ng-content /></div>
    @if (dismissible()) {
      <button hlmBtn variant="ghost" size="sm" iconOnly class="ds-alert__dismiss" [attr.aria-label]="dismissLabel()" (click)="dismiss()"><hlm-icon [icon]="_x" /></button>
    }
  `,
})
export class HlmAlert {
  protected readonly _x = phXBold;
  /** Intent. Sets the colors and the default icon. */
  readonly variant = input<AlertVariant>('info');
  /** Live-region role. See the accessibility notes for when to use which. */
  readonly role = input<AlertRole>('auto');
  /** Custom icon constant (e.g. phLightning), or false for no icon. Default: the variant icon. */
  readonly icon = input<IconDef | false | undefined>(undefined);
  /** Show a dismiss (X) button. */
  readonly dismissible = input(false, { transform: booleanAttribute });
  /** Accessible name of the dismiss button. Make it specific when there are several alerts. */
  readonly dismissLabel = input('Dismiss');
  /** Fires when the dismiss button is pressed. The alert hides itself; move focus somewhere sensible. */
  readonly dismissed = output<void>();

  protected readonly _dismissed = signal(false);
  protected readonly _icon = computed(() => { const i = this.icon(); return i === false ? null : (i ?? ICON[this.variant()]); });
  protected readonly _role = computed(() => {
    const r = this.role();
    return r === 'none' ? null : r === 'auto' ? (this.variant() === 'danger' ? 'alert' : 'status') : r;
  });

  dismiss() { this._dismissed.set(true); this.dismissed.emit(); }
  /** Show it again after a dismiss. */
  reset() { this._dismissed.set(false); }
}

/** Short title. Use the heading level that fits the page outline (often h3) or a <p>. */
@Directive({ selector: '[hlmAlertTitle]', host: { class: 'ds-alert__title' } })
export class HlmAlertTitle {}

@Directive({ selector: '[hlmAlertDescription]', host: { class: 'ds-alert__description' } })
export class HlmAlertDescription {}

/** One or two small buttons or links related to the message. */
@Directive({ selector: '[hlmAlertActions]', host: { class: 'ds-alert__actions' } })
export class HlmAlertActions {}
