// Turns a menu item into a submenu trigger: <button hlmDropdownMenuItem [hlmDropdownMenuSubTrigger]="sub">.
// CDK opens it on hover, ArrowRight (ArrowLeft in RTL), Enter or Space; ArrowLeft/Escape close it.
import { Directive, ElementRef, computed, effect, forwardRef, inject, input } from '@angular/core';
import { CdkMenuTrigger } from '@angular/cdk/menu';
import { MENU_SIDE, createMenuPosition, ensureTriggerId, type MenuAlign, type MenuSide } from '@ds/brain/menu';

@Directive({
  selector: '[hlmDropdownMenuSubTrigger]',
  exportAs: 'hlmDropdownMenuSubTrigger',
  providers: [{ provide: MENU_SIDE, useExisting: forwardRef(() => HlmDropdownMenuSubTrigger) }],
  hostDirectives: [{
    directive: CdkMenuTrigger,
    inputs: ['cdkMenuTriggerFor: hlmDropdownMenuSubTrigger'],
    outputs: ['cdkMenuOpened: hlmDropdownMenuSubOpened', 'cdkMenuClosed: hlmDropdownMenuSubClosed'],
  }],
  host: { 'data-slot': 'dropdown-menu-sub-trigger' },
})
export class HlmDropdownMenuSubTrigger {
  readonly side = input<MenuSide>('right');
  readonly align = input<MenuAlign>('start');
  private readonly _cdk = inject(CdkMenuTrigger, { host: true });
  /** Id of the trigger element; the opened menu uses it for aria-labelledby. */
  readonly triggerId = ensureTriggerId(inject<ElementRef<HTMLElement>>(ElementRef).nativeElement);
  private readonly _positions = computed(() => createMenuPosition(this.align(), this.side()).map((p) => ({ ...p, offsetY: p.originY === 'top' ? -5 : p.originY === 'bottom' ? 5 : 0 })));
  constructor() {
    this._cdk.transformOriginSelector = '.ds-menu';
    effect(() => { this._cdk.menuPosition = this._positions(); });
  }
}
