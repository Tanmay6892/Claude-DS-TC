# Progress

GENERATED from `metadata/progress.json` and `preview/examples/progress/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Feedback · **Status:** beta · **Version:** 0.1.0

Shows how far a task has got (determinate) or that it is under way (indeterminate). A linear bar in three thicknesses and a circular ring in three sizes, both role='progressbar' with an accessible name and value text.

```ts
import { HlmProgressImports } from '@ds/helm/progress';   // imports: [HlmProgressImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Label row | Optional visible label (names the progressbar) and value text. | `text.label.md`, `text.body.sm`, `color.foreground.neutral.subtle` |
| Track | Full-width rounded bar, or the ring's background circle. | `color.background.neutral.muted`, `size.progress.bar.*`, `size.progress.ring.*`, `radius.full` |
| Indicator | Fill that grows with the value, or slides/spins when indeterminate. | `color.background.primary.emphasis`, `color.background.success.emphasis`, `color.background.warning.emphasis`, `color.background.danger.emphasis`, `motion.duration.300`, `motion.duration.1500` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/progress/brn-progress.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/progress/` + `src/helm/progress/progress.css`. Class names and semantic tokens only.

Selector: `hlm-progress, hlm-progress-circle`

## API (inputs and outputs)

### hlm-progress

Linear bar. Renders `div-like with an inner role="progressbar"`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number \| null` | null | Current value. null = indeterminate. |
| `min` | `number` | 0 | Minimum. |
| `max` | `number` | 100 | Maximum. |
| `label` | `string` | '' | Visible label; also the accessible name. |
| `showValue` | `boolean` | false | Show the value text. |
| `valueLabel` | `string` | — | Replaces the percentage on screen and for screen readers: Step 2 of 5. |
| `size` | `'sm' \| 'md' \| 'lg'` | 'md' | Thickness: 4, 8 or 12px (size.progress.bar.*). |
| `variant` | `'primary' \| 'success' \| 'warning' \| 'danger'` | 'primary' | Intent. Only for results or limits. |
| `aria-label` | `string` | — | Accessible name when there is no visible label. |
| `aria-labelledby` | `string` | — | Id of an existing visible label. |

### hlm-progress-circle

Circular ring; the label sits beside it. showValue works at lg only. Renders `span-like with an inner role="progressbar"`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number \| null` | null | Current value. null = indeterminate. |
| `min` | `number` | 0 | Minimum. |
| `max` | `number` | 100 | Maximum. |
| `label` | `string` | '' | Visible label; also the accessible name. |
| `showValue` | `boolean` | false | Show the value text. |
| `valueLabel` | `string` | — | Replaces the percentage on screen and for screen readers: Step 2 of 5. |
| `size` | `'sm' \| 'md' \| 'lg'` | 'md' | 24, 40 or 64px (size.progress.ring.*). |
| `variant` | `'primary' \| 'success' \| 'warning' \| 'danger'` | 'primary' | Intent. |
| `aria-label` | `string` | — | Accessible name when there is no visible label. |
| `aria-labelledby` | `string` | — | Id of an existing visible label. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `primary` | Default for any task in progress. | fill: color.background.primary.emphasis |
| `success` | A finished task, briefly, before it goes away. | fill: color.background.success.emphasis |
| `warning` | A limit getting close: 85% of storage. | fill: color.background.warning.emphasis |
| `danger` | A limit reached or a failed task. | fill: color.background.danger.emphasis |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `bar sm` | size.progress.bar.sm (4px) | — | — | Inline: cards, table cells, uploads. |
| `bar md` | size.progress.bar.md (8px) | text.label.md | — | Default, with a label above. |
| `bar lg` | size.progress.bar.lg (12px) | text.label.md | — | Prominent progress on its own page. |
| `ring sm` | size.progress.ring.sm (24px) | — | — | Inside buttons, fields and rows. |
| `ring md` | size.progress.ring.md (40px) | — | — | Loading a card or panel. |
| `ring lg` | size.progress.ring.lg (64px) | text.label.sm inside | — | Determinate with the percentage in the middle. |

## States

| State | Behaviour and tokens |
|---|---|
| loading | data-state="loading": fill width (or arc) follows the value, animated over motion.duration.300. |
| complete | data-state="complete" when value = max. |
| indeterminate | No value: the bar slides and the ring spins (motion.duration.1500). Under reduced motion the bar holds a 40%-opacity full fill and the ring stops. |

## Usage guidelines

**When to use**

- Tasks longer than about a second: uploads, imports, exports, setup steps.
- Showing how much of a limit is used: storage, seats.
- Indeterminate when the work has started but its length is unknown.

**When not to use**

- Page or section loading with a known layout: use Skeleton.
- A button's own action: use the button's loading state.
- Ratings or scores: those are meters, not progress.

**Do**

- Always name it: a visible label or aria-label that says what is progressing.
- Switch from indeterminate to determinate as soon as the total is known.
- Say what happens next when it completes (a toast, a link).

**Don't**

- Use intents for decoration.
- Show several indeterminate spinners on one screen.
- Let a determinate bar go backwards.

## Content guidelines

- Label the task, not the widget: Uploading report.pdf, not Progress.
- Use valueLabel for counts that mean more than a percentage: 3 of 12 files.
- No ellipsis or 'please wait' in labels.

## Accessibility

role='progressbar' with aria-valuemin, aria-valuemax, aria-valuenow and aria-valuetext ('42%' or valueLabel). Indeterminate has no aria-valuenow. Named by the visible label (aria-labelledby) or aria-label.

| Keys | Action |
|---|---|
| — | Not focusable. |

- A dev-mode warning logs when a progressbar has no accessible name.
- Value text on screen is aria-hidden; the progressbar's aria-valuetext carries it.
- Indicator colors pass 3:1 against the track in light and dark (WCAG 1.4.11).
- For important completion, also announce it (for example a toast); screen readers don't announce every value change.

## Examples

### Linear

Labelled bars with value text, a step count and the intents.

```ts
import { Component } from '@angular/core';
import { HlmProgressImports } from '@ds/helm/progress';

// Determinate bars: a visible label names the progressbar; showValue prints the value at the end of the
// label row. valueLabel replaces the percentage, on screen and for screen readers. Intents report a
// result or a limit (85% of storage), never decoration.
@Component({
  selector: 'progress-linear-example',
  imports: [HlmProgressImports],
  styles: `.col { display: grid; gap: var(--space-stack-lg); width: 360px; }`,
  template: `
    <div class="col">
      <hlm-progress label="Uploading report.pdf" [value]="42" showValue />
      <hlm-progress label="Importing tickets" [value]="2" [max]="5" valueLabel="Step 2 of 5" showValue size="lg" />
      <hlm-progress label="Storage used" [value]="85" showValue variant="warning" size="sm" />
      <hlm-progress label="Export complete" [value]="100" showValue variant="success" size="sm" />
    </div>
  `,
})
export class ProgressLinearExample {}
```

### Indeterminate

Unknown duration, as a bar and as rings; still under reduced motion.

```ts
import { Component } from '@angular/core';
import { HlmProgressImports } from '@ds/helm/progress';

// No value means indeterminate: the work has started but its length is unknown. The bar slides and the
// ring spins; under prefers-reduced-motion both hold still. Without a visible label, use aria-label.
@Component({
  selector: 'progress-indeterminate-example',
  imports: [HlmProgressImports],
  styles: `.col { display: grid; gap: var(--space-stack-lg); width: 360px; } .row { display: flex; gap: var(--space-inline-lg); align-items: center; }`,
  template: `
    <div class="col">
      <hlm-progress label="Connecting to your mail server" />
      <hlm-progress aria-label="Loading tickets" size="sm" />
      <div class="row">
        <hlm-progress-circle size="sm" aria-label="Saving" />
        <hlm-progress-circle aria-label="Loading conversation" />
        <hlm-progress-circle size="md" label="Syncing contacts" />
      </div>
    </div>
  `,
})
export class ProgressIndeterminateExample {}
```

### Circular

Three ring sizes, with the percentage inside at lg.

```ts
import { Component } from '@angular/core';
import { HlmProgressImports } from '@ds/helm/progress';

// Circular progress in three sizes from size.progress.ring.*. Only lg has room for the percentage inside.
@Component({
  selector: 'progress-circle-example',
  imports: [HlmProgressImports],
  styles: `.row { display: flex; gap: var(--space-inline-xl); align-items: center; flex-wrap: wrap; }`,
  template: `
    <div class="row">
      <hlm-progress-circle size="sm" [value]="30" aria-label="Uploading attachment" />
      <hlm-progress-circle size="md" [value]="60" label="Sending 6 of 10" valueLabel="6 of 10 sent" />
      <hlm-progress-circle size="lg" [value]="75" showValue aria-label="Profile complete" />
      <hlm-progress-circle size="lg" [value]="100" showValue variant="success" aria-label="Setup complete" />
    </div>
  `,
})
export class ProgressCircleExample {}
```

## Tokens used

Collected from `src/helm/progress/progress.css` by the token lint (26 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.danger.emphasis` · `color.background.neutral.muted` · `color.background.primary.emphasis` · `color.background.success.emphasis` · `color.background.warning.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `motion.duration.1500` · `motion.duration.300` · `motion.easing.standard` · `opacity.500` · `radius.full` · `size.progress.bar.lg` · `size.progress.bar.md` · `size.progress.bar.sm` · `size.progress.ring.lg` · `size.progress.ring.md` · `size.progress.ring.sm` · `space.inline.md` · `space.inline.sm` · `space.stack.xs` · `text.body.md` · `text.body.sm` · `text.label.md` · `text.label.sm`

## Notes for AI agents

- <hlm-progress label="Uploading report.pdf" [value]="pct" showValue />.
- Leave value null for indeterminate.
- Every progress needs label, aria-label or aria-labelledby.
- variant is for results and limits only; primary otherwise.
- Use hlm-skeleton for loading layouts and hlmBtn [loading] for button actions.
