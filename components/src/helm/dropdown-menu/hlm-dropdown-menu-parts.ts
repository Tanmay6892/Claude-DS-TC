// Static parts: group, label, separator, shortcut and the indicators.
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, booleanAttribute, contentChild, input } from '@angular/core';
import { CdkMenuGroup } from '@angular/cdk/menu';

let nextId = 0;

/** Non-focusable heading. Inside hlm-dropdown-menu-group it names the group for screen readers. */
@Directive({
  selector: 'hlm-dropdown-menu-label, [hlmDropdownMenuLabel]',
  host: { 'data-slot': 'dropdown-menu-label', class: 'ds-menu__label', '[id]': 'id', '[class.ds-menu__item--inset]': 'inset()' },
})
export class HlmDropdownMenuLabel {
  readonly inset = input(false, { transform: booleanAttribute });
  readonly id = `hlm-dropdown-menu-label-${nextId++}`;
}

/** Groups related items (role="group"). Radio items in one group are mutually exclusive. */
@Directive({
  selector: 'hlm-dropdown-menu-group, [hlmDropdownMenuGroup]',
  hostDirectives: [CdkMenuGroup],
  host: { 'data-slot': 'dropdown-menu-group', class: 'ds-menu__group', '[attr.aria-labelledby]': '_label()?.id ?? null' },
})
export class HlmDropdownMenuGroup {
  protected readonly _label = contentChild(HlmDropdownMenuLabel);
}

@Directive({
  selector: 'hlm-dropdown-menu-separator, [hlmDropdownMenuSeparator]',
  host: { 'data-slot': 'dropdown-menu-separator', role: 'separator', 'aria-orientation': 'horizontal', class: 'ds-menu__separator' },
})
export class HlmDropdownMenuSeparator {}

/** Visual shortcut hint, hidden from screen readers. Put aria-keyshortcuts on the item instead. */
@Directive({
  selector: 'hlm-dropdown-menu-shortcut, [hlmDropdownMenuShortcut]',
  host: { 'data-slot': 'dropdown-menu-shortcut', 'aria-hidden': 'true', class: 'ds-menu__shortcut' },
})
export class HlmDropdownMenuShortcut {}


@Component({
  selector: 'hlm-dropdown-menu-checkbox-indicator',
  encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ds-menu__indicator', 'aria-hidden': 'true' },
  template: `<svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M3 8.5l3 3 7-7"/></svg>`,
})
export class HlmDropdownMenuCheckboxIndicator {}

@Component({
  selector: 'hlm-dropdown-menu-radio-indicator',
  encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ds-menu__indicator', 'aria-hidden': 'true' },
  template: `<svg width="1em" height="1em" viewBox="0 0 16 16" focusable="false"><circle cx="8" cy="8" r="3" fill="currentColor"/></svg>`,
})
export class HlmDropdownMenuRadioIndicator {}

@Component({
  selector: 'hlm-dropdown-menu-item-sub-indicator',
  encapsulation: ViewEncapsulation.None, changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ds-menu__chevron', 'aria-hidden': 'true' },
  template: `<svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M6 3.5L10.5 8 6 12.5"/></svg>`,
})
export class HlmDropdownMenuItemSubIndicator {}
