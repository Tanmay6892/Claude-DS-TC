# Button

GENERATED from `metadata/button.json` and `preview/examples/button/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Actions · **Status:** beta · **Version:** 0.1.0

Triggers an action in the current view: submit a form, open a dialog, save, delete. Six variants express emphasis, three sizes match the control grid, and loading, disabled, icon and full-width options cover the common cases.

```ts
import { HlmButtonImports } from '@ds/helm/button';   // in your component's imports: [HlmButtonImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Container | The native <button> (or <a>) that carries hlmBtn. Holds fill, border, radius and the focus ring. | `color.background.*`, `color.border.*`, `radius.md`, `size.control.*`, `focus.ring.*` |
| Start icon | Optional <hlm-icon> (or any svg) placed before the label text. Decorative. | `icon-size.md`, `icon-size.sm` |
| Label | Short verb-first text. Uses the label text style. | `text.label.md`, `text.label.sm`, `color.foreground.*` |
| End icon | Optional icon after the label, usually chevron-down (opens something) or arrow-right (goes somewhere). | `icon-size.md` |
| Spinner | Replaces the content while loading. Keeps the button's width so the layout doesn't jump. | `motion.duration.200`, `icon-size.md` |

## Architecture

Angular 22 (standalone, signals, zoneless-ready). Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/button/brn-button.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/button/` + `src/helm/button/button.css`. Class names and semantic tokens only.

Selector: `button[hlmBtn], a[hlmBtn]`

## API (inputs and outputs)

### hlmBtn

Styled button. Put it on a native <button> or <a>; every native attribute still works. Composes BrnButton from the brain layer. Renders `button[hlmBtn], a[hlmBtn] (helm component)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger' \| 'link'` | 'primary' | Visual emphasis. Use one primary per view. |
| `size` | `'sm' \| 'md' \| 'lg'` | 'md' | Height and type scale: 32, 40 or 48px (size.control.*). |
| `iconOnly` | `boolean` | false | Square button showing only the projected icon. Needs aria-label. |
| `loading` | `boolean` | false | Shows a spinner, sets aria-busy and blocks clicks. Stays focusable. (from BrnButton) |
| `loadingLabel` | `string` | 'Loading' | Text announced to screen readers while loading. |
| `disabled` | `boolean` | false | Native disabled on <button>; aria-disabled + tabindex -1 + blocked clicks on <a>. (from BrnButton) |
| `fullWidth` | `boolean` | false | Stretches to the container width. |
| `type` | `'button' \| 'submit' \| 'reset'` | 'button' | Defaults to button so it never submits a form by accident. Set submit explicitly. |
| `class` | `string` | '' | Extra classes, merged after the button classes. For layout only (margins, grid placement). |

### brnButton

Headless behaviour only: disabled and loading semantics, no styles. Use it to build a differently styled button on the same behaviour. Renders `button[brnButton], a[brnButton] (brain directive)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `disabled` | `boolean` | false | As above. |
| `loading` | `boolean` | false | As above. |

### buttonVariants()

Returns the class string for a button look, like Spartan's buttonVariants. Use it on an element that can't take hlmBtn, such as a file input label. Renders `function`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `{ variant?, size?, iconOnly?, fullWidth? }` | {} | Same values as the inputs. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `primary` | The single most important action in a view: Save, Submit, Create. | background: color.background.primary.emphasis (-hover, -active); foreground: color.foreground.neutral.on-emphasis |
| `secondary` | Supporting actions next to a primary one: Cancel, Save draft, Export. | background: transparent → color.background.neutral.ghost-hover (-active); border: color.border.neutral.default (-hover); foreground: color.foreground.neutral.default |
| `outline` | A branded secondary action that still needs to stand out, such as Add filter in a toolbar. | background: transparent → color.background.primary.ghost-hover (-active); border: color.border.primary.emphasis; foreground: color.foreground.primary.default (-hover, -active) |
| `ghost` | Low-emphasis or repeated actions: toolbar icons, table row actions, Skip. | background: transparent → color.background.neutral.ghost-hover (-active); foreground: color.foreground.neutral.default |
| `danger` | Destructive, hard-to-undo actions, usually as the confirm button in a dialog. | background: color.background.danger.emphasis (-hover, -active); foreground: color.foreground.neutral.on-emphasis; focus: color.border.danger.emphasis ring |
| `link` | An action that reads as inline text, such as Learn more or Resend code. For navigation, put hlmBtn on an <a>. | foreground: color.foreground.primary.default (-hover, -active) |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `sm` | size.control.sm (32px) | text.label.sm | icon-size.sm | Dense UIs: tables, toolbars, cards. |
| `md` | size.control.md (40px) | text.label.md | icon-size.md | Default for forms, dialogs and pages. |
| `lg` | size.control.lg (48px) | text.label.md | icon-size.md | Hero calls to action, sign-in, touch-first layouts. |

## States

| State | Behaviour and tokens |
|---|---|
| rest | Base token of the variant. |
| hover | The variant's -hover token (fill one step darker in light mode, one lighter in dark). |
| active | The variant's -active token while pressed. |
| focus-visible | Garden focus ring from focus.ring.* tokens: 1px surface spacer, then a 3px ring. Danger uses the danger border color. Shown for keyboard focus only. |
| disabled | color.background.disabled.default with color.foreground.neutral.disabled. Outline-style variants keep a color.border.neutral.disabled edge. Cursor not-allowed, no hover change. |
| loading | Content hidden (width kept), spinner centered, aria-busy=true, clicks blocked, still focusable. |

## Usage guidelines

**When to use**

- The user triggers an action in place: submit, save, open a dialog, start a process.
- You need a clear call to action, with one primary per view.
- An icon-only control needs to be a real button, like a close or settings button.

**When not to use**

- Moving to another page or URL: use a link, or put hlmBtn on an <a> (or routerLink) if it must look like a button.
- Choosing between options: use a radio group, segmented control or select.
- Turning a setting on or off: use a switch or checkbox.
- Offering more than three related actions: group them in a Dropdown Menu.

**Do**

- Use one primary button per view or dialog, and put it on the trailing side of a button group.
- Start labels with a verb that says what happens: Save changes, Delete project.
- Keep the label the same while loading, or switch to the present participle (Saving).
- Give every icon-only button an aria-label and, for unfamiliar icons, a tooltip.
- Use danger only for destructive actions, and confirm anything that can't be undone.

**Don't**

- Don't put two primary buttons side by side; demote one to secondary.
- Don't disable a submit button to signal invalid input; let people submit and show the errors.
- Don't use vague labels like OK, Yes or Click here.
- Don't override colors with hex or palette values; add a variant that uses semantic tokens.
- Don't use link-variant buttons for page navigation; links go somewhere, buttons do something.

## Content guidelines

- Verb first, sentence case, no ending punctuation: Create ticket, not Ticket Creation or CREATE.
- Two to three words is ideal. If you need more, the action probably needs a description nearby.
- Be specific in confirmations: Delete 3 tickets, not Confirm.
- Use the same verb in the button and in the title of what it opens: Export → Export tickets dialog.
- Icon-only buttons: the aria-label is the label. Write it as you would visible text (More actions, Close).

## Accessibility

button (native <button>). On <a hlmBtn> it stays a link.

| Keys | Action |
|---|---|
| Tab / Shift+Tab | Moves focus to and from the button. Disabled buttons are skipped; loading buttons stay in the order. |
| Enter / Space | Activates the button. A link (a[hlmBtn]) activates on Enter only, as browsers expect. |

- type defaults to "button", so a hlmBtn inside a form never submits it unless you set type="submit".
- Loading sets aria-busy="true" and aria-disabled="true" and announces loadingLabel via visually hidden text. Focus is not lost when an async action starts.
- Disabled uses the native attribute, which removes the button from the tab order. If people need to discover why it is disabled, use aria-disabled with an explanation instead.
- The focus ring is 3px with a 1px spacer and is checked at 3:1 against the surface (focus.ring.color).
- Icon-only buttons log a console warning in dev mode when they have no accessible name.
- Text and fill pairs come from the token contrast checks: on-emphasis text on primary and danger fills passes WCAG AA in light and dark.
- Small buttons are 32px tall. That meets WCAG 2.2 target size (24px minimum), but prefer md or lg on touch screens.

## Examples

### Variants

Six levels of emphasis. Most views need primary plus secondary or ghost.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';

@Component({
  selector: 'button-variants-example',
  imports: [HlmButtonImports],
  template: `
    <button hlmBtn variant="primary">Save changes</button>
    <button hlmBtn variant="secondary">Cancel</button>
    <button hlmBtn variant="outline">Add filter</button>
    <button hlmBtn variant="ghost">Skip</button>
    <button hlmBtn variant="danger">Delete project</button>
    <button hlmBtn variant="link">Learn more</button>
  `,
})
export class ButtonVariantsExample {}
```

### Sizes

Heights come from size.control.sm, md and lg, the same grid inputs will use.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';

@Component({
  selector: 'button-sizes-example',
  imports: [HlmButtonImports],
  template: `
    <button hlmBtn size="sm">Small · 32</button>
    <button hlmBtn size="md">Medium · 40</button>
    <button hlmBtn size="lg">Large · 48</button>
  `,
})
export class ButtonSizesExample {}
```

### With icon

startIcon for what the action is, endIcon for where it leads.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';

@Component({
  selector: 'button-with-icon-example',
  imports: [HlmButtonImports, HlmIcon],
  template: `
    <button hlmBtn><hlm-icon name="plus" /> New ticket</button>
    <button hlmBtn variant="secondary"><hlm-icon name="download-simple" /> Export CSV</button>
    <button hlmBtn variant="outline">Continue <hlm-icon name="arrow-right" /></button>
    <button hlmBtn variant="ghost" size="sm"><hlm-icon name="plus" /> Add row</button>
  `,
})
export class ButtonWithIconExample {}
```

### Icon only

Square buttons for toolbars and rows. Always pass aria-label.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';

@Component({
  selector: 'button-icon-only-example',
  imports: [HlmButtonImports, HlmIcon],
  template: `
    <button hlmBtn iconOnly variant="secondary" aria-label="Settings"><hlm-icon name="gear" /></button>
    <button hlmBtn iconOnly variant="ghost" aria-label="More actions"><hlm-icon name="dots-three" /></button>
    <button hlmBtn iconOnly variant="danger" aria-label="Delete"><hlm-icon name="trash" /></button>
    <button hlmBtn iconOnly size="sm" variant="ghost" aria-label="More actions"><hlm-icon name="dots-three" /></button>
    <button hlmBtn iconOnly size="lg" aria-label="Settings"><hlm-icon name="gear" /></button>
  `,
})
export class ButtonIconOnlyExample {}
```

### Loading

Click the first button. Width is kept, clicks are blocked and focus stays put.

```ts
import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';

@Component({
  selector: 'button-loading-example',
  imports: [HlmButtonImports],
  template: `
    <button hlmBtn [loading]="saving()" loadingLabel="Saving" (click)="save()">Save changes</button>
    <button hlmBtn variant="secondary" loading>Refresh</button>
    <button hlmBtn variant="danger" loading>Delete</button>
  `,
})
export class ButtonLoadingExample {
  protected readonly saving = signal(false);
  protected save() {
    this.saving.set(true);
    setTimeout(() => this.saving.set(false), 2000);
  }
}
```

### Disabled

Every variant's disabled look. Tab past them: they're out of the focus order.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';

@Component({
  selector: 'button-disabled-example',
  imports: [HlmButtonImports],
  template: `
    <button hlmBtn disabled>Primary</button>
    <button hlmBtn variant="secondary" disabled>Secondary</button>
    <button hlmBtn variant="outline" disabled>Outline</button>
    <button hlmBtn variant="ghost" disabled>Ghost</button>
    <button hlmBtn variant="danger" disabled>Danger</button>
    <button hlmBtn variant="link" disabled>Link</button>
  `,
})
export class ButtonDisabledExample {}
```

### Full width

For narrow containers such as sign-in forms and mobile sheets.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';

@Component({
  selector: 'button-full-width-example',
  imports: [HlmButtonImports],
  // the layout (width, gap) belongs to the page, not the button
  styles: `.stack { display: grid; gap: var(--space-stack-sm); width: 320px; }`,
  template: `
    <div class="stack">
      <button hlmBtn fullWidth size="lg">Sign in</button>
      <button hlmBtn fullWidth size="lg" variant="secondary">Continue with SSO</button>
    </div>
  `,
})
export class ButtonFullWidthExample {}
```

### On a link (a[hlmBtn])

Button looks, link semantics. Use for navigation that must look like a button, including routerLink.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';

// hlmBtn also works on <a>: button looks, link semantics (works with routerLink too).
// It stays a real link for screen readers and opens in a new tab with Cmd/Ctrl-click.
@Component({
  selector: 'button-as-link-example',
  imports: [HlmButtonImports, HlmIcon],
  template: `
    <a hlmBtn variant="outline" href="#button-usage">Read the guidelines <hlm-icon name="arrow-right" /></a>
    <a hlmBtn variant="link" href="#dropdown-menu">Dropdown menu docs</a>
    <a hlmBtn variant="secondary" href="#button" disabled>Disabled link</a>
  `,
})
export class ButtonAsLinkExample {}
```

### Button group hierarchy

A dialog footer: ghost, secondary, then one primary on the trailing edge.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';

// One primary action per view. Pair it with secondary or ghost, never with another primary.
@Component({
  selector: 'button-hierarchy-example',
  imports: [HlmButtonImports],
  styles: `.footer { display: flex; gap: var(--space-inline-md); justify-content: flex-end; width: 100%; }`,
  template: `
    <div class="footer">
      <button hlmBtn variant="ghost">Cancel</button>
      <button hlmBtn variant="secondary">Save draft</button>
      <button hlmBtn>Publish</button>
    </div>
  `,
})
export class ButtonHierarchyExample {}
```

## Tokens used

Collected from `src/helm/button/button.css` by the token lint (44 tokens, all semantic or from categories without a semantic layer):

`border-width.none` · `border-width.sm` · `color.background.danger.emphasis` · `color.background.danger.emphasis-active` · `color.background.danger.emphasis-hover` · `color.background.disabled.default` · `color.background.neutral.ghost-active` · `color.background.neutral.ghost-hover` · `color.background.primary.emphasis` · `color.background.primary.emphasis-active` · `color.background.primary.emphasis-hover` · `color.background.primary.ghost-active` · `color.background.primary.ghost-hover` · `color.border.danger.emphasis` · `color.border.neutral.default` · `color.border.neutral.default-hover` · `color.border.neutral.disabled` · `color.border.primary.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.disabled` · `color.foreground.neutral.on-emphasis` · `color.foreground.primary.default` · `color.foreground.primary.default-active` · `color.foreground.primary.default-hover` · `focus.ring.offset` · `focus.ring.spacer-color` · `focus.ring.spacer-width` · `focus.ring.width` · `icon-size.md` · `icon-size.sm` · `motion.duration.100` · `motion.duration.200` · `motion.easing.standard` · `radius.md` · `radius.sm` · `size.control.lg` · `size.control.md` · `size.control.sm` · `space.inline.sm` · `space.inline.xs` · `space.inset.lg` · `space.inset.md` · `text.label.md` · `text.label.sm`

## Notes for AI agents

- Use the native element: <button hlmBtn> for actions, <a hlmBtn href> or routerLink for navigation. Never a <div>.
- Pick variant by intent: primary (main action), secondary (supporting), outline (branded secondary), ghost (low emphasis), danger (destructive), link (inline text action).
- Never more than one variant="primary" in the same view or dialog.
- iconOnly requires aria-label. Project the icon as content: <hlm-icon name="settings" />.
- Icons go inside the button as content, before the label (what it is) or after it (where it leads).
- Do not add classes with colors, padding or heights. If a look is missing, add a variant in button.css using semantic tokens.
- Use type="submit" explicitly for form submit buttons.
- Spartan mapping: default → primary, destructive → danger, size icon → iconOnly.
