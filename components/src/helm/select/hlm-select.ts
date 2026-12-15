// Helm Select: a button trigger (role="combobox") plus a listbox in a CDK overlay.
//   <hlm-select formControlName="country" placeholder="Choose a country">
//     <hlm-option value="in">India</hlm-option>
//     <hlm-option value="us">United States</hlm-option>
//   </hlm-select>
// Keyboard, typeahead and ControlValueAccessor come from BrnSelect (brain). Positioning and
// outside-click come from the CDK overlay, which flips the list above when there's no room below.
import { ChangeDetectionStrategy, Component, ElementRef, ViewEncapsulation, computed, inject, input } from '@angular/core';
import { CdkConnectedOverlay, CdkOverlayOrigin, type ConnectedPosition } from '@angular/cdk/overlay';
import { BrnField, BrnFieldControl } from '@ds/brain/field';
import { BrnSelect, BrnSelectOption } from '@ds/brain/select';
import { wireFieldControl } from '@ds/helm/input';
import { HlmIcon, phCaretDownBold, phCheckBold } from '@ds/helm/icon';

const POSITIONS: ConnectedPosition[] = [
  { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
  { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4 },
];

@Component({
  selector: 'hlm-select',
  exportAs: 'hlmSelect',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CdkConnectedOverlay, CdkOverlayOrigin, HlmIcon],
  hostDirectives: [{ directive: BrnSelect, inputs: ['disabled'] }, BrnFieldControl],
  host: { class: 'ds-select', '[attr.data-open]': '_s.open() ? "" : null' },
  template: `
    <button type="button" class="ds-input ds-select__trigger" cdkOverlayOrigin #origin="cdkOverlayOrigin"
      [class.ds-input--sm]="size() === 'sm'" [class.ds-input--lg]="size() === 'lg'"
      role="combobox" aria-haspopup="listbox" [id]="_ctl.id()"
      [attr.aria-expanded]="_s.open()" [attr.aria-controls]="_s.listboxId"
      [attr.aria-activedescendant]="_s.open() ? _s.activeId() : null"
      [attr.aria-describedby]="_ctl.ariaDescribedBy()" [attr.aria-invalid]="_ctl.ariaInvalid()" [attr.aria-required]="_ctl.ariaRequired()"
      [attr.aria-label]="_field ? null : ariaLabel()" [disabled]="_s.disabled()"
      (click)="_s.toggle()" (keydown)="_s.onKeydown($event)" (blur)="_onBlur()">
      <span class="ds-select__value" [class.ds-select__placeholder]="!_s.selectedOption()">{{ _label() }}</span>
      <hlm-icon class="ds-select__chevron" [icon]="_chevron" />
    </button>
    <ng-template cdkConnectedOverlay [cdkConnectedOverlayOrigin]="origin" [cdkConnectedOverlayOpen]="_s.open()"
      [cdkConnectedOverlayPositions]="positions" [cdkConnectedOverlayMinWidth]="origin.elementRef.nativeElement.offsetWidth"
      (overlayOutsideClick)="_outside($event)" (detach)="_s.close()">
      <div class="ds-listbox" role="listbox" [id]="_s.listboxId" [attr.aria-labelledby]="_field?.labelId ?? null" [attr.aria-label]="_field ? null : ariaLabel()" tabindex="-1">
        <ng-content />
      </div>
    </ng-template>
  `,
})
export class HlmSelect {
  protected readonly _chevron = phCaretDownBold;
  /** Shown until a value is chosen. Write it as an instruction: "Choose a country". */
  readonly placeholder = input('Select an option');
  /** Height: sm 32px, md 40px, lg 48px. */
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  /** Accessible name when the select isn't inside an hlm-field with a label. */
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });
  protected readonly positions = POSITIONS;
  protected readonly _s = inject(BrnSelect);
  protected readonly _ctl = wireFieldControl();
  protected readonly _field = inject(BrnField, { optional: true });
  protected readonly _label = computed(() => this._s.selectedOption()?.label() ?? this.placeholder());
  protected _onBlur() { if (!this._s.open()) this._s.markTouched(); }
  private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected _outside(e: MouseEvent) {
    if (this._host.contains(e.target as Node)) return; // our own trigger toggles itself
    this._s.close();
    this._s.markTouched();
  }
}

@Component({
  selector: 'hlm-option',
  exportAs: 'hlmOption',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmIcon],
  hostDirectives: [{ directive: BrnSelectOption, inputs: ['value', 'disabled'] }],
  host: {
    class: 'ds-option', role: 'option', '[id]': '_o.id',
    '[attr.aria-selected]': '_o.selected()', '[attr.aria-disabled]': '_o.disabled() ? "true" : null',
    '[attr.data-active]': '_o.active() ? "" : null',
    '(click)': '_select.select(_o)', '(mousemove)': '_hover()', '(mousedown)': '$event.preventDefault()',
  },
  template: `<span class="ds-option__check" aria-hidden="true"><hlm-icon [icon]="_check" /></span><ng-content />`,
})
export class HlmOption {
  protected readonly _check = phCheckBold;
  protected readonly _o = inject(BrnSelectOption);
  protected readonly _select = inject(BrnSelect);
  protected _hover() { if (!this._o.disabled() && !this._o.active()) this._select.activeId.set(this._o.id); }
}
