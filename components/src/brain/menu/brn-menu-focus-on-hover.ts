// CDK menus move focus with the keyboard only. Following the pointer with focus keeps a single
// highlight (no "two rows lit up") and lets arrow keys continue from the hovered item.
// Same approach as Spartan's HlmDropdownMenuFocusOnHover, living in the brain layer here.
import { Directive, inject } from '@angular/core';
import { InputModalityDetector } from '@angular/cdk/a11y';
import { CdkMenu, CdkMenuItem } from '@angular/cdk/menu';

@Directive({
  selector: '[brnMenuFocusOnHover]',
  host: { '(mouseenter)': '_focus()' },
})
export class BrnMenuFocusOnHover {
  private readonly _item = inject(CdkMenuItem, { self: true });
  private readonly _menu = inject(CdkMenu, { optional: true });
  private readonly _modality = inject(InputModalityDetector);

  protected _focus() {
    if (this._modality.mostRecentModality === 'touch' || this._item.disabled) return;
    this._menu?.setActiveMenuItem(this._item);
  }
}
