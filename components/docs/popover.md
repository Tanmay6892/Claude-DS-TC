# Popover

GENERATED from `metadata/popover.json` and `preview/examples/popover/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Actions · **Status:** beta · **Version:** 0.1.0

A non-modal dialog anchored to a trigger, for short interactive content: details, quick filters, a small form. Focus moves in on open and back on close; Escape and outside clicks dismiss it. Optional modal mode traps focus.

```ts
import { HlmPopoverImports } from '@ds/helm/popover';   // imports: [HlmPopoverImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Trigger | A button with brnPopoverTrigger: aria-haspopup="dialog" and aria-expanded. |  |
| Panel | Raised surface in a CDK overlay, 8px from the trigger, up to 320px wide. | `color.background.surface.raised`, `color.border.neutral.subtle`, `shadow.elevation.md`, `radius.md`, `space.inset.md`, `size.popover.width` |
| Header | Optional title (names the dialog) and description. | `text.heading.md`, `text.body.sm`, `color.foreground.neutral.subtle` |
| Footer | Optional actions, end-aligned. | `space.inline.sm` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/popover/brn-popover.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/popover/` + `src/helm/popover/popover.css`. Class names and semantic tokens only.

Selector: `hlm-popover`

## API (inputs and outputs)

### hlm-popover

Root. Holds the open state, the trigger and the content template. Renders `hlm-popover (display: contents, hosts BrnPopover)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `open / (openChange)` | `boolean` | false | Open state. Two-way: [(open)]. |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | 'bottom' | Preferred side. Flips when there isn't room. |
| `align` | `'start' \| 'center' \| 'end'` | 'start' | Alignment against the trigger. |
| `modal` | `boolean` | false | Trap focus inside and block the page behind a transparent backdrop. |
| `autoFocus` | `'first-tabbable' \| 'dialog' \| string` | 'first-tabbable' | Where focus goes on open: the first tabbable element, the panel, or a CSS selector. |
| `restoreFocus` | `boolean` | true | Return focus to the trigger on Escape and close buttons. |
| `closeOnOutsideClick` | `boolean` | true | Close when the pointer goes down outside (non-modal). |
| `(opened)` | `void` | — | After it opens and focus has moved in. |
| `(closed)` | `void` | — | After it closes. |

### button[brnPopoverTrigger]

Toggles the popover. Renders `button`.

_No props beyond standard HTML attributes._

### hlm-popover-content

The panel: role="dialog", labelled by the title. Renders `div-like panel (put *brnPopoverContent on it)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `width` | `'auto' \| 'fixed'` | 'auto' | auto: fits the content up to 320px. fixed: always 320px (forms). |
| `showClose` | `boolean` | false | Icon close button in the corner. |
| `closeLabel` | `string` | 'Close' | Accessible name of that button. |

### hlm-popover-header, hlm-popover-footer

Layout for the title and description, and for actions. Renders `blocks`.

_No props beyond standard HTML attributes._

### [hlmPopoverTitle], [hlmPopoverDescription]

Name and describe the dialog (aria-labelledby, aria-describedby). Renders `h2–h4, p`.

_No props beyond standard HTML attributes._

### button[brnPopoverClose]

Closes the popover and returns focus to the trigger. Renders `button`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `non-modal` | Default. Details and quick settings; the page stays usable and a click outside closes it. | panel: color.background.surface.raised + shadow.elevation.md |
| `modal` | Small edits where a stray click outside would lose input. Focus is trapped; the backdrop is transparent. | backdrop: transparent (no dimming: it is still a lightweight surface) |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `auto` | content, max size.popover.width (320px) | text.body.md | — | Details, definitions, short lists. |
| `fixed` | size.popover.width (320px wide) | text.body.md | — | Forms and filters, so the panel doesn't resize as you type. |

## States

| State | Behaviour and tokens |
|---|---|
| closed | Nothing rendered. Trigger has aria-expanded="false". |
| open | Panel enters from its side (motion.duration.150, 0 with reduced motion). Trigger has aria-expanded="true" and aria-controls. |
| modal | aria-modal="true", focus trapped, clicks outside land on a transparent backdrop that closes it. |

## Usage guidelines

**When to use**

- Showing details on demand next to what they explain.
- Quick filters or settings that apply in place.
- A small form of one to three fields.

**When not to use**

- A list of actions: use a Dropdown Menu.
- A label for a control: use a Tooltip.
- Long or multi-step forms, or anything that must be confirmed: use a Dialog.
- Content people need to compare with the page for a long time: put it on the page.

**Do**

- Give it a title with hlmPopoverTitle so it has an accessible name.
- Keep one popover open at a time.
- Put the primary action last in the footer.

**Don't**

- Open a popover on hover; it is triggered by a click or key press.
- Nest popovers.
- Put a popover trigger and a tooltip on the same element.

## Content guidelines

- Title in sentence case, three to five words.
- Keep body text to a few lines; link out for more.
- Action labels say what happens: Apply filters, Save name.

## Accessibility

role='dialog' on the panel (aria-modal='true' when modal), labelled by the title and described by the description. The trigger has aria-haspopup='dialog', aria-expanded and aria-controls.

| Keys | Action |
|---|---|
| Enter / Space | On the trigger: open or close. |
| Escape | Close and return focus to the trigger. |
| Tab / Shift+Tab | Move through the content. Non-modal: past the last element it closes and continues after the trigger; before the first it returns to the trigger. Modal: wraps inside. |

- Focus moves to the first tabbable element on open (or the panel itself with autoFocus="dialog").
- A click outside closes the non-modal popover without moving focus, so it lands where people clicked.
- Escape inside a tooltip or select within the popover closes that first.
- The panel is rendered at the end of the document by the CDK overlay; Tab handling keeps the reading order logical.

## Examples

### Details

Extra information anchored to a button, with a close button and a link.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';
import { HlmPopoverImports } from '@ds/helm/popover';

// Extra detail on demand, anchored to its trigger. Focus moves into the popover; Escape closes it and
// returns focus to the trigger; a click outside closes it. Tab past the end continues on the page.
@Component({
  selector: 'popover-basic-example',
  imports: [HlmButtonImports, HlmIcon, HlmPopoverImports],
  styles: `dl { display: grid; grid-template-columns: auto 1fr; gap: var(--space-stack-xs) var(--space-inline-md); margin: 0; } dt { color: var(--color-foreground-neutral-subtle); } dd { margin: 0; }`,
  template: `
    <hlm-popover>
      <button hlmBtn variant="secondary" brnPopoverTrigger><hlm-icon name="info" /> SLA details</button>
      <hlm-popover-content *brnPopoverContent showClose>
        <hlm-popover-header>
          <h3 hlmPopoverTitle>Enterprise SLA</h3>
          <p hlmPopoverDescription>Applies to every ticket from Acme Retail.</p>
        </hlm-popover-header>
        <dl>
          <dt>First reply</dt><dd>1 hour</dd>
          <dt>Next reply</dt><dd>4 hours</dd>
          <dt>Resolution</dt><dd>2 business days</dd>
        </dl>
        <a href="#sla-policies">View all SLA policies</a>
      </hlm-popover-content>
    </hlm-popover>
  `,
})
export class PopoverBasicExample {}
```

### Quick filters

Checkboxes in a fixed-width popover, applied with a close button.

```ts
import { Component, signal } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCheckboxImports } from '@ds/helm/checkbox';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmPopoverImports } from '@ds/helm/popover';

// A short form in a popover: quick filters that apply in place. width="fixed" keeps the panel steady
// as the content changes. Apply closes it and focus returns to the trigger.
@Component({
  selector: 'popover-form-example',
  imports: [HlmBadgeImports, HlmButtonImports, HlmCheckboxImports, HlmFieldImports, HlmPopoverImports],
  styles: `fieldset { display: grid; gap: var(--space-stack-sm); margin: 0; padding: 0; border: 0; } legend { padding: 0; margin-bottom: var(--space-stack-sm); font: var(--text-label-md); }`,
  template: `
    <hlm-popover align="start">
      <button hlmBtn variant="secondary" brnPopoverTrigger>
        Filters @if (count()) { <span hlmBadge size="sm" variant="info" appearance="solid">{{ count() }}<span class="ds-visually-hidden"> active</span></span> }
      </button>
      <hlm-popover-content *brnPopoverContent width="fixed">
        <hlm-popover-header><h3 hlmPopoverTitle>Filter tickets</h3></hlm-popover-header>
        <fieldset>
          <legend>Status</legend>
          @for (s of statuses; track s) {
            <hlm-field orientation="horizontal">
              <input type="checkbox" hlmCheckbox [checked]="draft().includes(s)" (change)="toggle(s, $any($event.target).checked)" />
              <label hlmLabel>{{ s }}</label>
            </hlm-field>
          }
        </fieldset>
        <hlm-popover-footer>
          <button hlmBtn variant="ghost" size="sm" (click)="draft.set([])">Clear</button>
          <button hlmBtn size="sm" brnPopoverClose (click)="applied.set(draft())">Apply</button>
        </hlm-popover-footer>
      </hlm-popover-content>
    </hlm-popover>
  `,
})
export class PopoverFormExample {
  protected readonly statuses = ['New', 'Open', 'Pending', 'Solved'];
  protected readonly draft = signal<string[]>(['Open']);
  protected readonly applied = signal<string[]>(['Open']);
  protected readonly count = () => this.applied().length;
  protected toggle(s: string, on: boolean) { this.draft.update((d) => (on ? [...d, s] : d.filter((x) => x !== s))); }
}
```

### Modal

A small edit with focus trapped until Save or Cancel.

```ts
import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';
import { HlmPopoverImports } from '@ds/helm/popover';

// modal: focus is trapped inside and the page behind ignores clicks until it closes. Use it when a
// stray click outside would lose typed input. For anything bigger than a few fields, use a Dialog.
@Component({
  selector: 'popover-modal-example',
  imports: [HlmButtonImports, HlmFieldImports, HlmInputImports, HlmPopoverImports],
  styles: `.col { display: grid; gap: var(--space-stack-sm); justify-items: start; }`,
  template: `
    <div class="col">
      <hlm-popover modal side="bottom" align="start" (closed)="saved.set(name())">
        <button hlmBtn variant="secondary" brnPopoverTrigger>Rename view</button>
        <hlm-popover-content *brnPopoverContent width="fixed">
          <hlm-popover-header><h3 hlmPopoverTitle>Rename view</h3></hlm-popover-header>
          <hlm-field>
            <label hlmLabel>View name</label>
            <input hlmInput [value]="name()" (input)="name.set($any($event.target).value)" />
          </hlm-field>
          <hlm-popover-footer>
            <button hlmBtn variant="secondary" size="sm" brnPopoverClose>Cancel</button>
            <button hlmBtn size="sm" brnPopoverClose>Save</button>
          </hlm-popover-footer>
        </hlm-popover-content>
      </hlm-popover>
      <span class="text-caption-md">Current name: {{ saved() }}</span>
    </div>
  `,
})
export class PopoverModalExample {
  protected readonly name = signal('Urgent – unassigned');
  protected readonly saved = signal('Urgent – unassigned');
}
```

## Tokens used

Collected from `src/helm/popover/popover.css` by the token lint (22 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.surface.raised` · `color.border.neutral.subtle` · `color.border.primary.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `focus.ring.width` · `motion.duration.150` · `motion.easing.enter` · `opacity.100` · `radius.md` · `shadow.elevation.md` · `size.control.sm` · `size.popover.width` · `space.inline.sm` · `space.inset.md` · `space.inset.xs` · `space.stack.md` · `space.stack.xs` · `text.body.md` · `text.body.sm` · `text.heading.md`

## Notes for AI agents

- <hlm-popover><button hlmBtn brnPopoverTrigger>…</button><hlm-popover-content *brnPopoverContent>…</hlm-popover-content></hlm-popover>.
- Always include <h3 hlmPopoverTitle> (any heading level) so the dialog has a name.
- Use brnPopoverClose on buttons that finish the task; it returns focus to the trigger.
- Use hlm-dropdown-menu for action lists and hlm-dialog for anything larger than a few fields.
- width="fixed" for forms.
