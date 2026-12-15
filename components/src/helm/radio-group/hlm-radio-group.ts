// Helm Radio group. Native radios inside a role="radiogroup", one ControlValueAccessor for the group.
//   <hlm-radio-group formControlName="plan">
//     <hlm-radio value="free">Free</hlm-radio>
//     <hlm-radio value="pro">Pro</hlm-radio>
//   </hlm-radio-group>
import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject, input } from '@angular/core';
import { BrnFieldControl, BrnField } from '@ds/brain/field';
import { BrnRadio, BrnRadioGroup } from '@ds/brain/radio-group';

@Component({
  selector: 'hlm-radio-group',
  exportAs: 'hlmRadioGroup',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [{ directive: BrnRadioGroup, inputs: ['disabled', 'name'] }, BrnFieldControl],
  host: {
    class: 'ds-radio-group',
    '[class.ds-radio-group--horizontal]': 'orientation() === "horizontal"',
    '[attr.aria-labelledby]': '_field?.labelId ?? null',
    '[attr.aria-describedby]': '_ctl.ariaDescribedBy()',
    '[attr.aria-invalid]': '_ctl.ariaInvalid()',
    '[attr.aria-required]': '_ctl.ariaRequired()',
    '[attr.aria-disabled]': '_group.disabled() ? "true" : null',
  },
  template: '<ng-content />',
})
export class HlmRadioGroup {
  /** Stack options (vertical, the default and easiest to scan) or lay them in a row (two or three short options). */
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  protected readonly _group = inject(BrnRadioGroup);
  protected readonly _ctl = inject(BrnFieldControl);
  protected readonly _field = inject(BrnField, { optional: true });
  constructor() { this._ctl.labelMode = 'labelledby'; }
}

@Component({
  selector: 'hlm-radio',
  exportAs: 'hlmRadio',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [{ directive: BrnRadio, inputs: ['value', 'disabled'] }],
  host: { class: 'ds-radio', '[attr.data-disabled]': '_radio.disabled() ? "" : null', '[attr.data-checked]': '_radio.checked() ? "" : null' },
  template: `
    <input type="radio" class="ds-radio__input" [id]="_radio.inputId" [name]="_radio.group.name()" [checked]="_radio.checked()"
      [disabled]="_radio.disabled()" (change)="_radio.group.select(_radio.value())" />
    <label class="ds-radio__label" [for]="_radio.inputId"><ng-content /></label>
  `,
})
export class HlmRadio {
  protected readonly _radio = inject(BrnRadio);
}
