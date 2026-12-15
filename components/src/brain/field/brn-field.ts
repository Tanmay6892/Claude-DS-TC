// Brain (headless) form field. Two directives that find each other through DI:
//   BrnField         sits on the wrapper. Owns the ids that tie label, hint, error and control together.
//   BrnFieldControl  sits on (or inside) the control. Reads Angular forms state and reports it to the field.
// The helm layer turns that into attributes: for/id on the label, aria-describedby, aria-invalid and
// aria-required on the control, and shows the error only when the field is in an error state.
//
// Error state (same rule as Angular Material and Spartan): the control is invalid AND
// (it has been touched OR its form has been submitted). So people aren't shouted at while typing.
import { DestroyRef, Directive, DoCheck, booleanAttribute, computed, inject, input, signal } from '@angular/core';
import { FormGroupDirective, NgControl, NgForm, Validators, type AbstractControl } from '@angular/forms';

let nextId = 0;
export const uniqueId = (prefix: string) => `${prefix}-${nextId++}`;

/** How a field's label points at its control: `for` for labelable elements, aria-labelledby for groups. */
export type LabelMode = 'for' | 'labelledby';

@Directive({ selector: '[brnField]', exportAs: 'brnField' })
export class BrnField {
  /** Force the error state, for fields that don't use Angular forms. */
  readonly invalid = input(false, { transform: booleanAttribute });
  /** Force required, for fields that don't use Angular forms. */
  readonly required = input(false, { transform: booleanAttribute });

  readonly labelId = uniqueId('brn-field-label');
  readonly control = signal<BrnFieldControl | null>(null);
  private readonly _hints = signal<string[]>([]);
  private readonly _errors = signal<string[]>([]);
  private readonly _fallbackId = uniqueId('brn-field-control');

  /** Id the control uses, so the label's `for` can point at it. */
  readonly controlId = computed(() => this.control()?.id() ?? this._fallbackId);
  readonly labelMode = computed<LabelMode>(() => this.control()?.labelMode ?? 'for');
  readonly errorState = computed(() => this.invalid() || !!this.control()?.errorState());
  readonly isRequired = computed(() => this.required() || !!this.control()?.isRequired());
  readonly isDisabled = computed(() => !!this.control()?.isDisabled());
  /** Hints always; errors only while the field is in an error state. */
  readonly describedBy = computed(() => [...this._hints(), ...(this.errorState() ? this._errors() : [])].join(' ') || null);

  addDescription(id: string, kind: 'hint' | 'error') {
    const s = kind === 'hint' ? this._hints : this._errors;
    s.update((ids) => [...ids, id]);
    return () => s.update((ids) => ids.filter((x) => x !== id));
  }
}

@Directive({ selector: '[brnFieldControl]', exportAs: 'brnFieldControl' })
export class BrnFieldControl implements DoCheck {
  readonly field = inject(BrnField, { optional: true });
  readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly _form = inject(FormGroupDirective, { optional: true }) ?? inject(NgForm, { optional: true });
  private readonly _destroy = inject(DestroyRef);

  /** Set by the helm control: 'labelledby' for groups (radio group), 'for' otherwise. */
  labelMode: LabelMode = 'for';
  /** Native `required` attribute or input on the control itself. */
  readonly requiredAttr = signal(false);

  private readonly _id = signal(uniqueId('brn-control'));
  readonly id = this._id.asReadonly();
  private readonly _state = signal({ invalid: false, touched: false, disabled: false, required: false });
  private readonly _submitted = signal(false);
  private _control: AbstractControl | null = null;

  readonly errorState = computed(() => this._state().invalid && (this._state().touched || this._submitted()));
  readonly isRequired = computed(() => this._state().required || this.requiredAttr() || !!this.field?.required());
  readonly isDisabled = computed(() => this._state().disabled);
  /** Ready-made ARIA values for whichever element is the real control. */
  readonly ariaDescribedBy = computed(() => this.field?.describedBy() ?? null);
  readonly ariaInvalid = computed(() => (this.errorState() || this.field?.invalid() ? 'true' : null));
  readonly ariaRequired = computed(() => (this.isRequired() ? 'true' : null));

  constructor() {
    this.field?.control.set(this);
    this._destroy.onDestroy(() => { if (this.field?.control() === this) this.field.control.set(null); });
    const sub = this._form?.ngSubmit.subscribe(() => { this._submitted.set(true); this._sync(); });
    this._destroy.onDestroy(() => sub?.unsubscribe());
  }

  /** Keep an existing id (from the template) instead of the generated one. */
  useId(id: string | null | undefined) { if (id) this._id.set(id); }

  // NgControl's control is only wired after the forms directives run, so attach lazily.
  ngDoCheck() {
    const c = this.ngControl?.control ?? null;
    if (c !== this._control) {
      this._control = c;
      if (c) {
        const s = c.events.subscribe(() => this._sync());
        this._destroy.onDestroy(() => s.unsubscribe());
      }
    }
    if (this._form && !this._form.submitted && this._submitted()) this._submitted.set(false); // form was reset
    this._sync();
  }

  private _sync() {
    const c = this._control;
    if (!c) return;
    const next = { invalid: c.invalid, touched: c.touched, disabled: c.disabled, required: c.hasValidator(Validators.required) || c.hasValidator(Validators.requiredTrue) };
    const prev = this._state();
    if (prev.invalid !== next.invalid || prev.touched !== next.touched || prev.disabled !== next.disabled || prev.required !== next.required) this._state.set(next);
  }
}
