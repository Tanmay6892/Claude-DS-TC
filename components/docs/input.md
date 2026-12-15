# Input

GENERATED from `metadata/input.json` and `preview/examples/input/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Forms · **Status:** beta · **Version:** 0.1.0

Single-line text entry on a native <input>: text, email, password, number, search, tel, url. Three sizes on the control grid and full states including readonly and invalid.

```ts
import { HlmInputImports } from '@ds/helm/input';   // imports: [HlmInputImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Container | The native input. Border, fill, radius and focus ring. | `color.background.surface.default`, `color.border.neutral.*`, `radius.md`, `size.control.*`, `focus.ring.*` |
| Value | Typed text in the body style. | `text.body.md`, `color.foreground.neutral.default` |
| Placeholder | Example value only, never the label. | `color.foreground.neutral.subtle` |

## Architecture

Angular 22 (standalone, signals) + @angular/forms. Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/field/brn-field.ts (BrnFieldControl)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/input/` + `src/helm/input/input.css`. Class names and semantic tokens only.

Selector: `input[hlmInput]`

## API (inputs and outputs)

### input[hlmInput]

Styled native input. All native attributes work: type, autocomplete, inputmode, maxlength, readonly, disabled. Renders `input (helm directive, hosts BrnFieldControl)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `'sm' \| 'md' \| 'lg'` | 'md' | Height 32, 40 or 48px from size.control.*. |
| `id` | `string` | generated | Native id. Inside hlm-field the label's for= points at it automatically. |
| `required` | `boolean attribute` | false | Sets aria-required. Also read from Validators.required on the bound control. |
| `[formControl] / formControlName / [(ngModel)]` | `Angular forms` | — | Native value accessor. Touched, invalid and disabled state flow into aria-invalid and the field error. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `default` | One look; type and size change, not variant. | background: color.background.surface.default; border: color.border.neutral.default (-hover); foreground: color.foreground.neutral.default |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `sm` | size.control.sm (32px) | text.body.sm | icon-size.sm | Dense forms: filters, table toolbars. |
| `md` | size.control.md (40px) | text.body.md | icon-size.md | Default. Same height as a md button so they line up in a row. |
| `lg` | size.control.lg (48px) | text.body.lg | icon-size.md | Touch-first or single-field forms such as sign-in. |

## States

| State | Behaviour and tokens |
|---|---|
| default | color.background.surface.default fill, color.border.neutral.default edge. |
| hover | Border steps to color.border.neutral.default-hover. |
| focus-visible | color.border.primary.emphasis border plus the Garden focus ring (focus.ring.*). |
| disabled | color.background.disabled.default, color.foreground.neutral.disabled, no hover, cursor not-allowed. Native disabled, so it leaves the tab order and is not submitted. |
| readonly | Recessed fill (color.background.surface.recessed), no hover change, still focusable, selectable and submitted. |
| invalid | aria-invalid="true" once the control is touched or the form submitted: color.border.danger.emphasis, danger focus ring, and hlm-error appears and joins aria-describedby. |
| required | aria-required="true"; the field label adds a visual asterisk (hidden from assistive tech, which already hears required). |

## Usage guidelines

**When to use**

- Short free text: names, emails, numbers, search terms, URLs.

**When not to use**

- More than one line of text: use Textarea.
- Picking from a known list: use Select (5 to ~15 options) or Radio group (2 to 5).
- Dates: use a date picker when one exists.

**Do**

- Set the right type, autocomplete and inputmode so mobile keyboards and password managers help.
- Size the field to the expected answer where layout allows (postcode narrower than address).
- Use readonly for values people need to see or copy but not change.

**Don't**

- Use disabled to show a value someone should be able to read and copy; use readonly.
- Add color, padding or height classes; use size.
- Use placeholder as a label or for required instructions.

## Content guidelines

- Placeholder only for an example format: name@company.com. Keep it shorter than the field.
- Don't repeat the label in the placeholder.
- Units belong in the label or hint (Team size, people), not typed by the user.

## Accessibility

textbox (native input). type=search is searchbox; type=number is spinbutton.

| Keys | Action |
|---|---|
| Tab / Shift+Tab | Moves focus in and out. Readonly inputs stay in the order; disabled ones are skipped. |
| Arrow Up / Down | type=number: steps the value (native). |

- Label it with hlm-field (label for) or aria-label when there is no visible label.
- Works with ngModel, formControl and formControlName through a ControlValueAccessor; error state is invalid && (touched || form submitted), so nothing turns red while someone types for the first time.
- Native required attribute or Validators.required both set aria-required.
- Focus ring meets 3:1 against the surface in both modes.

## Examples

### Types

Native types with matching autocomplete and inputmode.

```ts
import { Component } from '@angular/core';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';

// Use the right type and autocomplete: mobile keyboards and password managers depend on them.
@Component({
  selector: 'input-types-example',
  imports: [HlmFieldImports, HlmInputImports],
  styles: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-stack-lg); width: 100%; }`,
  template: `
    <div class="grid">
      <hlm-field><label hlmLabel>Email</label><input hlmInput type="email" autocomplete="email" /></hlm-field>
      <hlm-field><label hlmLabel>Password</label><input hlmInput type="password" autocomplete="current-password" /></hlm-field>
      <hlm-field><label hlmLabel>Phone</label><input hlmInput type="tel" autocomplete="tel" inputmode="tel" /></hlm-field>
      <hlm-field><label hlmLabel>Seats</label><input hlmInput type="number" min="1" value="5" /></hlm-field>
      <hlm-field><label hlmLabel>Search tickets</label><input hlmInput type="search" placeholder="Subject, requester or ID" /></hlm-field>
      <hlm-field><label hlmLabel>Due date</label><input hlmInput type="date" /></hlm-field>
    </div>
  `,
})
export class InputTypesExample {}
```

### Sizes

Heights match buttons of the same size, so an input and a button line up in a row.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmInputImports } from '@ds/helm/input';

// Inputs share size.control.* with buttons, so a search box and its button line up.
@Component({
  selector: 'input-sizes-example',
  imports: [HlmButtonImports, HlmInputImports],
  styles: `.row { display: flex; gap: var(--space-inline-sm); width: 100%; max-width: 480px; } .col { display: grid; gap: var(--space-stack-md); width: 100%; }`,
  template: `
    <div class="col">
      <div class="row"><input hlmInput size="sm" aria-label="Small search" placeholder="Small · 32" /><button hlmBtn size="sm">Search</button></div>
      <div class="row"><input hlmInput aria-label="Medium search" placeholder="Medium · 40" /><button hlmBtn>Search</button></div>
      <div class="row"><input hlmInput size="lg" aria-label="Large search" placeholder="Large · 48" /><button hlmBtn size="lg">Search</button></div>
    </div>
  `,
})
export class InputSizesExample {}
```

### States

Default, readonly, disabled, required and invalid side by side.

```ts
import { Component } from '@angular/core';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';

@Component({
  selector: 'input-states-example',
  imports: [HlmFieldImports, HlmInputImports],
  styles: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-stack-lg); width: 100%; }`,
  template: `
    <div class="grid">
      <hlm-field><label hlmLabel>Default</label><input hlmInput placeholder="Placeholder" /></hlm-field>
      <hlm-field><label hlmLabel>Read-only</label><input hlmInput readonly value="ACC-20931" /><hlm-hint>Account IDs can't be changed.</hlm-hint></hlm-field>
      <hlm-field><label hlmLabel>Disabled</label><input hlmInput disabled value="Managed by your admin" /></hlm-field>
      <hlm-field invalid><label hlmLabel>Invalid</label><input hlmInput value="asha@" /><hlm-error>Enter an email address in the format name@company.com.</hlm-error></hlm-field>
    </div>
  `,
})
export class InputStatesExample {}
```

### Template-driven (ngModel)

Two-way binding with ngModel and a required + email validator.

```ts
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';

// Template-driven forms work too: hlmInput is just a native input.
@Component({
  selector: 'input-ngmodel-example',
  imports: [FormsModule, HlmFieldImports, HlmInputImports],
  styles: `.col { display: grid; gap: var(--space-stack-sm); width: 360px; }`,
  template: `
    <div class="col">
      <hlm-field>
        <label hlmLabel>Ticket subject</label>
        <input hlmInput [(ngModel)]="subject" required #m="ngModel" />
        <hlm-error>Add a subject so agents can triage the ticket.</hlm-error>
      </hlm-field>
      <span class="text-caption-md">Value: "{{ subject() }}" · valid: {{ m.valid }} · touched: {{ m.touched }}</span>
    </div>
  `,
})
export class InputNgModelExample {
  protected readonly subject = signal('Printer offline');
}
```

## Tokens used

Collected from `src/helm/input/input.css` by the token lint (27 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.disabled.default` · `color.background.surface.default` · `color.background.surface.recessed` · `color.border.danger.emphasis` · `color.border.neutral.default` · `color.border.neutral.default-hover` · `color.border.neutral.disabled` · `color.border.neutral.subtle` · `color.border.primary.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.disabled` · `color.foreground.neutral.subtle` · `focus.ring.spacer-color` · `focus.ring.spacer-width` · `focus.ring.width` · `motion.duration.100` · `motion.easing.standard` · `radius.md` · `size.control.lg` · `size.control.md` · `size.control.sm` · `space.inset.md` · `space.inset.sm` · `text.body.lg` · `text.body.md` · `text.body.sm`

## Notes for AI agents

- <input hlmInput type="email" autocomplete="email" formControlName="email" /> inside hlm-field.
- Choose type, autocomplete and inputmode for the data.
- Use size="sm" next to sm buttons in toolbars; default md in forms.
- readonly for view-only values, disabled only when the value is irrelevant right now.
- Never add colors or borders through classes.
