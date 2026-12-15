// Brain (headless) Select: the WAI-ARIA "select-only combobox" pattern.
//   https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/
// Focus never leaves the trigger (role="combobox"). The open listbox is navigated with
// aria-activedescendant, which keeps screen readers on one element and makes Tab behave normally.
// Implements ControlValueAccessor, so it works with ngModel, formControl and formControlName.
import { Directive, ElementRef, booleanAttribute, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { NgControl, type ControlValueAccessor } from '@angular/forms';
import { uniqueId } from '@ds/brain/field';

@Directive({ selector: '[brnSelectOption]', exportAs: 'brnSelectOption' })
export class BrnSelectOption<T = unknown> {
  readonly value = input.required<T>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly id = uniqueId('brn-select-option');
  readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly _select = inject(BrnSelect);
  readonly selected = computed(() => Object.is(this._select.value(), this.value()));
  readonly active = computed(() => this._select.activeId() === this.id);
  constructor() {
    this._select.register(this);
  }
  /** Text used for the trigger and typeahead. */
  label() { return (this.el.textContent || '').trim().replace(/\s+/g, ' '); }
  ngOnDestroy() { this._select.unregister(this); }
}

@Directive({ selector: '[brnSelect]', exportAs: 'brnSelect' })
export class BrnSelect<T = unknown> implements ControlValueAccessor {
  readonly disabledInput = input(false, { transform: booleanAttribute, alias: 'disabled' });
  readonly listboxId = uniqueId('brn-select-listbox');
  readonly value = signal<T | null>(null);
  readonly open = signal(false);
  readonly activeId = signal<string | null>(null);
  readonly options = signal<BrnSelectOption<T>[]>([]);
  private readonly _formDisabled = signal(false);
  readonly disabled = computed(() => this.disabledInput() || this._formDisabled());
  readonly selectedOption = computed(() => this.options().find((o) => o.selected()) ?? null);

  private _onChange: (v: T | null) => void = () => {};
  private _onTouched: () => void = () => {};
  private _typed = '';
  private _typedTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    const ngControl = inject(NgControl, { optional: true, self: true });
    if (ngControl) ngControl.valueAccessor = this;
    // keep the active option visible while the list scrolls
    effect(() => {
      const id = this.activeId();
      if (!id || !this.open()) return;
      untracked(() => queueMicrotask(() => this.options().find((o) => o.id === id)?.el.scrollIntoView({ block: 'nearest' })));
    });
  }

  register(o: BrnSelectOption<T>) { this.options.update((l) => [...l, o]); }
  unregister(o: BrnSelectOption<T>) { this.options.update((l) => l.filter((x) => x !== o)); }

  // ControlValueAccessor
  writeValue(v: T | null) { this.value.set(v); }
  registerOnChange(fn: (v: T | null) => void) { this._onChange = fn; }
  registerOnTouched(fn: () => void) { this._onTouched = fn; }
  setDisabledState(d: boolean) { this._formDisabled.set(d); }

  private enabled() { return this.options().filter((o) => !o.disabled()); }
  private sorted() { // DOM order, in case options were registered out of order
    return this.enabled().sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  }

  show(focus: 'selected' | 'first' | 'last' = 'selected') {
    if (this.disabled()) return;
    const list = this.sorted();
    const target = focus === 'first' ? list[0] : focus === 'last' ? list[list.length - 1] : (this.selectedOption() && !this.selectedOption()!.disabled() ? this.selectedOption()! : list[0]);
    this.activeId.set(target?.id ?? null);
    this.open.set(true);
  }
  close() { this.open.set(false); this.activeId.set(null); }
  toggle() { this.open() ? this.close() : this.show(); }

  select(o: BrnSelectOption<T> | undefined) {
    if (!o || o.disabled()) return;
    if (!Object.is(o.value(), this.value())) { this.value.set(o.value()); this._onChange(o.value()); }
    this.close();
  }
  markTouched() { this._onTouched(); }

  private move(delta: number | 'first' | 'last') {
    const list = this.sorted();
    if (!list.length) return;
    const i = list.findIndex((o) => o.id === this.activeId());
    const n = delta === 'first' ? 0 : delta === 'last' ? list.length - 1 : Math.min(list.length - 1, Math.max(0, (i < 0 ? 0 : i) + delta));
    this.activeId.set(list[n].id);
  }

  private typeahead(ch: string) {
    clearTimeout(this._typedTimer);
    this._typed += ch.toLowerCase();
    this._typedTimer = setTimeout(() => (this._typed = ''), 500);
    const list = this.sorted();
    const i = list.findIndex((o) => o.id === (this.activeId() ?? this.selectedOption()?.id));
    const same = this._typed.split('').every((c) => c === this._typed[0]);
    const term = same ? this._typed[0] : this._typed;
    const order = same ? [...list.slice(i + 1), ...list.slice(0, i + 1)] : [...list.slice(Math.max(i, 0)), ...list.slice(0, Math.max(i, 0))];
    const hit = order.find((o) => o.label().toLowerCase().startsWith(term));
    if (hit) { if (!this.open()) this.show(); this.activeId.set(hit.id); }
  }

  /** Keyboard handling for the trigger (focus stays there while the list is open). */
  onKeydown(e: KeyboardEvent) {
    if (this.disabled()) return;
    const open = this.open();
    const active = () => this.options().find((o) => o.id === this.activeId());
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); this.show(); return; }
      if (e.key === 'Home') { e.preventDefault(); this.show('first'); return; }
      if (e.key === 'End') { e.preventDefault(); this.show('last'); return; }
    } else {
      switch (e.key) {
        case 'ArrowDown': e.preventDefault(); if (e.altKey) this.select(active()); else this.move(1); return;
        case 'ArrowUp': e.preventDefault(); if (e.altKey) this.select(active()); else this.move(-1); return;
        case 'Home': e.preventDefault(); this.move('first'); return;
        case 'End': e.preventDefault(); this.move('last'); return;
        case 'PageDown': e.preventDefault(); this.move(10); return;
        case 'PageUp': e.preventDefault(); this.move(-10); return;
        case 'Enter': e.preventDefault(); this.select(active()); return;
        case ' ': if (!this._typed) { e.preventDefault(); this.select(active()); return; } break;
        case 'Escape': e.preventDefault(); e.stopPropagation(); this.close(); return;
        case 'Tab': this.select(active()); return; // APG: Tab selects and moves on
      }
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); this.typeahead(e.key); }
  }
}
