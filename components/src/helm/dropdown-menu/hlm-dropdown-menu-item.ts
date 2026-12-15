// Menu items. Put them on <button> elements inside hlm-dropdown-menu.
import { Directive, HOST_TAG_NAME, booleanAttribute, inject, input } from '@angular/core';
import { CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { BrnMenuFocusOnHover, BrnMenuItemCheckbox, BrnMenuItemRadio } from '@ds/brain/menu';

@Directive({
  selector: '[hlmDropdownMenuItem]',
  exportAs: 'hlmDropdownMenuItem',
  hostDirectives: [
    { directive: CdkMenuItem, inputs: ['cdkMenuItemDisabled: disabled', 'cdkMenuitemTypeaheadLabel: typeaheadLabel'], outputs: ['cdkMenuItemTriggered: triggered'] },
    BrnMenuFocusOnHover,
  ],
  host: {
    'data-slot': 'dropdown-menu-item',
    class: 'ds-menu__item',
    '[attr.type]': '_isButton ? "button" : null',
    // a static `disabled` attribute would make the item unfocusable; CDK sets aria-disabled instead
    '[attr.disabled]': 'null',
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '[class.ds-menu__item--destructive]': 'variant() === "destructive"',
    '[class.ds-menu__item--inset]': 'inset()',
    '[class.ds-menu__sub-trigger]': '_isSubTrigger',
  },
})
export class HlmDropdownMenuItem {
  /** Not selectable, but still reachable with arrow keys so people learn the option exists (APG).
   *  Uses aria-disabled, never the native disabled attribute, which would make the item unfocusable. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** "destructive" uses the danger role colors. For delete, remove, revoke. */
  readonly variant = input<'default' | 'destructive'>('default');
  /** Indent the label to line up with checkbox, radio or icon items. */
  readonly inset = input(false, { transform: booleanAttribute });
  protected readonly _isButton = inject(HOST_TAG_NAME) === 'button';
  protected readonly _isSubTrigger = !!inject(CdkMenuTrigger, { self: true, optional: true });
}

@Directive({
  selector: '[hlmDropdownMenuCheckbox]',
  exportAs: 'hlmDropdownMenuCheckbox',
  hostDirectives: [
    { directive: BrnMenuItemCheckbox, inputs: ['cdkMenuItemDisabled: disabled', 'cdkMenuItemChecked: checked', 'keepOpen'], outputs: ['cdkMenuItemTriggered: triggered'] },
    BrnMenuFocusOnHover,
  ],
  host: {
    'data-slot': 'dropdown-menu-checkbox-item',
    class: 'ds-menu__item ds-menu__item--inset',
    '[attr.type]': '_isButton ? "button" : null',
    // a static `disabled` attribute would make the item unfocusable; CDK sets aria-disabled instead
    '[attr.disabled]': 'null',
    '[attr.data-disabled]': '_item.disabled ? "" : null',
    '[attr.data-checked]': '_item.checked ? "" : null',
  },
})
export class HlmDropdownMenuCheckbox {
  protected readonly _item = inject(BrnMenuItemCheckbox);
  protected readonly _isButton = inject(HOST_TAG_NAME) === 'button';
}

@Directive({
  selector: '[hlmDropdownMenuRadio]',
  exportAs: 'hlmDropdownMenuRadio',
  hostDirectives: [
    { directive: BrnMenuItemRadio, inputs: ['cdkMenuItemDisabled: disabled', 'cdkMenuItemChecked: checked', 'keepOpen'], outputs: ['cdkMenuItemTriggered: triggered'] },
    BrnMenuFocusOnHover,
  ],
  host: {
    'data-slot': 'dropdown-menu-radio-item',
    class: 'ds-menu__item ds-menu__item--inset',
    '[attr.type]': '_isButton ? "button" : null',
    // a static `disabled` attribute would make the item unfocusable; CDK sets aria-disabled instead
    '[attr.disabled]': 'null',
    '[attr.data-disabled]': '_item.disabled ? "" : null',
    '[attr.data-checked]': '_item.checked ? "" : null',
  },
})
export class HlmDropdownMenuRadio {
  protected readonly _item = inject(BrnMenuItemRadio);
  protected readonly _isButton = inject(HOST_TAG_NAME) === 'button';
}
