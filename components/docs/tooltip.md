# Tooltip

GENERATED from `metadata/tooltip.json` and `preview/examples/tooltip/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Data display · **Status:** beta · **Version:** 0.1.0

A short text label that appears on hover or keyboard focus to name or briefly describe an element. Follows the WAI-ARIA tooltip pattern and WCAG 1.4.13: hoverable, dismissable with Escape, and persistent until hover or focus leaves.

```ts
import { HlmTooltipImports } from '@ds/helm/tooltip';   // imports: [HlmTooltipImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Trigger | Any focusable element: usually an icon-only button. Gets aria-describedby. |  |
| Tooltip | Inverted chip in a CDK overlay, up to 240px wide, 8px from the trigger. | `color.background.neutral.inverse`, `color.foreground.neutral.on-emphasis`, `text.body.sm`, `size.tooltip.max-width`, `radius.md`, `shadow.elevation.sm` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/tooltip/brn-tooltip.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/tooltip/` + `src/helm/tooltip/tooltip.css`. Class names and semantic tokens only.

Selector: `[hlmTooltipTrigger]`

## API (inputs and outputs)

### [hlmTooltipTrigger]

Directive on the trigger. Renders the tooltip in a CDK overlay with collision handling. Renders `any focusable element (button, link, or an element with tabindex="0")`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `hlmTooltipTrigger` | `string \| TemplateRef` | — | The tooltip. Prefer a short string; a template allows light formatting but must not contain links or buttons. |
| `tooltipSide` | `'top' \| 'right' \| 'bottom' \| 'left'` | 'top' | Preferred side. Flips to the opposite side when there isn't room. |
| `tooltipAlign` | `'start' \| 'center' \| 'end'` | 'center' | Alignment against the trigger. |
| `showDelay` | `number` | 500 | Hover delay in ms. Keyboard focus shows at once, and so does moving from one trigger to the next within 300ms. |
| `hideDelay` | `number` | 100 | Delay before hiding once hover or focus leaves, so the pointer can reach the tooltip. |
| `tooltipDisabled` | `boolean` | false | Turns the tooltip and its description off. |
| `(tooltipOpenChange)` | `boolean` | — | Emits true when the tooltip shows and false when it hides. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `default` | The only look: an inverted chip, dark in light mode and light in dark mode, so it stands apart from surfaces and menus. | background: color.background.neutral.inverse; text: color.foreground.neutral.on-emphasis |

## States

| State | Behaviour and tokens |
|---|---|
| hidden | Nothing rendered. The trigger is still described (aria-describedby to a hidden copy of the text). |
| visible | Fades in from its side (motion.duration.150, 0 with reduced motion). data-side tells which side it used. |
| hover over tooltip | Stays open while the pointer is on it, so it can be read or magnified (WCAG 1.4.13). |

## Usage guidelines

**When to use**

- Naming an icon-only button: Copy link, Delete ticket.
- Adding one short fact to text that is already labelled: the exact time behind '2 h ago'.
- Showing the full text of a truncated label.

**When not to use**

- Anything people need to complete a task: put it on the page, in a hint or in an alert.
- Interactive content (links, buttons, forms): use a Popover.
- Touch-first screens: tooltips need hover or a keyboard. Make the label visible instead.
- Repeating the visible label of a button.

**Do**

- Keep it to a few words, one line where possible.
- Use the same words as the trigger's aria-label for icon-only buttons.
- Give non-button triggers tabindex="0" so keyboard users can reach them.

**Don't**

- Put tooltips on disabled buttons: they don't receive hover or focus. Explain why it is disabled in text, or use aria-disabled.
- Hide essential information in a tooltip.
- Put several tooltips on one element, or a tooltip on an element that also opens a popover.

## Content guidelines

- Sentence case, no ending period for fragments: Copy ticket link.
- One line, about 40 characters at most; it wraps at 240px.
- Describe the action or the value, not the control: Download as PDF, not PDF button.

## Accessibility

role='tooltip' on the floating element. The trigger gets aria-describedby, so the text is read as its description, after its name.

| Keys | Action |
|---|---|
| Tab | Focusing the trigger shows the tooltip at once. |
| Escape | Hides the tooltip; focus stays on the trigger. Doesn't close a dialog or popover around it. |
| Shift+Tab / Tab | Moving focus away hides it. |

- Text content is described through CDK's AriaDescriber: a visually hidden copy always exists, so screen readers read it on focus even before the tooltip appears. The visible copy is aria-hidden to avoid double reading.
- Template content is linked with aria-describedby to the visible tooltip while it is open.
- Hoverable, dismissable and persistent, as WCAG 1.4.13 requires.
- When the tooltip text equals the trigger's aria-label, it isn't added again as a description.
- Inverted colors pass AA: 13.05:1 light, 12.69:1 dark.

## Examples

### Icon buttons

A toolbar of icon-only buttons, each named by aria-label and labelled visually by a tooltip.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';
import { HlmTooltipImports } from '@ds/helm/tooltip';

// Icon-only buttons in a toolbar. Each has an aria-label (its name) and a tooltip with the same words,
// so sighted mouse users learn what it does. Hover waits 500ms; Tab shows it at once; Escape hides it.
@Component({
  selector: 'tooltip-basic-example',
  imports: [HlmButtonImports, HlmIcon, HlmTooltipImports],
  styles: `.bar { display: flex; gap: var(--space-inline-xs); padding: var(--space-inset-xs); border: var(--border-width-sm) solid var(--color-border-neutral-subtle); border-radius: var(--radius-md); }`,
  template: `
    <div class="bar" role="toolbar" aria-label="Ticket actions">
      <button hlmBtn variant="ghost" size="sm" iconOnly aria-label="Copy ticket link" hlmTooltipTrigger="Copy ticket link"><hlm-icon name="copy" /></button>
      <button hlmBtn variant="ghost" size="sm" iconOnly aria-label="Download as PDF" hlmTooltipTrigger="Download as PDF"><hlm-icon name="download-simple" /></button>
      <button hlmBtn variant="ghost" size="sm" iconOnly aria-label="Notification settings" hlmTooltipTrigger="Notification settings"><hlm-icon name="bell" /></button>
      <button hlmBtn variant="ghost" size="sm" iconOnly aria-label="Delete ticket" hlmTooltipTrigger="Delete ticket"><hlm-icon name="trash" /></button>
    </div>
  `,
})
export class TooltipBasicExample {}
```

### Placement

Top, right, bottom and left; the tooltip flips when there isn't room.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmTooltipImports } from '@ds/helm/tooltip';

// tooltipSide picks the preferred side; the tooltip flips to the opposite side when there isn't room.
// Top is the default because it doesn't cover what comes next in the reading order.
@Component({
  selector: 'tooltip-placement-example',
  imports: [HlmButtonImports, HlmTooltipImports],
  styles: `.row { display: flex; gap: var(--space-inline-md); flex-wrap: wrap; }`,
  template: `
    <div class="row">
      <button hlmBtn variant="secondary" hlmTooltipTrigger="Opens on top" tooltipSide="top">Top</button>
      <button hlmBtn variant="secondary" hlmTooltipTrigger="Opens on the right" tooltipSide="right">Right</button>
      <button hlmBtn variant="secondary" hlmTooltipTrigger="Opens below" tooltipSide="bottom">Bottom</button>
      <button hlmBtn variant="secondary" hlmTooltipTrigger="Opens on the left" tooltipSide="left">Left</button>
    </div>
  `,
})
export class TooltipPlacementExample {}
```

### Descriptions and templates

Extra detail on text that is already named, and a non-interactive template.

```ts
import { Component } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmTooltipImports } from '@ds/helm/tooltip';

// A tooltip can add detail to text that is already named: the exact time behind "2 h ago", or the full
// text of a truncated label. Non-button triggers need tabindex="0" so keyboard users can reach them.
// A template gives richer layout; it must stay non-interactive (no links or buttons inside).
@Component({
  selector: 'tooltip-description-example',
  imports: [HlmBadgeImports, HlmTooltipImports],
  styles: `
    .col { display: grid; gap: var(--space-stack-md); }
    .meta { color: var(--color-foreground-neutral-subtle); }
    .trigger { border-radius: var(--radius-sm); text-decoration: underline dotted; text-underline-offset: 3px; cursor: help; outline: none; }
    .trigger:focus-visible { box-shadow: 0 0 0 var(--focus-ring-width) var(--color-border-primary-emphasis); }
    .tip { display: grid; gap: var(--space-stack-xs); }`,
  template: `
    <div class="col">
      <p class="meta" style="margin: 0">Updated <span class="trigger" tabindex="0" hlmTooltipTrigger="Monday, 14 December 2026, 10:42">2 h ago</span> by Ravi</p>
      <p style="margin: 0">
        SLA: <span hlmBadge variant="warning" class="trigger" tabindex="0" [hlmTooltipTrigger]="sla" tooltipSide="bottom">Due soon</span>
      </p>
      <ng-template #sla>
        <span class="tip"><strong>First reply due in 45 min</strong><span>Policy: Enterprise, urgent priority</span></span>
      </ng-template>
    </div>
  `,
})
export class TooltipDescriptionExample {}
```

## Tokens used

Collected from `src/helm/tooltip/tooltip.css` by the token lint (13 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.neutral.inverse` · `color.foreground.neutral.on-emphasis` · `motion.duration.150` · `motion.easing.enter` · `opacity.100` · `radius.md` · `shadow.elevation.sm` · `size.tooltip.max-width` · `space.inset.sm` · `space.inset.xs` · `text.body.sm` · `z-index.tooltip`

## Notes for AI agents

- <button hlmBtn variant="ghost" iconOnly aria-label="Copy link" hlmTooltipTrigger="Copy link">: icon-only buttons always get both.
- Use tooltipSide/tooltipAlign (not side/align) so it never clashes with hlmDropdownMenuTrigger on the same button.
- Non-focusable triggers (span, badge) need tabindex="0".
- Never put links or buttons in a tooltip; use hlm-popover.
- Never rely on a tooltip on touch devices or for required information.
