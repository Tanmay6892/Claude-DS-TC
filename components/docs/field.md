# Field

GENERATED from `metadata/field.json` and `preview/examples/field/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Forms · **Status:** beta · **Version:** 0.1.0

Wraps any form control with a label, help text and an error message, and wires them up for assistive tech: label for/id (or aria-labelledby for groups), aria-describedby, aria-invalid and aria-required. Error visibility follows Angular forms state.

```ts
import { HlmFieldImports } from '@ds/helm/field';   // imports: [HlmFieldImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Field | hlm-field. Stacks the parts with stack spacing; horizontal orientation puts a checkbox or switch before its label. | `space.stack.*` |
| Label | label[hlmLabel] (or legend/span for groups). Required fields get an asterisk in the danger color. | `text.label.md`, `color.foreground.neutral.default`, `color.foreground.danger.default` |
| Control | Any control that carries BrnFieldControl: hlmInput, hlmTextarea, hlm-select, hlmCheckbox, hlmSwitch, hlm-radio-group. |  |
| Hint | hlm-hint. Help text that stays visible. Always in aria-describedby. | `text.caption.md`, `color.foreground.neutral.subtle` |
| Error | hlm-error. Hidden until the control is invalid and touched or submitted, then joins aria-describedby. Has an icon so it never relies on color alone. | `text.caption.md`, `color.foreground.danger.default`, `icon-size.sm` |

## Architecture

Angular 22 (standalone, signals) + @angular/forms. Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/field/brn-field.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/field/` + `src/helm/field/field.css`. Class names and semantic tokens only.

Selector: `hlm-field, label[hlmLabel], hlm-hint, hlm-error`

## API (inputs and outputs)

### hlm-field

Context for one control: generates ids and collects hint and error ids for aria-describedby. Renders `div-like block (helm component, hosts BrnField)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `orientation` | `'vertical' \| 'horizontal'` | 'vertical' | Horizontal for checkbox and switch: control first, then label and hint. |
| `invalid` | `boolean` | false | Force the error state without Angular forms (server errors, custom logic). |
| `required` | `boolean` | false | Mark required without a Validators.required (e.g. template-only forms). |

### label[hlmLabel]

Gets an id, and for= the control id when the control is a single native element. Groups (radio group, select trigger) are labelled with aria-labelledby instead. Renders `label | legend | span`.

_No props beyond standard HTML attributes._

### hlm-hint

Help text. Registered in aria-describedby whenever present. Renders `hlm-hint`.

_No props beyond standard HTML attributes._

### hlm-error

Error message. Shown and described only in the error state. Put one message per rule with @if, most important first. Renders `hlm-error`.

_No props beyond standard HTML attributes._

### brnField / brnFieldControl

Headless wiring. brnFieldControl reads NgControl (touched, invalid, disabled, required validator) and the parent form's submitted state, then exposes errorState, ariaDescribedBy, ariaInvalid and ariaRequired signals. Put it on a custom control to join a field. Renders `brain directives`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `vertical` | Default for inputs, textarea, select and radio groups. | gap: space.stack.xs |
| `horizontal` | Checkbox and switch: control first, label beside it, hint and error under the label. | gap: space.inline.sm |

## States

| State | Behaviour and tokens |
|---|---|
| default | Label, control and optional hint. |
| required | Label shows a danger-colored asterisk (aria-hidden); control gets aria-required="true". |
| invalid | After touch or submit: hlm-error becomes visible and is added to the control's aria-describedby; the control gets aria-invalid="true" and its danger styling. |
| disabled | When the control is disabled the label and hint switch to color.foreground.neutral.disabled. |

## Usage guidelines

**When to use**

- Every form control that is not labelled by its surroundings. That is nearly all of them.
- You need help text, a format example or validation messages tied to a control.

**When not to use**

- Search boxes in a toolbar where an aria-label and a search icon are clear enough.
- A checkbox inside a table row, labelled by the row with aria-label.

**Do**

- Write a short noun label and keep it visible. Placeholders are not labels.
- Put formatting rules in the hint before the person types (Use at least 8 characters), not only in the error afterwards.
- Validate on blur and on submit, then move focus to the first invalid control on submit.
- Mark the minority: if most fields are required, mark the optional ones instead and say so once at the top.

**Don't**

- Hide the label and rely on placeholder text.
- Show errors on the first keystroke or before the person has interacted.
- Use only red to show an error. The message and icon carry it.
- Stack several messages at once; show the most useful one.

## Content guidelines

- Labels: one to three words, sentence case, no colon: Work email, not Email Address:.
- Hints: one sentence that helps before the mistake: We'll send the invite here.
- Errors say what happened and how to fix it, in plain words: Enter an email like name@company.com, not Invalid input.
- Don't blame: Enter a team size between 1 and 500, not You entered a wrong number.
- Required: Enter your name, Choose a plan. Use the same verb as the control (enter for text, choose/select for options, accept for terms).

## Accessibility

No role of its own. Wires the label, description and state to the control.

| Keys | Action |
|---|---|
| — | The field adds no keyboard behaviour; each control keeps its own. |

- Label to control: <label for> for native inputs; aria-labelledby for hlm-select (a button) and hlm-radio-group (role radiogroup).
- aria-describedby lists hint ids always and error ids only in the error state, so screen readers don't read stale errors.
- aria-invalid and the visible error switch together, after touch or submit.
- The required asterisk is aria-hidden; aria-required carries the meaning.
- Errors have an icon and text, so color isn't the only signal (WCAG 1.4.1).

## Examples

### Label, hint and error

The three parts around an input. Leave the field empty and tab away to see the error and its aria wiring.

```ts
import { Component } from '@angular/core';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';

// The label's for=, the hint's id and aria-describedby are wired for you.
@Component({
  selector: 'field-basic-example',
  imports: [HlmFieldImports, HlmInputImports],
  styles: `.col { display: grid; gap: var(--space-stack-lg); width: 360px; }`,
  template: `
    <div class="col">
      <hlm-field>
        <label hlmLabel>Display name</label>
        <input hlmInput autocomplete="nickname" />
        <hlm-hint>Shown on tickets and comments. You can change it later.</hlm-hint>
      </hlm-field>
      <hlm-field required>
        <label hlmLabel>Work email</label>
        <input hlmInput type="email" autocomplete="email" placeholder="name@company.com" />
      </hlm-field>
      <hlm-field invalid>
        <label hlmLabel>Company website</label>
        <input hlmInput type="url" value="acme" />
        <hlm-error>Enter a full web address, like https://acme.com.</hlm-error>
      </hlm-field>
    </div>
  `,
})
export class FieldBasicExample {}
```

### Validation with every control

One reactive form using every Forms component. Submit it empty: errors appear and focus moves to the first invalid control.

```ts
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
```

## Tokens used

Collected from `src/helm/field/field.css` by the token lint (12 tokens, all semantic or from categories without a semantic layer):

`color.foreground.danger.default` · `color.foreground.neutral.default` · `color.foreground.neutral.disabled` · `color.foreground.neutral.subtle` · `icon-size.sm` · `space.inline.sm` · `space.inline.xs` · `space.inset.xs` · `space.stack.xs` · `text.body.md` · `text.caption.md` · `text.label.md`

## Notes for AI agents

- Wrap every control: <hlm-field><label hlmLabel>…</label><control/><hlm-hint>…</hlm-hint><hlm-error>…</hlm-error></hlm-field>.
- Do not write for=, id, aria-describedby, aria-invalid or aria-required by hand; the field sets them.
- Use orientation="horizontal" for hlmCheckbox and hlmSwitch.
- Use one hlm-error per validator with @if (form.controls.x.hasError('required')), most important first.
- Use Validators.required (or the required attribute) so aria-required is set.
- On submit, call form.markAllAsTouched() and focus the first [aria-invalid="true"] element.
