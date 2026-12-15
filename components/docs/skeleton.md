# Skeleton

GENERATED from `metadata/skeleton.json` and `preview/examples/skeleton/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Feedback · **Status:** beta · **Version:** 0.1.0

Placeholder shapes that hold the layout while content loads, so the page doesn't jump. Text lines, circles and rectangles with a gentle pulse that stops under reduced motion. Always hidden from assistive tech; the region carries aria-busy.

```ts
import { HlmSkeletonImports } from '@ds/helm/skeleton';   // imports: [HlmSkeletonImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Shape | Text line, circle or rectangle in a quiet neutral fill. | `color.background.neutral.muted`, `radius.sm`, `radius.md`, `radius.full` |
| Pulse | Opacity eases to 64% and back every 1.5s; off under reduced motion. | `motion.duration.1500`, `motion.easing.standard`, `opacity.800` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `none (helm only, like Spartan)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/skeleton/` + `src/helm/skeleton/skeleton.css`. Class names and semantic tokens only.

Selector: `hlm-skeleton, [hlmSkeleton]`

## API (inputs and outputs)

### hlm-skeleton, [hlmSkeleton]

One placeholder. Size rects with layout CSS (height, aspect-ratio). Renders `span or div (aria-hidden)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'text' \| 'circle' \| 'rect'` | 'text' | text: lines of body text. circle: avatars and icons. rect: images, cards, charts. |
| `lines` | `number` | 1 | text only: number of lines; the last is shorter when there are two or more. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | 'md' | circle only: the avatar sizes (size.avatar.*). |
| `static` | `boolean` | false | No pulse, for long lists of skeletons. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `text` | Lines of text; 16px bars with the line rhythm of body text. | fill: color.background.neutral.muted; gap: space.stack.sm |
| `circle` | Avatars and round icons; matches size.avatar.*. | size: size.avatar.* |
| `rect` | Images, cards, charts and inputs; at least 40px high by default. | radius: radius.md |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `xs` | size.avatar.xs (24px) | — | — | circle variant |
| `sm` | size.avatar.sm (32px) | — | — | circle variant |
| `md` | size.avatar.md (40px) | — | — | circle variant |
| `lg` | size.avatar.lg (48px) | — | — | circle variant |
| `xl` | size.avatar.xl (64px) | — | — | circle variant |

## States

| State | Behaviour and tokens |
|---|---|
| pulsing | Default: opacity eases between 100% and 64% over motion.duration.1500. |
| reduced motion | prefers-reduced-motion: no animation (the duration token is also 0ms). |
| static | static input: no animation. |

## Usage guidelines

**When to use**

- Loading content whose layout is known: cards, lists, profiles.
- Loads that usually take between about 300ms and a few seconds.
- First load of a page section.

**When not to use**

- Actions in progress (saving, sending): use a button's loading state or a Progress.
- Loads with a known duration or percentage: use Progress.
- Very fast loads under about 300ms: show nothing, to avoid a flash.

**Do**

- Match the shape and size of the real content, so nothing shifts when it arrives.
- Put aria-busy="true" on the region and a visually hidden status message that says what is loading.
- Replace all skeletons in a region at once.

**Don't**

- Use skeletons for content that may not exist; show an empty state instead.
- Animate dozens of skeletons at once; use static in long lists.
- Give skeletons text or an accessible name.

## Content guidelines

- Skeletons have no text. Say what is loading in a visually hidden role="status": Loading requester.
- Show about as many lines as the real content usually has.

## Accessibility

None: always aria-hidden. Put aria-busy='true' on the container that is loading, and a role='status' message such as 'Loading tickets' (visually hidden).

| Keys | Action |
|---|---|
| — | Not focusable. |

- Remove aria-busy when the content arrives so assistive tech reads the new content.
- The pulse stops under prefers-reduced-motion.
- neutral.muted is decorative and not a text background; real content replaces it.

## Examples

### Shapes

Circle, text lines and a rectangle laid out like a card.

```ts
import { Component } from '@angular/core';
import { HlmSkeletonImports } from '@ds/helm/skeleton';

// The three shapes: text lines (the last one shorter), a circle sized like an avatar, and a rectangle
// that you size with layout CSS. Match the shape and size of the content that will replace it.
@Component({
  selector: 'skeleton-shapes-example',
  imports: [HlmSkeletonImports],
  styles: `.grid { display: grid; grid-template-columns: auto 1fr; gap: var(--space-stack-md) var(--space-inline-md); align-items: center; width: 360px; }`,
  template: `
    <div class="grid">
      <hlm-skeleton variant="circle" size="md" />
      <hlm-skeleton variant="text" [lines]="2" />
      <hlm-skeleton variant="rect" style="grid-column: 1 / -1; height: 120px" />
      <hlm-skeleton variant="text" [lines]="3" style="grid-column: 1 / -1" />
    </div>
  `,
})
export class SkeletonShapesExample {}
```

### Loading pattern

A region with aria-busy and a status message, replaced by the real content in the same layout.

```ts
import { Component, signal } from '@angular/core';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmSkeletonImports } from '@ds/helm/skeleton';

// The loading pattern. Skeletons are aria-hidden; the region says it is busy (aria-busy="true") and a
// visually hidden status message says what is loading. When the data arrives, aria-busy goes away and
// the real content replaces the skeleton in the same layout, so nothing jumps.
@Component({
  selector: 'skeleton-loading-example',
  imports: [HlmAvatarImports, HlmButtonImports, HlmSkeletonImports],
  styles: `
    .col { display: grid; gap: var(--space-stack-md); width: 360px; justify-items: start; }
    section { display: grid; gap: var(--space-stack-sm); width: 100%; }
    .row { display: flex; gap: var(--space-inline-md); align-items: center; min-height: var(--size-avatar-md); }
    .row > :last-child { flex: 1; }
    h3 { margin: 0; font: var(--text-heading-md); }
    p { margin: 0; }`,
  template: `
    <div class="col">
      <button hlmBtn variant="secondary" size="sm" (click)="reload()">Reload</button>
      <section aria-labelledby="sk-req" [attr.aria-busy]="loading() ? 'true' : null">
        <h3 id="sk-req">Requester</h3>
        <span role="status" class="ds-visually-hidden">{{ loading() ? 'Loading requester' : '' }}</span>
        @if (loading()) {
          <div class="row"><hlm-skeleton variant="circle" /><hlm-skeleton variant="text" [lines]="2" /></div>
        } @else {
          <div class="row"><hlm-avatar name="Asha Rao" decorative /><div><p><strong>Asha Rao</strong></p><p class="text-caption-md">asha.rao&#64;acme.example · Acme Retail</p></div></div>
        }
      </section>
    </div>
  `,
})
export class SkeletonLoadingExample {
  protected readonly loading = signal(true);
  constructor() { this.reload(); }
  protected reload() {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 2000);
  }
}
```

## Tokens used

Collected from `src/helm/skeleton/skeleton.css` by the token lint (16 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.neutral.muted` · `motion.duration.1500` · `motion.easing.standard` · `opacity.800` · `radius.full` · `radius.md` · `radius.sm` · `size.avatar.lg` · `size.avatar.md` · `size.avatar.sm` · `size.avatar.xl` · `size.avatar.xs` · `size.control.md` · `space.inset.md` · `space.stack.sm`

## Notes for AI agents

- <hlm-skeleton variant="text" [lines]="3" />, <hlm-skeleton variant="circle" size="md" />, <hlm-skeleton variant="rect" style="height: 160px" />.
- Always pair with aria-busy on the region and a visually hidden role="status" message.
- Match the real layout: same avatar size, same number of lines.
- Use Progress, not Skeleton, for actions in progress.
