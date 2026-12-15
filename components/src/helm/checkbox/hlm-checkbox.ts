// Helm Checkbox and Switch: styled native <input type="checkbox">. Native means Space toggles,
// the label click works, forms submit the value, and Angular's built-in checkbox value accessor
// handles ngModel / formControl with no extra code.
import { Directive, ElementRef, booleanAttribute, effect, inject, input } from '@angular/core';
import { BrnFieldControl } from '@ds/brain/field';
import { wireFieldControl } from '@ds/helm/input';

const ARIA_HOST = {
  '[id]': '_ctl.id()',
  '[attr.aria-describedby]': '_ctl.ariaDescribedBy()',
  '[attr.aria-invalid]': '_ctl.ariaInvalid()',
  '[attr.aria-required]': '_ctl.ariaRequired()',
};

@Directive({
  selector: 'input[type=checkbox][hlmCheckbox]',
  exportAs: 'hlmCheckbox',
  hostDirectives: [BrnFieldControl],
  host: { ...ARIA_HOST, class: 'ds-checkbox' },
})
export class HlmCheckbox {
  /** Mixed state, for a "select all" whose children are partly checked. Cleared by the next click. */
  readonly indeterminate = input(false, { transform: booleanAttribute });
  protected readonly _ctl = wireFieldControl();
  constructor() {
    const el = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;
    effect(() => { el.indeterminate = this.indeterminate(); });
  }
}

@Directive({
  selector: 'input[type=checkbox][hlmSwitch]',
  exportAs: 'hlmSwitch',
  hostDirectives: [BrnFieldControl],
  host: { ...ARIA_HOST, role: 'switch', class: 'ds-switch' },
})
export class HlmSwitch {
  protected readonly _ctl = wireFieldControl();
}
