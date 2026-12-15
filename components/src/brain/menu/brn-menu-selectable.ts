// Checkbox and radio items that stay open after a toggle by default (keepOpen), so people can
// change several options in a row. Extends CDK's selectable items, as Spartan does.
import { Directive, booleanAttribute, forwardRef, input } from '@angular/core';
import { CdkMenuItem, CdkMenuItemCheckbox, CdkMenuItemRadio, CdkMenuItemSelectable } from '@angular/cdk/menu';

@Directive({
  selector: '[brnMenuItemCheckbox]',
  providers: [
    { provide: CdkMenuItemCheckbox, useExisting: forwardRef(() => BrnMenuItemCheckbox) },
    { provide: CdkMenuItemSelectable, useExisting: forwardRef(() => BrnMenuItemCheckbox) },
    { provide: CdkMenuItem, useExisting: CdkMenuItemSelectable },
  ],
})
export class BrnMenuItemCheckbox extends CdkMenuItemCheckbox {
  readonly keepOpen = input(true, { transform: booleanAttribute });
  override trigger(options?: { keepOpen: boolean }) { super.trigger({ ...options, keepOpen: this.keepOpen() }); }
}

@Directive({
  selector: '[brnMenuItemRadio]',
  providers: [
    { provide: CdkMenuItemRadio, useExisting: forwardRef(() => BrnMenuItemRadio) },
    { provide: CdkMenuItemSelectable, useExisting: forwardRef(() => BrnMenuItemRadio) },
    { provide: CdkMenuItem, useExisting: CdkMenuItemSelectable },
  ],
})
export class BrnMenuItemRadio extends CdkMenuItemRadio {
  readonly keepOpen = input(false, { transform: booleanAttribute });
  override trigger(options?: { keepOpen: boolean }) { super.trigger({ ...options, keepOpen: this.keepOpen() }); }
}
