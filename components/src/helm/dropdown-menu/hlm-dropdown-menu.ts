// The menu panel. Use inside an <ng-template>: <ng-template #menu><hlm-dropdown-menu>…</hlm-dropdown-menu></ng-template>
// CDK menu gives role="menu", aria-orientation, roving focus with wrap, Home/End, typeahead and Escape.
import { Directive, ElementRef, booleanAttribute, inject, input, signal } from '@angular/core';
import { CdkMenu } from '@angular/cdk/menu';
import { MENU_SIDE, sideFromTransformOrigin, type MenuSide } from '@ds/brain/menu';

@Directive({
  selector: 'hlm-dropdown-menu, [hlmDropdownMenu]',
  exportAs: 'hlmDropdownMenu',
  hostDirectives: [CdkMenu],
  host: {
    'data-slot': 'dropdown-menu',
    '[class.ds-menu]': 'true',
    '[class.ds-menu--sub]': 'sub()',
    '[attr.data-side]': '_side()',
    '[attr.aria-labelledby]': '_menuSide?.triggerId ?? null',
  },
})
export class HlmDropdownMenu {
  /** Set automatically by hlm-dropdown-menu-sub. */
  readonly sub = input(false, { transform: booleanAttribute });
  private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly _menuSide = inject(MENU_SIDE, { optional: true });
  protected readonly _side = signal<MenuSide>(this._menuSide?.side() ?? 'bottom');

  constructor() {
    // CDK writes transform-origin on attach; read it next tick to know where the menu really opened.
    setTimeout(() => this._side.set(sideFromTransformOrigin(this._el.nativeElement.style.transformOrigin, this._menuSide?.side() ?? 'bottom')));
  }
}

/** A submenu panel. Same as hlm-dropdown-menu, opens to the side of its sub-trigger. */
@Directive({
  selector: 'hlm-dropdown-menu-sub, [hlmDropdownMenuSub]',
  exportAs: 'hlmDropdownMenuSub',
  hostDirectives: [CdkMenu],
  host: { 'data-slot': 'dropdown-menu-sub', class: 'ds-menu ds-menu--sub', '[attr.data-side]': '_side()', '[attr.aria-labelledby]': '_menuSide?.triggerId ?? null' },
})
export class HlmDropdownMenuSub {
  private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly _menuSide = inject(MENU_SIDE, { optional: true });
  protected readonly _side = signal<MenuSide>(this._menuSide?.side() ?? 'right');
  constructor() {
    setTimeout(() => this._side.set(sideFromTransformOrigin(this._el.nativeElement.style.transformOrigin, this._menuSide?.side() ?? 'right')));
  }
}
