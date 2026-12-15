# Textarea

GENERATED from `metadata/textarea.json` and `preview/examples/textarea/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Forms · **Status:** beta · **Version:** 0.1.0

Multi-line text entry on a native <textarea>. Shares the input look, states and field wiring; vertical resize can be turned off.

```ts
import { HlmTextareaImports } from '@ds/helm/textarea';   // imports: [HlmTextareaImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Container | Native textarea with the input border, fill and focus ring. Minimum height is two control heights. | `color.background.surface.default`, `color.border.neutral.*`, `radius.md`, `size.control.md`, `focus.ring.*` |
| Value | Body text, wraps. | `text.body.md` |
| Resize handle | Vertical only. Hidden when resizable is false. |  |

## Architecture

Angular 22 (standalone, signals) + @angular/forms. Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/field/brn-field.ts (BrnFieldControl)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/input/hlm-input.ts (HlmTextarea)` + `src/helm/input/input.css`. Class names and semantic tokens only.

Selector: `textarea[hlmTextarea]`

## API (inputs and outputs)

### textarea[hlmTextarea]

Styled native textarea. rows, maxlength, readonly and disabled work natively. Renders `textarea (helm directive, hosts BrnFieldControl)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `resizable` | `boolean` | true | Allow vertical resize by the user. |
| `id` | `string` | generated | Native id. Inside hlm-field the label's for= points at it automatically. |
| `required` | `boolean attribute` | false | Sets aria-required. Also read from Validators.required on the bound control. |
| `[formControl] / formControlName / [(ngModel)]` | `Angular forms` | — | Native value accessor. Touched, invalid and disabled state flow into aria-invalid and the field error. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `default` | Same look as Input. | background: color.background.surface.default; border: color.border.neutral.default |

## States

| State | Behaviour and tokens |
|---|---|
| default | color.background.surface.default fill, color.border.neutral.default edge. |
| hover | Border steps to color.border.neutral.default-hover. |
| focus-visible | color.border.primary.emphasis border plus the Garden focus ring (focus.ring.*). |
| disabled | color.background.disabled.default, color.foreground.neutral.disabled, no hover, cursor not-allowed. Native disabled, so it leaves the tab order and is not submitted. |
| readonly | Recessed fill, no hover, focusable and selectable. |
| invalid | aria-invalid="true" once the control is touched or the form submitted: color.border.danger.emphasis, danger focus ring, and hlm-error appears and joins aria-describedby. |
| required | aria-required="true"; the field label adds a visual asterisk (hidden from assistive tech, which already hears required). |

## Usage guidelines

**When to use**

- Answers that can run over one line: descriptions, comments, notes, feedback.

**When not to use**

- A single value (name, email): use Input.
- Rich text with formatting: use an editor component.

**Do**

- Set rows to the expected length so people know how much to write.
- If there is a limit, say it in the hint and show remaining characters.

**Don't**

- Turn off resize when people might write a lot.
- Use a tiny textarea for long answers.

## Content guidelines

- Label says what to write: Notes for the reviewer.
- Hint gives a prompt or limit: Optional. Up to 500 characters.
- Error says the fix: Shorten this to 500 characters or fewer.

## Accessibility

textbox with aria-multiline (native textarea).

| Keys | Action |
|---|---|
| Tab / Shift+Tab | Moves focus in and out. Tab never inserts a tab character. |
| Enter | New line. It does not submit the form. |

- Labelled and described by hlm-field like Input.
- Works with ngModel, formControl and formControlName through a ControlValueAccessor; error state is invalid && (touched || form submitted), so nothing turns red while someone types for the first time.

## Examples

### Basic

A textarea in a field with a hint and a character count.

```ts
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmTextareaImports } from '@ds/helm/textarea';

@Component({
  selector: 'textarea-basic-example',
  imports: [FormsModule, HlmFieldImports, HlmTextareaImports],
  styles: `.col { display: grid; gap: var(--space-stack-lg); width: 100%; max-width: 480px; }`,
  template: `
    <div class="col">
      <hlm-field>
        <label hlmLabel>Describe the issue</label>
        <textarea hlmTextarea rows="4" maxlength="500" [(ngModel)]="text"></textarea>
        <hlm-hint>Include what you expected and what happened. {{ text().length }} of 500 characters.</hlm-hint>
      </hlm-field>
      <hlm-field>
        <label hlmLabel>Internal note (fixed height)</label>
        <textarea hlmTextarea rows="2" [resizable]="false" placeholder="Only agents can see this"></textarea>
      </hlm-field>
    </div>
  `,
})
export class TextareaBasicExample {
  protected readonly text = signal('');
}
```

### States

Readonly, disabled, invalid and not resizable.

```ts
import { Component } from '@angular/core';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmTextareaImports } from '@ds/helm/textarea';

@Component({
  selector: 'textarea-states-example',
  imports: [HlmFieldImports, HlmTextareaImports],
  styles: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-stack-lg); width: 100%; }`,
  template: `
    <div class="grid">
      <hlm-field><label hlmLabel>Read-only</label><textarea hlmTextarea readonly rows="3">Customer called twice about the same order.</textarea></hlm-field>
      <hlm-field><label hlmLabel>Disabled</label><textarea hlmTextarea disabled rows="3">Locked while the ticket is closed.</textarea></hlm-field>
      <hlm-field invalid required><label hlmLabel>Reason for refund</label><textarea hlmTextarea rows="3"></textarea><hlm-error>Add a reason so finance can approve the refund.</hlm-error></hlm-field>
    </div>
  `,
})
export class TextareaStatesExample {}
```

## Tokens used

Collected from `src/helm/input/input.css` by the token lint (27 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.disabled.default` · `color.background.surface.default` · `color.background.surface.recessed` · `color.border.danger.emphasis` · `color.border.neutral.default` · `color.border.neutral.default-hover` · `color.border.neutral.disabled` · `color.border.neutral.subtle` · `color.border.primary.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.disabled` · `color.foreground.neutral.subtle` · `focus.ring.spacer-color` · `focus.ring.spacer-width` · `focus.ring.width` · `motion.duration.100` · `motion.easing.standard` · `radius.md` · `size.control.lg` · `size.control.md` · `size.control.sm` · `space.inset.md` · `space.inset.sm` · `text.body.lg` · `text.body.md` · `text.body.sm`

## Notes for AI agents

- <textarea hlmTextarea rows="4" formControlName="notes"></textarea> inside hlm-field.
- Set rows to the expected length; add [resizable]="false" only for fixed layouts.
- Show a character count in hlm-hint when there is a maxlength.
