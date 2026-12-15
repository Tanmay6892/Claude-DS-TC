# Checkbox

GENERATED from `metadata/checkbox.json` and `preview/examples/checkbox/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Forms · **Status:** beta · **Version:** 0.1.0

Turns one option on or off, or picks several from a list. Native <input type=checkbox> with a token-drawn box, a check, and an indeterminate dash for partial selections.

```ts
import { HlmCheckboxImports } from '@ds/helm/checkbox';   // imports: [HlmCheckboxImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Box | Native input with appearance none. Border at rest, primary fill when checked or indeterminate. | `color.border.neutral.emphasis`, `color.background.primary.emphasis`, `radius.sm`, `icon-size.md`, `focus.ring.*` |
| Mark | Check or dash, drawn with a CSS mask in the on-emphasis color. | `color.foreground.neutral.on-emphasis` |
| Label | From hlm-field (horizontal) or a wrapping label. | `text.body.md` |

## Architecture

Angular 22 (standalone, signals) + @angular/forms. Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/field/brn-field.ts (BrnFieldControl)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/checkbox/` + `src/helm/checkbox/checkbox.css`. Class names and semantic tokens only.

Selector: `input[type=checkbox][hlmCheckbox]`

## API (inputs and outputs)

### input[type=checkbox][hlmCheckbox]

Styled native checkbox. checked, disabled and required work natively; value is boolean in Angular forms. Renders `input type=checkbox (helm directive, hosts BrnFieldControl)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `indeterminate` | `boolean` | false | Shows the dash and sets the native indeterminate property (announced as mixed). Use for a parent of partially selected children. |
| `id` | `string` | generated | Native id. Inside hlm-field the label's for= points at it automatically. |
| `required` | `boolean attribute` | false | Sets aria-required. Also read from Validators.required on the bound control. |
| `[formControl] / formControlName / [(ngModel)]` | `Angular forms` | — | Native value accessor. Touched, invalid and disabled state flow into aria-invalid and the field error. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `default` | One look. | box (off): color.border.neutral.emphasis; box (on): color.background.primary.emphasis; mark: color.foreground.neutral.on-emphasis |

## States

| State | Behaviour and tokens |
|---|---|
| unchecked | color.border.neutral.emphasis border on the surface fill. |
| hover | Border to color.border.primary.emphasis. |
| checked | Primary emphasis fill, check mark. Hover uses the -hover fill. |
| indeterminate | Primary fill with a dash. |
| focus-visible | Focus ring around the box (keyboard only). |
| disabled | Disabled fill and border; label dims. Not focusable. |
| invalid | Danger border and ring after touch or submit, e.g. terms not accepted (Validators.requiredTrue). |
| required | aria-required when a required validator is present. |

## Usage guidelines

**When to use**

- Several independent choices from a list.
- A single opt-in that takes effect when the form is submitted (I agree to the terms).
- A parent that selects or clears a set of children (indeterminate).

**When not to use**

- A setting that applies immediately: use Switch.
- Only one choice allowed: use Radio group.

**Do**

- Write labels as positive statements: Email me product updates.
- Stack options vertically, one per line.
- Make the label clickable (hlm-field horizontal does this).

**Don't**

- Use negative labels (Don't send emails).
- Trigger actions or navigation on change.
- Use a checkbox to apply a setting instantly.

## Content guidelines

- Positive, sentence case, no ending punctuation for options.
- Consent: say exactly what happens: I agree to the Terms of service.
- Error for required consent: Accept the terms to continue.

## Accessibility

checkbox (native). Indeterminate is announced as mixed.

| Keys | Action |
|---|---|
| Space | Toggles (native). |
| Tab / Shift+Tab | Each checkbox is its own tab stop. |

- Label with hlm-field (orientation horizontal), which links label for to the input.
- For a list of checkboxes, wrap them in fieldset + legend[hlmLabel] so the question is announced.
- Box is 16px (icon-size.md, as in Garden). The label is part of the click target, which keeps it above the 24×24px minimum.
- Works with ngModel, formControl and formControlName through a ControlValueAccessor; error state is invalid && (touched || form submitted), so nothing turns red while someone types for the first time.

## Examples

### Basic

Single checkboxes with labels and hints, disabled and checked states.

```ts
import { Component } from '@angular/core';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmCheckboxImports } from '@ds/helm/checkbox';

// Horizontal fields put the checkbox first and the label beside it. The whole label is clickable.
@Component({
  selector: 'checkbox-basic-example',
  imports: [HlmFieldImports, HlmCheckboxImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); }`,
  template: `
    <div class="col">
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmCheckbox checked />
        <label hlmLabel>Notify requester when the ticket is solved</label>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmCheckbox />
        <label hlmLabel>Add to knowledge base</label>
        <hlm-hint>Publishes a draft article from this ticket.</hlm-hint>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmCheckbox disabled checked />
        <label hlmLabel>Keep a copy (required by your plan)</label>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmCheckbox disabled />
        <label hlmLabel>Sync to CRM (not connected)</label>
      </hlm-field>
    </div>
  `,
})
export class CheckboxBasicExample {}
```

### Select all (indeterminate)

A parent checkbox that shows mixed state for a partial selection.

```ts
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmCheckboxImports } from '@ds/helm/checkbox';

// Indeterminate: the parent shows "some" when only part of the list is checked.
@Component({
  selector: 'checkbox-select-all-example',
  imports: [FormsModule, HlmFieldImports, HlmCheckboxImports],
  styles: `.col { display: grid; gap: var(--space-stack-sm); } .kids { display: grid; gap: var(--space-stack-sm); padding-inline-start: var(--space-inset-lg); }`,
  template: `
    <div class="col" role="group" aria-label="Notification channels">
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmCheckbox [checked]="all()" [indeterminate]="some()" (change)="setAll($any($event.target).checked)" />
        <label hlmLabel>All channels</label>
      </hlm-field>
      <div class="kids">
        @for (c of channels(); track c.name) {
          <hlm-field orientation="horizontal">
            <input type="checkbox" hlmCheckbox [ngModel]="c.on" (ngModelChange)="toggle(c.name, $event)" />
            <label hlmLabel>{{ c.name }}</label>
          </hlm-field>
        }
      </div>
    </div>
  `,
})
export class CheckboxSelectAllExample {
  protected readonly channels = signal([{ name: 'Email', on: true }, { name: 'SMS', on: false }, { name: 'Push', on: true }]);
  protected readonly all = computed(() => this.channels().every((c) => c.on));
  protected readonly some = computed(() => !this.all() && this.channels().some((c) => c.on));
  protected setAll(on: boolean) { this.channels.update((l) => l.map((c) => ({ ...c, on }))); }
  protected toggle(name: string, on: boolean) { this.channels.update((l) => l.map((c) => (c.name === name ? { ...c, on } : c))); }
}
```

## Tokens used

Collected from `src/helm/checkbox/checkbox.css` by the token lint (29 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.disabled.default` · `color.background.neutral.emphasis` · `color.background.neutral.emphasis-active` · `color.background.neutral.emphasis-hover` · `color.background.primary.emphasis` · `color.background.primary.emphasis-active` · `color.background.primary.emphasis-hover` · `color.background.surface.default` · `color.border.danger.emphasis` · `color.border.neutral.disabled` · `color.border.neutral.emphasis` · `color.border.primary.emphasis` · `color.foreground.neutral.disabled` · `color.foreground.neutral.on-emphasis` · `focus.ring.spacer-color` · `focus.ring.spacer-width` · `focus.ring.width` · `icon-size.md` · `icon-size.sm` · `motion.duration.100` · `motion.duration.150` · `motion.easing.standard` · `radius.full` · `radius.sm` · `shadow.elevation.sm` · `size.switch.track-height` · `size.switch.track-width` · `space.inset.xs`

## Notes for AI agents

- <hlm-field orientation="horizontal"><input type="checkbox" hlmCheckbox formControlName="terms" /><label hlmLabel>…</label></hlm-field>.
- Use Validators.requiredTrue for must-accept checkboxes.
- Use [indeterminate] for parent rows; compute it from children.
- Use Switch for instant settings, not checkbox.
