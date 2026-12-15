// Helm Field: label + control + hint + error, wired for assistive tech.
//   <hlm-field>
//     <label hlmLabel>Email</label>
//     <input hlmInput type="email" formControlName="email" />
//     <hlm-hint>We'll only use it for receipts.</hlm-hint>
//     <hlm-error>Enter an email address, like name@example.com.</hlm-error>
//   </hlm-field>
// The label gets for= (or an id for groups), the control gets aria-describedby, aria-invalid and
// aria-required, and the error only shows (and is only announced) once the field is in an error state.
import { ChangeDetectionStrategy, Component, DestroyRef, Directive, ViewEncapsulation, inject, input } from '@angular/core';
import { BrnField, uniqueId } from '@ds/brain/field';

@Component({
  selector: 'hlm-field',
  exportAs: 'hlmField',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [{ directive: BrnField, inputs: ['invalid', 'required'] }],
  host: {
    class: 'ds-field',
    '[class.ds-field--horizontal]': 'orientation() === "horizontal"',
    '[attr.data-invalid]': '_field.errorState() ? "" : null',
    '[attr.data-disabled]': '_field.isDisabled() ? "" : null',
  },
  template: '<ng-content />',
})
export class HlmField {
  /** vertical: label above the control. horizontal: control first, label beside it (checkbox, switch). */
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  protected readonly _field = inject(BrnField);
}

/** The field's label. On a <label> it points at the control with for=; groups use its id instead. */
@Directive({
  selector: 'label[hlmLabel], span[hlmLabel], legend[hlmLabel]',
  host: {
    class: 'ds-label',
    '[attr.for]': '_field && _field.labelMode() === "for" ? _field.controlId() : null',
    '[attr.id]': '_field?.labelId ?? null',
    '[attr.data-required]': '_field?.isRequired() ? "" : null',
    '[attr.data-disabled]': '_field?.isDisabled() ? "" : null',
  },
})
export class HlmLabel {
  protected readonly _field = inject(BrnField, { optional: true });
}

/** Helper text, always connected with aria-describedby. */
@Component({
  selector: 'hlm-hint',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ds-hint', '[id]': 'id' },
  template: '<ng-content />',
})
export class HlmHint {
  readonly id = uniqueId('hlm-hint');
  constructor() {
    const off = inject(BrnField, { optional: true })?.addDescription(this.id, 'hint');
    if (off) inject(DestroyRef).onDestroy(off);
  }
}

/** Error message. Hidden, and left out of aria-describedby, until the field is in an error state. */
@Component({
  selector: 'hlm-error',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ds-error', '[id]': 'id', '[hidden]': '!(_field?.errorState() ?? true)' },
  template: `<svg class="ds-error__icon" width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="6.25"/><path d="M8 4.75v3.75M8 11h.01"/></svg><span><ng-content /></span>`,
})
export class HlmError {
  readonly id = uniqueId('hlm-error');
  protected readonly _field = inject(BrnField, { optional: true });
  constructor() {
    const off = this._field?.addDescription(this.id, 'error');
    if (off) inject(DestroyRef).onDestroy(off);
  }
}
