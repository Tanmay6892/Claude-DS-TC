// Brain (headless) Progress: role="progressbar" with value, min and max, or indeterminate when the
// value is null. No styles.
//   <div brnProgress [value]="42" aria-label="Uploading report.pdf"></div>
// Determinate: aria-valuenow/min/max and aria-valuetext ("42%" by default, or your own text such as
// "Step 2 of 5"). Indeterminate: no aria-valuenow, data-state="indeterminate". Every progressbar needs
// an accessible name: aria-label or aria-labelledby (a dev-mode warning says so).
import { Directive, ElementRef, afterNextRender, computed, inject, input, isDevMode, numberAttribute } from '@angular/core';

const num = (v: unknown) => (v == null || v === '' ? null : numberAttribute(v, 0));

@Directive({
  selector: '[brnProgress]',
  exportAs: 'brnProgress',
  host: {
    role: 'progressbar',
    '[attr.aria-valuemin]': 'min()',
    '[attr.aria-valuemax]': 'max()',
    '[attr.aria-valuenow]': 'clamped()',
    '[attr.aria-valuetext]': 'valueText()',
    '[attr.data-state]': 'state()',
    '[attr.data-value]': 'clamped()',
  },
})
export class BrnProgress {
  /** Current value. null (or omitted) = indeterminate. */
  readonly value = input<number | null, unknown>(null, { transform: num });
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  /** Read out instead of the percentage: "Step 2 of 5", "3 of 12 files". */
  readonly valueLabel = input<string | null>(null);

  readonly clamped = computed(() => {
    const v = this.value();
    return v === null ? null : Math.min(Math.max(v, this.min()), this.max());
  });
  /** 0–100, or null when indeterminate. */
  readonly percent = computed(() => {
    const v = this.clamped();
    const span = this.max() - this.min();
    return v === null ? null : span > 0 ? ((v - this.min()) / span) * 100 : 0;
  });
  readonly state = computed(() => (this.clamped() === null ? 'indeterminate' : this.clamped() === this.max() ? 'complete' : 'loading'));
  readonly valueText = computed(() => {
    const p = this.percent();
    if (p === null) return null;
    return this.valueLabel() ?? `${Math.round(p)}%`;
  });

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    if (isDevMode()) afterNextRender(() => {
      if (!el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby'))
        console.warn('[brnProgress] A progressbar needs an accessible name: add aria-label or aria-labelledby (or the label input on hlm-progress).', el);
    });
  }
}
