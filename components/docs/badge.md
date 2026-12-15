# Badge

GENERATED from `metadata/badge.json` and `preview/examples/badge/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Data display · **Status:** beta · **Version:** 0.1.0

A short, non-interactive label for a status, a category or a count. Five intents, three appearances, two sizes and an optional status dot.

```ts
import { HlmBadgeImports } from '@ds/helm/badge';   // imports: [HlmBadgeImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Container | Pill, 20 or 24px high. | `size.badge.*`, `radius.full`, `space.inset.sm` |
| Label | One or two words, or a number. | `text.label.sm`, `text.caption.md` |
| Dot | Optional status dot before the label. | `color.foreground.*.default` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `none (helm only, like Spartan)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/badge/` + `src/helm/badge/badge.css`. Class names and semantic tokens only.

Selector: `[hlmBadge]`

## API (inputs and outputs)

### [hlmBadge]

Put it on a <span>. badgeVariants() returns the class string for other elements. Renders `span`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` | 'neutral' | Intent. |
| `appearance` | `'subtle' \| 'solid' \| 'outline'` | 'subtle' | Emphasis: subtle tint, solid fill, or outline only. |
| `size` | `'sm' \| 'md'` | 'md' | 20px (in tables, tabs, buttons) or 24px. |
| `dot` | `boolean` | false | Leading status dot. |
| `class` | `string` | '' | Layout classes only. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `subtle` | Default. Statuses in lists and tables. | background: color.background.*.subtle; text: color.foreground.*.emphasis |
| `solid` | The one thing that must stand out: unread counts, New. | background: color.background.*.emphasis; text: color.foreground.neutral.on-emphasis |
| `outline` | Low emphasis categories and tags in dense UIs. | border: color.border.*.emphasis; text: color.foreground.neutral.default |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `sm` | size.badge.sm (20px) | text.caption.md | icon-size.sm | Inside table cells, tabs and buttons. |
| `md` | size.badge.md (24px) | text.label.sm | icon-size.sm | Next to headings, in cards and lists. |

## States

| State | Behaviour and tokens |
|---|---|
| static | Badges have no interactive states. If it needs to be clicked or removed, it is a button or a tag. |

## Usage guidelines

**When to use**

- Showing the status of an item: Open, Pending, Solved.
- Counting things that need attention: 5 unread.
- Labelling a category or plan: Enterprise.

**When not to use**

- Anything clickable or removable: use a button or a tag/chip.
- Long text: use plain text or an alert.
- Decoration.

**Do**

- Map each status to one intent and use it everywhere.
- Keep it to one or two words.
- Use solid sparingly, once or twice per view.

**Don't**

- Rely on color alone: the word is the meaning.
- Make badges look clickable or put them in links on their own.
- Use danger for anything that isn't a problem.

## Content guidelines

- Sentence case, one or two words: In progress, not IN PROGRESS.
- Counts above 99 show 99+.
- A count alone needs hidden text: 5<span class="ds-visually-hidden"> unread</span>.

## Accessibility

None: plain inline text.

| Keys | Action |
|---|---|
| — | Not focusable. |

- The badge text is read as part of the surrounding content; make sure it makes sense there.
- aria-label on a <span> is ignored by most screen readers; use visually hidden text for extra context.
- Every text/background pairing passes AA in light and dark; the dot passes 3:1.

## Examples

### Intents and appearances

Five intents in subtle, solid and outline.

```ts
import { Component } from '@angular/core';
import { HlmBadgeImports, type BadgeAppearance, type BadgeVariant } from '@ds/helm/badge';

// Five intents × three appearances. Subtle is the default; solid is for the one thing that must pop.
@Component({
  selector: 'badge-variants-example',
  imports: [HlmBadgeImports],
  styles: `.grid { display: grid; grid-template-columns: auto repeat(5, max-content); gap: var(--space-stack-sm) var(--space-inline-md); align-items: center; } .h { color: var(--color-foreground-neutral-subtle); font: var(--text-caption-md); }`,
  template: `
    <div class="grid">
      <span></span>@for (v of variants; track v) { <span class="h">{{ v }}</span> }
      @for (a of appearances; track a) {
        <span class="h">{{ a }}</span>
        @for (v of variants; track v) { <span hlmBadge [variant]="v" [appearance]="a">{{ labels[v] }}</span> }
      }
    </div>
  `,
})
export class BadgeVariantsExample {
  protected readonly variants: BadgeVariant[] = ['neutral', 'info', 'success', 'warning', 'danger'];
  protected readonly appearances: BadgeAppearance[] = ['subtle', 'solid', 'outline'];
  protected readonly labels: Record<BadgeVariant, string> = { neutral: 'Closed', info: 'New', success: 'Solved', warning: 'Pending', danger: 'Urgent' };
}
```

### Dots, counts and sizes

Status dots, a count in a button, sm and md.

```ts
import { Component } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmButtonImports } from '@ds/helm/button';

// Status with a dot, counts, and sizes. A count on its own needs visually hidden text that says what it counts (aria-label on a span is ignored).
@Component({
  selector: 'badge-usage-example',
  imports: [HlmBadgeImports, HlmButtonImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); } .row { display: flex; gap: var(--space-inline-md); align-items: center; flex-wrap: wrap; }`,
  template: `
    <div class="col">
      <div class="row">
        <span hlmBadge dot variant="success">Online</span>
        <span hlmBadge dot variant="warning">Away</span>
        <span hlmBadge dot>Offline</span>
      </div>
      <div class="row">
        <button hlmBtn variant="secondary">Inbox <span hlmBadge appearance="solid" variant="danger" size="sm">5<span class="ds-visually-hidden"> unread</span></span></button>
        <span hlmBadge size="sm">sm 20px</span>
        <span hlmBadge>md 24px</span>
      </div>
    </div>
  `,
})
export class BadgeUsageExample {}
```

## Tokens used

Collected from `src/helm/badge/badge.css` by the token lint (36 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.danger.emphasis` · `color.background.danger.subtle` · `color.background.info.emphasis` · `color.background.info.subtle` · `color.background.neutral.emphasis` · `color.background.success.emphasis` · `color.background.success.subtle` · `color.background.surface.subtle` · `color.background.warning.emphasis` · `color.background.warning.subtle` · `color.border.danger.emphasis` · `color.border.info.emphasis` · `color.border.neutral.default` · `color.border.success.emphasis` · `color.border.warning.emphasis` · `color.foreground.danger.default` · `color.foreground.danger.emphasis` · `color.foreground.info.default` · `color.foreground.info.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.on-emphasis` · `color.foreground.neutral.subtle` · `color.foreground.success.default` · `color.foreground.success.emphasis` · `color.foreground.warning.default` · `color.foreground.warning.emphasis` · `icon-size.sm` · `radius.full` · `size.badge.md` · `size.badge.sm` · `space.inline.xs` · `space.inset.sm` · `space.inset.xs` · `text.caption.md` · `text.label.sm`

## Notes for AI agents

- <span hlmBadge variant="success">Solved</span>; size="sm" inside tables, tabs and buttons.
- Map statuses consistently: New info, Open danger or warning, Pending warning, Solved success, Closed neutral.
- appearance="solid" only for counts or New.
- Never make a badge clickable.
