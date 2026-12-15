# Switch

GENERATED from `metadata/switch.json` and `preview/examples/switch/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Forms · **Status:** beta · **Version:** 0.1.0

Turns a setting on or off immediately. A native checkbox with role="switch", drawn as a track and thumb from the size.switch tokens.

```ts
import { HlmSwitchImports } from '@ds/helm/switch';   // imports: [HlmSwitchImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Track | size.switch.track-width × track-height pill. Neutral off, primary on. | `size.switch.*`, `color.background.neutral.emphasis`, `color.background.primary.emphasis`, `radius.full`, `focus.ring.*` |
| Thumb | Circle that slides to the trailing side when on (leading in RTL). | `color.background.surface.default`, `motion.duration.*` |
| Label | From hlm-field horizontal. | `text.body.md` |

## Architecture

Angular 22 (standalone, signals) + @angular/forms. Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/field/brn-field.ts (BrnFieldControl)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/checkbox/hlm-checkbox.ts (HlmSwitch)` + `src/helm/checkbox/checkbox.css`. Class names and semantic tokens only.

Selector: `input[type=checkbox][hlmSwitch]`

## API (inputs and outputs)

### input[type=checkbox][hlmSwitch]

Styled native checkbox announced as a switch. Value is boolean. Renders `input type=checkbox role=switch (helm directive, hosts BrnFieldControl)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `id` | `string` | generated | Native id. Inside hlm-field the label's for= points at it automatically. |
| `required` | `boolean attribute` | false | Sets aria-required. Also read from Validators.required on the bound control. |
| `[formControl] / formControlName / [(ngModel)]` | `Angular forms` | — | Native value accessor. Touched, invalid and disabled state flow into aria-invalid and the field error. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `default` | One look. | track (off): color.background.neutral.emphasis; track (on): color.background.primary.emphasis; thumb: color.background.surface.default |

## States

| State | Behaviour and tokens |
|---|---|
| off | Neutral track, thumb at the start. |
| on | Primary track, thumb at the end. Moves with a short transition (durations drop to 0 under prefers-reduced-motion via the motion tokens). |
| hover | Track to the -hover fill. |
| focus-visible | Focus ring around the track. |
| disabled | Disabled track and thumb; label dims. |
| invalid | Danger ring after submit when a requiredTrue validator fails (rare for switches). |

## Usage guidelines

**When to use**

- A setting that takes effect right away: notifications, dark mode, auto-save.

**When not to use**

- A choice that is applied only on Save or Submit: use Checkbox.
- More than two states: use Radio group or Select.

**Do**

- Label the setting, not the action: Email notifications, not Turn on emails.
- Apply the change immediately and show feedback if it can fail.

**Don't**

- Put switches in a form with a Submit button unless they save instantly.
- Change the label text when toggled (On/Off); the state is already visible and announced.

## Content guidelines

- Label: the name of the setting, sentence case.
- Hint: what turning it on does: Get an email when someone mentions you.

## Accessibility

switch (native checkbox with role="switch"), announced as on or off.

| Keys | Action |
|---|---|
| Space | Toggles. |
| Tab / Shift+Tab | Moves focus in and out. |

- Labelled by hlm-field (label for).
- Track is 40×20px; with the label the target is well above 24×24px.
- Works with ngModel, formControl and formControlName through a ControlValueAccessor; error state is invalid && (touched || form submitted), so nothing turns red while someone types for the first time.

## Examples

### Settings

Instant settings with hints, a disabled switch and a bound value.

```ts
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmSwitchImports } from '@ds/helm/switch';

// A switch applies immediately, like a light switch. No Save button.
@Component({
  selector: 'switch-basic-example',
  imports: [FormsModule, HlmFieldImports, HlmSwitchImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); }`,
  template: `
    <div class="col">
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmSwitch [(ngModel)]="away" />
        <label hlmLabel>Away mode</label>
        <hlm-hint>{{ away() ? 'New tickets go to your team.' : 'You receive new tickets.' }}</hlm-hint>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmSwitch checked />
        <label hlmLabel>Desktop notifications</label>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmSwitch disabled />
        <label hlmLabel>Two-factor authentication (managed by your admin)</label>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmSwitch disabled checked />
        <label hlmLabel>Audit log (always on)</label>
      </hlm-field>
    </div>
  `,
})
export class SwitchBasicExample {
  protected readonly away = signal(false);
}
```

## Tokens used

Collected from `src/helm/checkbox/checkbox.css` by the token lint (29 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.disabled.default` · `color.background.neutral.emphasis` · `color.background.neutral.emphasis-active` · `color.background.neutral.emphasis-hover` · `color.background.primary.emphasis` · `color.background.primary.emphasis-active` · `color.background.primary.emphasis-hover` · `color.background.surface.default` · `color.border.danger.emphasis` · `color.border.neutral.disabled` · `color.border.neutral.emphasis` · `color.border.primary.emphasis` · `color.foreground.neutral.disabled` · `color.foreground.neutral.on-emphasis` · `focus.ring.spacer-color` · `focus.ring.spacer-width` · `focus.ring.width` · `icon-size.md` · `icon-size.sm` · `motion.duration.100` · `motion.duration.150` · `motion.easing.standard` · `radius.full` · `radius.sm` · `shadow.elevation.sm` · `size.switch.track-height` · `size.switch.track-width` · `space.inset.xs`

## Notes for AI agents

- <hlm-field orientation="horizontal"><input type="checkbox" hlmSwitch [(ngModel)]="on" /><label hlmLabel>Email notifications</label></hlm-field>.
- Only for settings that apply immediately; use hlmCheckbox in submit forms.
- Don't change the label with the state.
