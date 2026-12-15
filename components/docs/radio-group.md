# Radio group

GENERATED from `metadata/radio-group.json` and `preview/examples/radio-group/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Forms · **Status:** beta · **Version:** 0.1.0

Pick exactly one option from a small, visible set. Native radios inside a role=radiogroup, so arrow keys move and select and the group is one tab stop. Works with Angular forms.

```ts
import { HlmRadioGroupImports } from '@ds/helm/radio-group';   // imports: [HlmRadioGroupImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Group | hlm-radio-group, role="radiogroup", labelled by the field label. Vertical or horizontal. | `space.stack.sm`, `space.inline.xl` |
| Radio | Native radio with appearance none: ring at rest, primary ring and dot when checked. | `color.border.neutral.emphasis`, `color.background.primary.emphasis`, `radius.full`, `icon-size.md`, `focus.ring.*` |
| Label | Projected content of hlm-radio, linked with label for. | `text.body.md` |

## Architecture

Angular 22 (standalone, signals) + @angular/forms. Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/radio-group/brn-radio-group.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/radio-group/` + `src/helm/radio-group/radio-group.css`. Class names and semantic tokens only.

Selector: `hlm-radio-group, hlm-radio`

## API (inputs and outputs)

### hlm-radio-group

Holds the value. Bind ngModel, formControl or formControlName here. Renders `hlm-radio-group[role=radiogroup] (hosts BrnRadioGroup + BrnFieldControl)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `orientation` | `'vertical' \| 'horizontal'` | 'vertical' | Horizontal only for 2–3 short options. |
| `name` | `string` | generated | Native radio name. Generated so groups never clash. |
| `disabled` | `boolean` | false | Disables every radio. Also set by FormControl.disable(). |
| `[formControl] / formControlName / [(ngModel)]` | `Angular forms` | — | The selected option's value. Touched when focus leaves the group. |

### hlm-radio

One option. Content is the label. Renders `hlm-radio > input[type=radio] + label`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `T (required)` | — | Value written to the group when selected. Any type. |
| `disabled` | `boolean` | false | Disables this option only. |

### brnRadioGroup / brnRadio

Headless value, name and ControlValueAccessor. Renders `brain directives`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `vertical` | Default. Easiest to scan. | gap: space.stack.sm |
| `horizontal` | 2–3 short options, like Yes / No. | gap: space.inline.xl |

## States

| State | Behaviour and tokens |
|---|---|
| unchecked | color.border.neutral.emphasis ring. |
| hover | Ring to color.border.primary.emphasis. |
| checked | Primary ring with an inner dot. |
| focus-visible | Focus ring around the focused radio. |
| disabled | Disabled colors, not focusable; whole group or single option. |
| invalid | Danger rings and field error after the group is left untouched-but-required or on submit. |
| required | aria-required on the radiogroup. |

## Usage guidelines

**When to use**

- One choice from 2 to 5 options that people should see side by side.
- The difference between options needs a short description.

**When not to use**

- More than ~6 options: use Select.
- Several choices: use checkboxes.
- On/off: use Switch or a single checkbox.

**Do**

- Pre-select the safest or most common option when one exists.
- Keep options mutually exclusive and in a logical order.
- Use the field label as the question.

**Don't**

- Leave a required group with no clear default unless choosing is the point.
- Use horizontal layout for long labels.
- Change other parts of the page drastically on selection without warning.

## Content guidelines

- Field label is the question: Plan, or How should we contact you?
- Options: short, parallel, sentence case.
- Error: Choose a plan.

## Accessibility

radiogroup with native radio inputs.

| Keys | Action |
|---|---|
| Tab / Shift+Tab | One tab stop: lands on the checked radio, or the first one when none is checked. |
| Arrow Down / Arrow Right | Moves to and selects the next radio, wrapping (native). |
| Arrow Up / Arrow Left | Moves to and selects the previous radio, wrapping (native). |
| Space | Selects the focused radio if none is selected. |

- Native radios give roving focus for free: one tab stop, arrows move and check.
- The group is labelled by the field label (aria-labelledby) and described by its hint and error.
- Disabled radios are skipped by the arrows.
- Works with ngModel, formControl and formControlName through a ControlValueAccessor; error state is invalid && (touched || form submitted), so nothing turns red while someone types for the first time.

## Examples

### Basic with FormControl

Vertical group bound to a FormControl, with a hint.

```ts
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmRadioGroupImports } from '@ds/helm/radio-group';

// One tab stop for the group. Arrow keys move and select, like any native radio group.
@Component({
  selector: 'radio-group-basic-example',
  imports: [ReactiveFormsModule, HlmFieldImports, HlmRadioGroupImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); }`,
  template: `
    <div class="col">
      <hlm-field>
        <label hlmLabel>Notify me about</label>
        <hlm-radio-group [formControl]="notify">
          <hlm-radio value="all">All new tickets</hlm-radio>
          <hlm-radio value="assigned">Tickets assigned to me</hlm-radio>
          <hlm-radio value="mentions">Only mentions</hlm-radio>
          <hlm-radio value="none" disabled>Nothing (required while on call)</hlm-radio>
        </hlm-radio-group>
        <hlm-hint>Applies to email and push.</hlm-hint>
      </hlm-field>
      <span class="text-caption-md">Value: {{ notify.value }}</span>
    </div>
  `,
})
export class RadioGroupBasicExample {
  protected readonly notify = new FormControl('assigned');
}
```

### Horizontal and disabled

Numeric values in a horizontal group, and a fully disabled group.

```ts
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmRadioGroupImports } from '@ds/helm/radio-group';

// Horizontal suits two or three short options. Any value type works, not only strings.
@Component({
  selector: 'radio-group-horizontal-example',
  imports: [FormsModule, HlmFieldImports, HlmRadioGroupImports],
  styles: `.col { display: grid; gap: var(--space-stack-lg); }`,
  template: `
    <div class="col">
      <hlm-field>
        <label hlmLabel>Density</label>
        <hlm-radio-group orientation="horizontal" [(ngModel)]="density">
          <hlm-radio [value]="1">Compact</hlm-radio>
          <hlm-radio [value]="2">Default</hlm-radio>
          <hlm-radio [value]="3">Comfortable</hlm-radio>
        </hlm-radio-group>
      </hlm-field>
      <hlm-field>
        <label hlmLabel>Billing cycle (disabled)</label>
        <hlm-radio-group orientation="horizontal" disabled [ngModel]="'yearly'">
          <hlm-radio value="monthly">Monthly</hlm-radio>
          <hlm-radio value="yearly">Yearly</hlm-radio>
        </hlm-radio-group>
      </hlm-field>
    </div>
  `,
})
export class RadioGroupHorizontalExample {
  protected readonly density = signal(2);
}
```

## Tokens used

Collected from `src/helm/radio-group/radio-group.css` by the token lint (24 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.disabled.default` · `color.background.primary.emphasis` · `color.background.primary.emphasis-hover` · `color.background.surface.default` · `color.border.danger.emphasis` · `color.border.neutral.disabled` · `color.border.neutral.emphasis` · `color.border.primary.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.disabled` · `color.foreground.neutral.on-emphasis` · `focus.ring.spacer-color` · `focus.ring.spacer-width` · `focus.ring.width` · `icon-size.md` · `motion.duration.100` · `motion.easing.standard` · `radius.full` · `space.inline.sm` · `space.inline.xl` · `space.stack.sm` · `space.stack.xs` · `text.body.md`

## Notes for AI agents

- <hlm-field><label hlmLabel>Plan</label><hlm-radio-group formControlName="plan"><hlm-radio value="team">Team</hlm-radio>…</hlm-radio-group></hlm-field>.
- Bind the form control on the group, not on radios.
- Use Select when there are more than 5–6 options.
- Do not add tabindex or key handlers; native radios handle it.
