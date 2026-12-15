// Brain (headless) Radio group. Each option is a native <input type="radio"> sharing one name, so the
// browser provides the radio-group keyboard model for free: one tab stop (roving tabindex), arrow keys
// move and select, Space selects. This directive adds what natives lack: one ControlValueAccessor for
// the whole group (ngModel / formControl / formControlName), any value type, and group-level disabled.
import { Directive, ElementRef, booleanAttribute, computed, inject, input, signal } from '@angular/core';
import { NgControl, type ControlValueAccessor } from '@angular/forms';
import { uniqueId } from '@ds/brain/field';

@Directive({
  selector: '[brnRadioGroup]',
  exportAs: 'brnRadioGroup',
  host: { role: 'radiogroup', '(focusout)': '_focusOut($event)' },
})
export class BrnRadioGroup<T = unknown> implements ControlValueAccessor {
  readonly disabledInput = input(false, { transform: booleanAttribute, alias: 'disabled' });
  /** Native name shared by the radios. Generated if you don't set one. */
  readonly nameInput = input<string | undefined>(undefined, { alias: 'name' });
  private readonly _generated = uniqueId('brn-radio-group');
  readonly name = computed(() => this.nameInput() ?? this._generated);
  readonly value = signal<T | null>(null);
  private readonly _formDisabled = signal(false);
  readonly disabled = computed(() => this.disabledInput() || this._formDisabled());
  private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private _onChange: (v: T | null) => void = () => {};
  private _onTouched: () => void = () => {};

  constructor() {
    const ngControl = inject(NgControl, { optional: true, self: true });
    if (ngControl) ngControl.valueAccessor = this;
  }
  writeValue(v: T | null) { this.value.set(v); }
  registerOnChange(fn: (v: T | null) => void) { this._onChange = fn; }
  registerOnTouched(fn: () => void) { this._onTouched = fn; }
  setDisabledState(d: boolean) { this._formDisabled.set(d); }

  select(v: T) { this.value.set(v); this._onChange(v); }
  /** Touched when focus leaves the whole group, not when it moves between radios. */
  protected _focusOut(e: FocusEvent) {
    if (!this._host.contains(e.relatedTarget as Node | null)) this._onTouched();
  }
}

@Directive({ selector: '[brnRadio]', exportAs: 'brnRadio' })
export class BrnRadio<T = unknown> {
  readonly value = input.required<T>();
  readonly disabledInput = input(false, { transform: booleanAttribute, alias: 'disabled' });
  readonly group = inject<BrnRadioGroup<T>>(BrnRadioGroup);
  readonly inputId = uniqueId('brn-radio');
  readonly checked = computed(() => Object.is(this.group.value(), this.value()));
  readonly disabled = computed(() => this.disabledInput() || this.group.disabled());
}
