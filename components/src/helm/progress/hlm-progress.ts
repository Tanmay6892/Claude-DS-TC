// Helm Progress: a linear bar and a circular ring, determinate or indeterminate.
//   <hlm-progress label="Uploading report.pdf" [value]="42" showValue />
//   <hlm-progress aria-label="Loading tickets" />                       (indeterminate: no value)
//   <hlm-progress-circle size="lg" [value]="75" showValue aria-label="Profile complete" />
// role="progressbar" and its aria-value* attributes come from @ds/brain/progress.
import { ChangeDetectionStrategy, Component, ViewEncapsulation, booleanAttribute, computed, input, numberAttribute } from '@angular/core';
import { BrnProgress } from '@ds/brain/progress';

export type ProgressVariant = 'primary' | 'success' | 'warning' | 'danger';
const num = (v: unknown) => (v == null || v === '' ? null : numberAttribute(v, 0));
let nextId = 0;

@Component({
  selector: 'hlm-progress',
  exportAs: 'hlmProgress',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrnProgress],
  host: { '[class]': '"ds-progress ds-progress--" + size() + " ds-progress--" + variant()' },
  template: `
    @if (label() || showValue()) {
      <div class="ds-progress__header">
        @if (label()) { <span class="ds-progress__label" [id]="_labelId">{{ label() }}</span> }
        @if (showValue() && p.valueText(); as t) { <span class="ds-progress__value" aria-hidden="true">{{ t }}</span> }
      </div>
    }
    <div class="ds-progress__track" brnProgress #p="brnProgress" [value]="value()" [min]="min()" [max]="max()" [valueLabel]="valueLabel()"
      [attr.aria-labelledby]="label() ? _labelId : ariaLabelledby()" [attr.aria-label]="label() || ariaLabelledby() ? null : ariaLabel()">
      <div class="ds-progress__indicator" [style.--ds-progress]="p.percent() ?? 0"></div>
    </div>
  `,
})
export class HlmProgress {
  /** Current value. Leave it null for indeterminate (unknown duration). */
  readonly value = input<number | null, unknown>(null, { transform: num });
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  /** Visible label above the bar. Also names the progressbar. */
  readonly label = input('');
  /** Show the value text ("42%" or valueLabel) at the end of the label row. */
  readonly showValue = input(false, { transform: booleanAttribute });
  /** Replaces the percentage, on screen and for screen readers: "Step 2 of 5". */
  readonly valueLabel = input<string | null>(null);
  /** Bar thickness: sm 4px, md 8px, lg 12px (size.progress.bar.*). */
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  /** primary for neutral progress; success/warning/danger only to reflect a result or a limit. */
  readonly variant = input<ProgressVariant>('primary');
  /** Accessible name when there is no visible label. */
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });
  readonly ariaLabelledby = input<string | null>(null, { alias: 'aria-labelledby' });
  protected readonly _labelId = `hlm-progress-label-${nextId++}`;
}

@Component({
  selector: 'hlm-progress-circle',
  exportAs: 'hlmProgressCircle',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrnProgress],
  host: { '[class]': '"ds-progress-circle ds-progress-circle--" + size() + " ds-progress--" + variant()' },
  template: `
    <div class="ds-progress-circle__ring" brnProgress #p="brnProgress" [value]="value()" [min]="min()" [max]="max()" [valueLabel]="valueLabel()"
      [attr.aria-labelledby]="label() ? _labelId : ariaLabelledby()" [attr.aria-label]="label() || ariaLabelledby() ? null : ariaLabel()">
      <svg viewBox="0 0 36 36" aria-hidden="true" focusable="false">
        <circle class="ds-progress-circle__track" cx="18" cy="18" r="15" pathLength="100" [attr.stroke-width]="_stroke()" />
        <circle class="ds-progress-circle__indicator" cx="18" cy="18" r="15" pathLength="100" [attr.stroke-width]="_stroke()"
          [attr.stroke-dasharray]="(p.percent() ?? 25) + ' 100'" />
      </svg>
      @if (showValue() && size() === 'lg' && p.percent() !== null) {
        <span class="ds-progress-circle__value" aria-hidden="true">{{ _short(p.percent()!) }}</span>
      }
    </div>
    @if (label()) { <span class="ds-progress__label" [id]="_labelId">{{ label() }}</span> }
  `,
})
export class HlmProgressCircle {
  readonly value = input<number | null, unknown>(null, { transform: num });
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  /** Visible label next to the ring. Also names the progressbar. */
  readonly label = input('');
  /** lg only: the percentage in the middle of the ring. */
  readonly showValue = input(false, { transform: booleanAttribute });
  readonly valueLabel = input<string | null>(null);
  /** sm 24px (inline, in buttons and rows), md 40px, lg 64px (size.progress.ring.*). */
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly variant = input<ProgressVariant>('primary');
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });
  readonly ariaLabelledby = input<string | null>(null, { alias: 'aria-labelledby' });
  protected readonly _labelId = `hlm-progress-circle-label-${nextId++}`;
  /** Stroke in viewBox units, so the ring keeps a similar visual weight at every size. */
  protected readonly _stroke = computed(() => ({ sm: 4, md: 3.5, lg: 3 })[this.size()]);
  protected _short(p: number) { return `${Math.round(p)}%`; }
}
