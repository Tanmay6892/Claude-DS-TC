// Opens a menu template. Put it on a button: <button hlmBtn [hlmDropdownMenuTrigger]="menu">.
// Behaviour is CDK's menu trigger (aria-haspopup, aria-expanded, aria-controls, Enter/Space/ArrowDown
// open and focus the first item, ArrowUp the last, focus returns here on close).
import { Directive, ElementRef, computed, effect, forwardRef, inject, input } from '@angular/core';
import { CdkMenuTrigger } from '@angular/cdk/menu';
import { MENU_SIDE, createMenuPosition, ensureTriggerId, type MenuAlign, type MenuSide } from '@ds/brain/menu';

@Directive({
  selector: '[hlmDropdownMenuTrigger]',
  exportAs: 'hlmDropdownMenuTrigger',
  providers: [{ provide: MENU_SIDE, useExisting: forwardRef(() => HlmDropdownMenuTrigger) }],
  hostDirectives: [{
    directive: CdkMenuTrigger,
    inputs: ['cdkMenuTriggerFor: hlmDropdownMenuTrigger', 'cdkMenuTriggerData: hlmDropdownMenuTriggerData'],
    outputs: ['cdkMenuOpened: hlmDropdownMenuOpened', 'cdkMenuClosed: hlmDropdownMenuClosed'],
  }],
  host: { 'data-slot': 'dropdown-menu-trigger' },
})
export class HlmDropdownMenuTrigger {
  /** Preferred side. The menu flips when there isn't room. */
  readonly side = input<MenuSide>('bottom');
  /** Alignment against the trigger. Falls back to the other alignments when there isn't room. */
  readonly align = input<MenuAlign>('start');

  private readonly _cdk = inject(CdkMenuTrigger, { host: true });
  /** Id of the trigger element; the opened menu uses it for aria-labelledby. */
  readonly triggerId = ensureTriggerId(inject<ElementRef<HTMLElement>>(ElementRef).nativeElement);
  private readonly _positions = computed(() => createMenuPosition(this.align(), this.side()));

  constructor() {
    this._cdk.transformOriginSelector = '.ds-menu';
    effect(() => { this._cdk.menuPosition = this._positions(); });
  }
}
