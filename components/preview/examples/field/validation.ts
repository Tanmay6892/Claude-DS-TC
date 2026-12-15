import { Component, ElementRef, Injector, afterNextRender, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCheckboxImports } from '@ds/helm/checkbox';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';
import { HlmRadioGroupImports } from '@ds/helm/radio-group';
import { HlmSelectImports } from '@ds/helm/select';
import { HlmSwitchImports } from '@ds/helm/switch';
import { HlmTextareaImports } from '@ds/helm/textarea';

// Field composed with every control in one reactive form.
// Errors appear after a field is touched or the form is submitted, never while typing for the first time.
// On submit, focus moves to the first invalid control so keyboard and screen reader users land on it.
@Component({
  selector: 'field-validation-example',
  imports: [ReactiveFormsModule, HlmButtonImports, HlmFieldImports, HlmInputImports, HlmTextareaImports,
    HlmSelectImports, HlmCheckboxImports, HlmRadioGroupImports, HlmSwitchImports],
  styles: `
    form { display: grid; gap: var(--space-stack-lg); width: 100%; max-width: 480px; }
    .actions { display: flex; gap: var(--space-inline-md); align-items: center; }
  `,
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" (reset)="status.set('')" novalidate>
      <hlm-field>
        <label hlmLabel>Full name</label>
        <input hlmInput formControlName="name" autocomplete="name" />
        <hlm-error>Enter your full name.</hlm-error>
      </hlm-field>

      <hlm-field>
        <label hlmLabel>Work email</label>
        <input hlmInput type="email" formControlName="email" autocomplete="email" placeholder="name@company.com" />
        <hlm-hint>We'll send the invite here.</hlm-hint>
        <hlm-error>
          @if (form.controls.email.hasError('required')) { Enter your work email. }
          @else { Enter an email address in the format name@company.com. }
        </hlm-error>
      </hlm-field>

      <hlm-field>
        <label hlmLabel>Team size</label>
        <hlm-select formControlName="teamSize" placeholder="Choose a range">
          <hlm-option value="1-10">1 to 10 people</hlm-option>
          <hlm-option value="11-50">11 to 50 people</hlm-option>
          <hlm-option value="51-200">51 to 200 people</hlm-option>
          <hlm-option value="200+">More than 200 people</hlm-option>
        </hlm-select>
        <hlm-error>Choose your team size.</hlm-error>
      </hlm-field>

      <hlm-field>
        <label hlmLabel>Plan</label>
        <hlm-radio-group formControlName="plan">
          <hlm-radio value="starter">Starter, free for 3 agents</hlm-radio>
          <hlm-radio value="growth">Growth, $49 per agent</hlm-radio>
          <hlm-radio value="enterprise">Enterprise, custom pricing</hlm-radio>
        </hlm-radio-group>
        <hlm-error>Choose a plan.</hlm-error>
      </hlm-field>

      <hlm-field>
        <label hlmLabel>What will you use it for? (optional)</label>
        <textarea hlmTextarea formControlName="notes" rows="3" maxlength="200"></textarea>
        <hlm-hint>{{ form.controls.notes.value?.length ?? 0 }} of 200 characters</hlm-hint>
      </hlm-field>

      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmSwitch formControlName="updates" />
        <label hlmLabel>Email me product updates</label>
      </hlm-field>

      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmCheckbox formControlName="terms" />
        <label hlmLabel>I agree to the terms of service</label>
        <hlm-error>Agree to the terms to create your account.</hlm-error>
      </hlm-field>

      <div class="actions">
        <button hlmBtn type="submit">Create account</button>
        <button hlmBtn type="reset" variant="ghost">Reset</button>
        <span class="text-caption-md" role="status">{{ status() }}</span>
      </div>
    </form>
  `,
})
export class FieldValidationExample {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  protected readonly status = signal('');
  protected readonly form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    teamSize: this.fb.control<string | null>(null, Validators.required),
    plan: this.fb.control<string | null>(null, Validators.required),
    notes: [''],
    updates: [true],
    terms: [false, Validators.requiredTrue],
  });

  protected submit() {
    if (this.form.invalid) {
      this.status.set('Fix the highlighted fields.');
      // After the error state renders, land on the first problem (a radio group focuses its first radio).
      afterNextRender(() => this.host.querySelector<HTMLElement>('[aria-invalid="true"]:is(input, textarea, button), [aria-invalid="true"] input')?.focus(), { injector: this.injector });
      return;
    }
    this.status.set('Account created.');
  }
  // type="reset" makes FormGroupDirective call resetForm(): values, touched and submitted all clear.
}
