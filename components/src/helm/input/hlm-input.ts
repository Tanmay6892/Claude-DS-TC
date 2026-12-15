// Helm Input and Textarea: attribute directives on the native elements, so every native feature
// (type, autocomplete, inputmode, maxlength, readonly, ngModel, formControl) keeps working.
// BrnFieldControl links them to an enclosing hlm-field.
import { Directive, HostAttributeToken, inject, input } from '@angular/core';
import { BrnFieldControl } from '@ds/brain/field';

export type InputSize = 'sm' | 'md' | 'lg';

/** Shared wiring: id from the template if present, ARIA from the field. */
export function wireFieldControl() {
  const ctl = inject(BrnFieldControl);
  ctl.useId(inject(new HostAttributeToken('id'), { optional: true }));
  ctl.requiredAttr.set(inject(new HostAttributeToken('required'), { optional: true }) !== null);
  return ctl;
}

const ARIA_HOST = {
  '[id]': '_ctl.id()',
  '[attr.aria-describedby]': '_ctl.ariaDescribedBy()',
  '[attr.aria-invalid]': '_ctl.ariaInvalid()',
  '[attr.aria-required]': '_ctl.ariaRequired()',
};

@Directive({
  selector: 'input[hlmInput]',
  exportAs: 'hlmInput',
  hostDirectives: [BrnFieldControl],
  host: { ...ARIA_HOST, class: 'ds-input', '[class.ds-input--sm]': 'size() === "sm"', '[class.ds-input--lg]': 'size() === "lg"' },
})
export class HlmInput {
  /** Height: sm 32px, md 40px, lg 48px. Match the buttons next to it. */
  readonly size = input<InputSize>('md');
  protected readonly _ctl = wireFieldControl();
}

@Directive({
  selector: 'textarea[hlmTextarea]',
  exportAs: 'hlmTextarea',
  hostDirectives: [BrnFieldControl],
  host: { ...ARIA_HOST, class: 'ds-input ds-textarea', '[class.ds-textarea--no-resize]': '!resizable()' },
})
export class HlmTextarea {
  /** Let people drag the bottom edge to resize vertically. */
  readonly resizable = input(true);
  protected readonly _ctl = wireFieldControl();
}
