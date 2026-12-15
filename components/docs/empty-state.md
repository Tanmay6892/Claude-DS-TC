# Empty state

GENERATED from `metadata/empty-state.json` and `preview/examples/empty-state/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Feedback · **Status:** beta · **Version:** 0.1.0

What a list, table or panel shows when it has nothing to display, and why: empty (nothing yet), no-results (filters hide everything) or error (it failed to load), each with a next step.

```ts
import { HlmEmptyStateImports } from '@ds/helm/empty-state';   // imports: [HlmEmptyStateImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Icon bubble | Tinted circle with the icon. | `size.avatar.lg`, `color.background.surface.subtle`, `color.background.danger.subtle` |
| Title | What is missing. | `text.heading.md`, `size.empty-state.max-width` |
| Description | Why, and what to do. | `text.body.md`, `color.foreground.neutral.subtle` |
| Actions | One primary and one secondary at most. | `space.inline.sm` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `none (helm only)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/empty-state/` + `src/helm/empty-state/empty-state.css`. Class names and semantic tokens only.

Selector: `hlm-empty-state and parts`

## API (inputs and outputs)

### hlm-empty-state

Root. Renders `hlm-empty-state`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'empty' \| 'no-results' \| 'error'` | 'empty' | Why it is empty; sets the default icon and tint. |
| `icon` | `IconDef \| false \| null` | variant icon | Icon for the missing thing; false hides it. |
| `size` | `'sm' \| 'md'` | 'md' | sm for cards and panels. |
| `role` | `'auto' \| 'status' \| 'alert' \| 'none'` | 'auto' | auto: status for no-results and error, none for empty. |

### [hlmEmptyStateTitle]

Title. Use the heading level that fits. Renders `h2`.

_No props beyond standard HTML attributes._

### [hlmEmptyStateDescription]

One or two sentences. Renders `p`.

_No props beyond standard HTML attributes._

### hlm-empty-state-actions

Buttons. Renders `hlm-empty-state-actions`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `empty` | Nothing has been created yet. Invite the first action. | bubble: color.background.surface.subtle |
| `no-results` | Search or filters hide everything. Offer to clear them. | bubble: color.background.surface.subtle |
| `error` | Loading failed. Say what happened and offer Try again. | bubble: color.background.danger.subtle; icon: color.foreground.danger.default |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `sm` | — | text.body.sm | icon-size.md | Inside cards and panels. |
| `md` | — | text.body.md | icon-size.lg | A page or a table. |

## States

| State | Behaviour and tokens |
|---|---|
| static | No interactive states of its own. |

## Usage guidelines

**When to use**

- A list, table or panel has nothing to show.
- A section failed to load and can be retried.

**When not to use**

- A whole page failed: use an error page.
- Loading: use Skeleton.

**Do**

- Say what is missing and why.
- Give the one next step that fixes it.
- Keep the same frame (table border, card) the content would have.

**Don't**

- Don't blame the user.
- Don't use illustrations that need translation or alt text to make sense.

## Content guidelines

- Empty: Bring your team into Lumen Labs.
- No results: No one matches “zed”.
- Error: We couldn't load your people. Your data is safe.

## Accessibility

status for no-results and error (announced when they appear); none for empty.

| Keys | Action |
|---|---|
| Tab | Moves to the actions. |

- The icon is decorative.
- Pass role="none" for empty states that are part of the first render.

## Examples

### Empty, no results and error

Three reasons, three next steps.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmEmptyStateImports } from '@ds/helm/empty-state';
import { HlmIcon, phArrowClockwise, phUserPlus, phUsersThree } from '@ds/helm/icon';

// The three reasons a view can be empty, each with its own next step: start (empty), widen the search
// (no-results) and retry (error).
@Component({
  selector: 'empty-state-variants-example',
  imports: [HlmEmptyStateImports, HlmButtonImports, HlmIcon],
  styles: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(var(--size-search-width), 1fr)); gap: var(--space-stack-md); width: 100%; }
    .grid > * { border: var(--border-width-sm) solid var(--color-border-neutral-subtle); border-radius: var(--radius-lg); }`,
  template: `
    <div class="grid">
      <hlm-empty-state variant="empty" [icon]="i.team" size="sm">
        <h3 hlmEmptyStateTitle>Bring your team in</h3>
        <p hlmEmptyStateDescription>Invite the people you work with and pick a role for each.</p>
        <hlm-empty-state-actions><button hlmBtn size="sm"><hlm-icon [icon]="i.invite" /> Invite people</button></hlm-empty-state-actions>
      </hlm-empty-state>
      <hlm-empty-state variant="no-results" size="sm" role="none">
        <h3 hlmEmptyStateTitle>No one matches “zed”</h3>
        <p hlmEmptyStateDescription>Check the spelling or clear the filters to see everyone.</p>
        <hlm-empty-state-actions><button hlmBtn variant="secondary" size="sm">Clear filters</button></hlm-empty-state-actions>
      </hlm-empty-state>
      <hlm-empty-state variant="error" size="sm" role="none">
        <h3 hlmEmptyStateTitle>We couldn't load your people</h3>
        <p hlmEmptyStateDescription>The server didn't respond. Your data is safe.</p>
        <hlm-empty-state-actions><button hlmBtn variant="secondary" size="sm"><hlm-icon [icon]="i.retry" /> Try again</button></hlm-empty-state-actions>
      </hlm-empty-state>
    </div>
  `,
})
export class EmptyStateVariantsExample {
  protected readonly i = { team: phUsersThree, invite: phUserPlus, retry: phArrowClockwise };
}
```

## Tokens used

Collected from `src/helm/empty-state/empty-state.css` by the token lint (21 tokens, all semantic or from categories without a semantic layer):

`color.background.danger.subtle` · `color.background.surface.subtle` · `color.foreground.danger.default` · `color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `icon-size.lg` · `icon-size.md` · `radius.full` · `size.avatar.lg` · `size.avatar.md` · `size.empty-state.max-width` · `space.inline.sm` · `space.inset.lg` · `space.inset.md` · `space.stack.2xl` · `space.stack.sm` · `space.stack.xl` · `space.stack.xs` · `text.body.md` · `text.body.sm` · `text.heading.md`

## Notes for AI agents

- <hlm-empty-state variant="no-results"><h2 hlmEmptyStateTitle>…</h2><p hlmEmptyStateDescription>…</p><hlm-empty-state-actions><button hlmBtn variant="secondary">Clear filters</button></hlm-empty-state-actions></hlm-empty-state>.
- error variant always has a Try again action.
- size="sm" inside cards.
