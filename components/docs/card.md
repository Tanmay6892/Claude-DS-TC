# Card

GENERATED from `metadata/card.json` and `preview/examples/card/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Data display · **Status:** beta · **Version:** 0.1.0

A surface that groups information and actions about one thing: a record, a metric, a setting. Header with title, description and an action slot; content; footer. Outline, elevated or filled, and a whole-card link form.

```ts
import { HlmCardImports } from '@ds/helm/card';   // imports: [HlmCardImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Surface | Rounded container with a border, a shadow or a tint. | `color.background.surface.default`, `color.border.neutral.subtle`, `radius.lg`, `shadow.elevation.sm`, `space.inset.lg` |
| Header | Title, description and a top-end action. | `text.heading.md`, `color.foreground.neutral.subtle` |
| Content | Anything: text, a list, a chart, a table (use flush for full-bleed). | `space.stack.md` |
| Footer | Actions related to the card. | `space.inline.sm` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `none (helm only, like Spartan)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/card/` + `src/helm/card/card.css`. Class names and semantic tokens only.

Selector: `[hlmCard] and parts`

## API (inputs and outputs)

### [hlmCard] / hlm-card

The surface. Renders `section, article, div, or a/button for a link card`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'outline' \| 'elevated' \| 'filled'` | 'outline' | How it separates from the background. |
| `flush` | `boolean` | false | No block padding on the card, for media or a full-bleed table. Parts keep their inline padding. |

### hlm-card-header, [hlmCardTitle], [hlmCardDescription], hlm-card-action

Header area. The action slot sits top-end. Renders `blocks; title on a heading`.

_No props beyond standard HTML attributes._

### hlm-card-content, hlm-card-footer

Body and actions. Renders `blocks`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `outline` | Default on page backgrounds: dashboards, lists of records. | surface: color.background.surface.default; border: color.border.neutral.subtle |
| `elevated` | Over busy or tinted backgrounds, or to lift one card above others. | surface: color.background.surface.default; shadow: shadow.elevation.sm (md on hover for links) |
| `filled` | Inside another surface (dialog, sidebar) where a border would add noise. | surface: color.background.surface.subtle |

## States

| State | Behaviour and tokens |
|---|---|
| static | No hover or focus; inner controls have their own states. |
| link hover | a/button cards: border to neutral.default-hover (elevated: shadow md). |
| link focus-visible | Focus ring around the whole card. |

## Usage guidelines

**When to use**

- Grouping facts and actions about one object so it can be scanned on its own.
- Dashboards: one metric or widget per card.
- Collections people browse, where each item has a few fields.

**When not to use**

- Long lists of uniform rows: use a Table or a list.
- Wrapping a single control or a whole page.
- Nesting cards in cards.

**Do**

- One clear title per card; keep the header to two lines.
- Put at most one action in the header slot (usually a menu); the rest go in the footer.
- Use the link form (a[hlmCard]) when the whole card opens one thing, and put no other controls inside it.

**Don't**

- Make a card clickable and also put buttons in it.
- Mix variants in one group.
- Use cards just for decoration; whitespace often groups well enough.

## Content guidelines

- Title is a noun: Open tickets, Asha Rao.
- Description adds context in a few words: Assigned to you.
- Footer actions are verbs: View tickets.

## Accessibility

Whatever element you put it on. section/article with aria-labelledby pointing at the title makes it a named region; a[hlmCard] is one link.

| Keys | Action |
|---|---|
| Tab | Reaches the controls inside, or the card itself when it is a link. |

- Use a real heading for the title at the right level so the page outline stays intact.
- A link card reads its whole text as the link name; keep it short.
- Don't add role=button to a div card; use <a> or <button>.

## Examples

### All parts

A requester card with a header menu, details and footer actions.

```ts
import { Component } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCardImports } from '@ds/helm/card';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';

// Every part: header with title, description and a top-end action, content, footer with actions.
@Component({
  selector: 'card-basic-example',
  imports: [HlmCardImports, HlmButtonImports, HlmBadgeImports, HlmDropdownMenuImports, HlmIcon],
  styles: `section { width: 380px; } dl { display: grid; grid-template-columns: auto 1fr; gap: var(--space-stack-xs) var(--space-inline-md); margin: 0; } dt { color: var(--color-foreground-neutral-subtle); } dd { margin: 0; }`,
  template: `
    <section hlmCard aria-labelledby="card-req-title">
      <hlm-card-header>
        <h3 hlmCardTitle id="card-req-title">Asha Rao</h3>
        <p hlmCardDescription>Requester · Acme Retail</p>
        <hlm-card-action>
          <button hlmBtn variant="ghost" size="sm" iconOnly aria-label="Requester actions" [hlmDropdownMenuTrigger]="menu"><hlm-icon name="dots-three" /></button>
          <ng-template #menu>
            <hlm-dropdown-menu>
              <button hlmDropdownMenuItem>View profile</button>
              <button hlmDropdownMenuItem>Merge with another user</button>
            </hlm-dropdown-menu>
          </ng-template>
        </hlm-card-action>
      </hlm-card-header>
      <hlm-card-content>
        <dl>
          <dt>Plan</dt><dd><span hlmBadge variant="info" size="sm">Enterprise</span></dd>
          <dt>Email</dt><dd>asha&#64;acme.com</dd>
          <dt>Open tickets</dt><dd>3</dd>
        </dl>
      </hlm-card-content>
      <hlm-card-footer>
        <button hlmBtn variant="secondary" size="sm">View tickets</button>
        <button hlmBtn variant="ghost" size="sm">Send email</button>
      </hlm-card-footer>
    </section>
  `,
})
export class CardBasicExample {}
```

### Variants

outline, elevated and filled.

```ts
import { Component } from '@angular/core';
import { HlmCardImports, type CardVariant } from '@ds/helm/card';

// outline on page backgrounds, elevated when the card floats over busy content, filled inside
// another surface (a card in a dialog or a sidebar).
@Component({
  selector: 'card-variants-example',
  imports: [HlmCardImports],
  styles: `.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-inline-lg); width: 100%; } p { margin: 0; }`,
  template: `
    <div class="grid">
      @for (v of variants; track v) {
        <section hlmCard [variant]="v">
          <hlm-card-header><h3 hlmCardTitle>{{ v }}</h3></hlm-card-header>
          <hlm-card-content><p>Same content, different separation from the background.</p></hlm-card-content>
        </section>
      }
    </div>
  `,
})
export class CardVariantsExample {
  protected readonly variants: CardVariant[] = ['outline', 'elevated', 'filled'];
}
```

### Link cards

Metric cards that are one link each.

```ts
import { Component } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmCardImports } from '@ds/helm/card';

// A card that is one link: put hlmCard on the <a>. The whole surface is the target, it gets a hover
// and a focus ring, and screen readers read it as one link. Don't put other buttons inside.
@Component({
  selector: 'card-link-example',
  imports: [HlmCardImports, HlmBadgeImports],
  styles: `.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-inline-lg); width: 100%; }
    .metric { margin: 0; font: var(--text-heading-xl); letter-spacing: var(--text-heading-xl-letter-spacing); }`,
  template: `
    <div class="grid">
      <a hlmCard href="#card">
        <hlm-card-header><h3 hlmCardTitle>Open</h3><p hlmCardDescription>Assigned to you</p></hlm-card-header>
        <hlm-card-content><p class="metric">24</p></hlm-card-content>
      </a>
      <a hlmCard href="#card">
        <hlm-card-header><h3 hlmCardTitle>Overdue</h3><p hlmCardDescription>Past the SLA target</p></hlm-card-header>
        <hlm-card-content><p class="metric">3 <span hlmBadge variant="danger" size="sm">+2 today</span></p></hlm-card-content>
      </a>
      <a hlmCard href="#card">
        <hlm-card-header><h3 hlmCardTitle>Solved</h3><p hlmCardDescription>This week</p></hlm-card-header>
        <hlm-card-content><p class="metric">214</p></hlm-card-content>
      </a>
    </div>
  `,
})
export class CardLinkExample {}
```

## Tokens used

Collected from `src/helm/card/card.css` by the token lint (23 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.surface.default` · `color.background.surface.subtle` · `color.border.neutral.default-hover` · `color.border.neutral.subtle` · `color.border.primary.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `focus.ring.spacer-color` · `focus.ring.spacer-width` · `focus.ring.width` · `motion.duration.100` · `motion.easing.standard` · `radius.lg` · `shadow.elevation.md` · `shadow.elevation.sm` · `space.inline.sm` · `space.inset.lg` · `space.inset.xs` · `space.stack.md` · `space.stack.xs` · `text.body.md` · `text.heading.md`

## Notes for AI agents

- <section hlmCard aria-labelledby="t"><hlm-card-header><h3 hlmCardTitle id="t">…</h3></hlm-card-header><hlm-card-content>…</hlm-card-content></section>.
- For a clickable card use <a hlmCard href> with no buttons inside.
- One header action at most, inside hlm-card-action.
- Use flush with a full-bleed table or image.
- Never nest cards.
