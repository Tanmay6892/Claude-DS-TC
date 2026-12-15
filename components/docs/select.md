# Select

GENERATED from `metadata/select.json` and `preview/examples/select/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Forms · **Status:** beta · **Version:** 0.1.0

Pick one value from a list in a popup. A select-only combobox (WAI-ARIA APG): the trigger keeps focus and points at the active option with aria-activedescendant. Keyboard, typeahead and forms support built in.

```ts
import { HlmSelectImports } from '@ds/helm/select';   // imports: [HlmSelectImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Trigger | A <button role="combobox"> with the selected label (or placeholder) and a chevron. Same look and sizes as Input. | `color.background.surface.default`, `color.border.neutral.*`, `size.control.*`, `focus.ring.*` |
| Listbox | Overlay panel (CDK connected overlay) at least as wide as the trigger, scrolls past size.listbox.max-height. Flips above when there is no room. | `color.background.surface.raised`, `shadow.elevation.md`, `radius.md`, `size.listbox.max-height`, `z-index.dropdown` |
| Option | role="option". Active option (keyboard or pointer) gets the hover fill; the selected one shows a check. | `color.background.primary.ghost-hover`, `text.body.md`, `icon-size.sm` |

## Architecture

Angular 22 + @angular/cdk/overlay. Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/select/brn-select.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/select/` + `src/helm/select/select.css`. Class names and semantic tokens only.

Selector: `hlm-select, hlm-option`

## API (inputs and outputs)

### hlm-select

Styled select. Value comes from ngModel, formControl or formControlName. Renders `hlm-select > button[role=combobox] + overlay div[role=listbox]`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `placeholder` | `string` | 'Select an option' | Shown when nothing is selected. Write it as an instruction: Choose a country. |
| `size` | `'sm' \| 'md' \| 'lg'` | 'md' | Trigger height from size.control.*. |
| `disabled` | `boolean` | false | Disables the trigger. Also set by FormControl.disable(). |
| `aria-label` | `string` | null | Accessible name when there is no hlm-field label. |
| `id` | `string` | generated | Trigger id. |
| `[formControl] / formControlName / [(ngModel)]` | `Angular forms` | — | Value of the selected option. Touched on blur when the list is closed. |

### hlm-option

One choice. Content is the label (used for typeahead and the trigger text). Renders `div[role=option]`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `T (required)` | — | The value written to the form control. Compared with Object.is. |
| `disabled` | `boolean` | false | aria-disabled; skipped by arrows and typeahead, can't be picked. |

### brnSelect / brnSelectOption

Headless state, keyboard model, typeahead and ControlValueAccessor. Build another look on the same behaviour. Renders `brain directives`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `default` | One look, matching Input. | trigger: Input tokens; panel: color.background.surface.raised + shadow.elevation.md; active option: color.background.primary.ghost-hover; check: color.foreground.primary.default |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `sm` | size.control.sm (32px) | text.body.sm | icon-size.sm | Dense forms: filters, table toolbars. |
| `md` | size.control.md (40px) | text.body.md | icon-size.md | Default. Same height as a md button so they line up in a row. |
| `lg` | size.control.lg (48px) | text.body.lg | icon-size.md | Touch-first or single-field forms such as sign-in. |

## States

| State | Behaviour and tokens |
|---|---|
| default | Trigger like Input, placeholder in the subtle color. |
| hover | Border to color.border.neutral.default-hover. |
| focus-visible | Primary border and focus ring on the trigger. Stays on the trigger while the list is open. |
| open | aria-expanded="true", chevron rotates, listbox visible. |
| disabled | Disabled fill and text, not focusable. Disabled options are dimmed and skipped. |
| invalid | After touch or submit: danger border and ring, aria-invalid, field error shown. |
| required | aria-required on the trigger, asterisk on the field label. |

## Usage guidelines

**When to use**

- One choice from about 5 to 15 known options, where space is tight.
- The options are less important than the rest of the form, so hiding them is fine.

**When not to use**

- 2 to 5 options that people should compare: use Radio group.
- Many options or free text: use a combobox with search (planned).
- Several values: use checkboxes or a multi-select.
- Actions, not values: use Dropdown Menu.

**Do**

- Order options in a way people expect: alphabetical, by frequency, or natural order (sizes, dates).
- Pre-select a sensible default when one exists, so the field isn't empty by accident.
- Write option labels that start differently, so typeahead works.

**Don't**

- Use a select to trigger navigation or actions.
- Put a "Select…" option inside the list; use placeholder.
- Make options long; the trigger truncates them.

## Content guidelines

- Placeholder: Choose a country, not Select…
- Options: sentence case, no ending punctuation, distinct first words.
- Error: Choose a plan.

## Accessibility

combobox (select-only) controlling a listbox, per WAI-ARIA APG. Focus stays on the trigger; aria-activedescendant points at the active option.

| Keys | Action |
|---|---|
| Enter / Space / Arrow Down / Arrow Up | Opens the list on the selected option (Arrow Up: first, Arrow Down: selected or first). |
| Arrow Down / Arrow Up | Moves the active option, skipping disabled ones. |
| Home / End | First or last option. Also opens the list when closed. |
| Page Up / Page Down | Moves 10 options. |
| Type characters | Typeahead: jumps to the next option starting with the typed text, open or closed. |
| Enter / Space | Selects the active option and closes. |
| Alt+Arrow Up | Selects the active option and closes. |
| Tab | Selects the active option, closes, and moves focus on. |
| Escape | Closes without changing the value. |

- Labelled by the field label with aria-labelledby, so the name is the label and the value is read with it.
- Selected option has aria-selected="true"; disabled options aria-disabled="true".
- Clicking outside closes; mousedown on options doesn't steal focus from the trigger.
- Works with ngModel, formControl and formControlName through a ControlValueAccessor; error state is invalid && (touched || form submitted), so nothing turns red while someone types for the first time.

## Examples

### Basic with ngModel

Template-driven select in a field. The chosen value prints below.

```ts
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmSelectImports } from '@ds/helm/select';

// Keyboard: focus the trigger, then ArrowDown, type a letter, Enter. Focus stays on the trigger.
@Component({
  selector: 'select-basic-example',
  imports: [FormsModule, HlmFieldImports, HlmSelectImports],
  styles: `.col { display: grid; gap: var(--space-stack-sm); width: 320px; }`,
  template: `
    <div class="col">
      <hlm-field>
        <label hlmLabel>Country</label>
        <hlm-select [(ngModel)]="country" placeholder="Choose a country">
          @for (c of countries; track c.code) {
            <hlm-option [value]="c.code">{{ c.name }}</hlm-option>
          }
        </hlm-select>
        <hlm-hint>Used for tax and data residency.</hlm-hint>
      </hlm-field>
      <span class="text-caption-md">Value: {{ country() ?? 'none' }}</span>
    </div>
  `,
})
export class SelectBasicExample {
  protected readonly country = signal<string | null>('in');
  protected readonly countries = [
    { code: 'au', name: 'Australia' }, { code: 'br', name: 'Brazil' }, { code: 'ca', name: 'Canada' },
    { code: 'de', name: 'Germany' }, { code: 'in', name: 'India' }, { code: 'jp', name: 'Japan' },
    { code: 'mx', name: 'Mexico' }, { code: 'sg', name: 'Singapore' }, { code: 'gb', name: 'United Kingdom' },
    { code: 'us', name: 'United States' },
  ];
}
```

### Sizes and states

Three sizes, disabled, a disabled option, and an invalid required select.

```ts
import { Component } from '@angular/core';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmSelectImports } from '@ds/helm/select';

@Component({
  selector: 'select-states-example',
  imports: [HlmFieldImports, HlmSelectImports],
  styles: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-stack-lg); width: 100%; }`,
  template: `
    <div class="grid">
      <hlm-field>
        <label hlmLabel>Priority (disabled option)</label>
        <hlm-select placeholder="Choose a priority">
          <hlm-option value="low">Low</hlm-option>
          <hlm-option value="normal">Normal</hlm-option>
          <hlm-option value="high">High</hlm-option>
          <hlm-option value="urgent" disabled>Urgent (admins only)</hlm-option>
        </hlm-select>
      </hlm-field>
      <hlm-field>
        <label hlmLabel>Status (disabled)</label>
        <hlm-select disabled placeholder="Closed">
          <hlm-option value="closed">Closed</hlm-option>
        </hlm-select>
      </hlm-field>
      <hlm-field invalid required>
        <label hlmLabel>Assignee group</label>
        <hlm-select placeholder="Choose a group">
          <hlm-option value="billing">Billing</hlm-option>
          <hlm-option value="tech">Technical support</hlm-option>
        </hlm-select>
        <hlm-error>Choose a group so the ticket reaches someone.</hlm-error>
      </hlm-field>
      <hlm-field>
        <label hlmLabel>Small</label>
        <hlm-select size="sm" placeholder="Compact · 32">
          <hlm-option value="a">Option A</hlm-option>
          <hlm-option value="b">Option B</hlm-option>
        </hlm-select>
      </hlm-field>
    </div>
  `,
})
export class SelectStatesExample {}
```

## Tokens used

Collected from `src/helm/select/select.css` by the token lint (22 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.primary.ghost-active` · `color.background.primary.ghost-hover` · `color.background.surface.raised` · `color.border.neutral.subtle` · `color.foreground.neutral.default` · `color.foreground.neutral.disabled` · `color.foreground.neutral.subtle` · `color.foreground.primary.default` · `icon-size.md` · `motion.duration.150` · `motion.easing.enter` · `motion.easing.standard` · `radius.md` · `radius.sm` · `shadow.elevation.md` · `size.listbox.max-height` · `space.inline.sm` · `space.inset.md` · `space.inset.sm` · `space.inset.xs` · `text.body.md`

## Notes for AI agents

- <hlm-select formControlName="plan" placeholder="Choose a plan"><hlm-option value="team">Team</hlm-option>…</hlm-select> inside hlm-field.
- Use Radio group instead for 2–5 options.
- Never put a placeholder option in the list.
- Values can be any type; use [value]="obj" for objects.
- Outside a field, pass aria-label.
