# Description list

GENERATED from `metadata/description-list.json` and `preview/examples/description-list/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Data display · **Status:** beta · **Version:** 0.1.0

Label and value pairs for a record's details, on a native <dl>. Stacked or inline, one or more columns, optional dividers; one column on mobile.

```ts
import { HlmDescriptionListImports } from '@ds/helm/description-list';   // imports: [HlmDescriptionListImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Term | The label. | `text.label.sm`, `color.foreground.neutral.subtle` |
| Details | The value. | `text.body.md` |
| Divider | Optional hairline between items. | `color.border.neutral.subtle` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `none (helm only)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/description-list/` + `src/helm/description-list/description-list.css`. Class names and semantic tokens only.

Selector: `dl[hlmDescriptionList] and parts`

## API (inputs and outputs)

### dl[hlmDescriptionList]

Root. Renders `dl`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `layout` | `'stacked' \| 'inline'` | 'stacked' | Label above or beside the value. |
| `columns` | `number` | 1 | Columns on wide screens. |
| `divided` | `boolean` | false | Hairlines between items. |

### hlm-description-item

Wraps one dt and its dd. Renders `hlm-description-item`.

_No props beyond standard HTML attributes._

### dt[hlmDescriptionTerm], dd[hlmDescriptionDetails]

Term and details. Renders `dt, dd`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `stacked` | Cards and record details. | gap: space.stack.lg |
| `inline` | Short summaries in side panels. | gap: space.inline.md |

## States

| State | Behaviour and tokens |
|---|---|
| static | No interactive states. |

## Usage guidelines

**When to use**

- Showing a record's attributes: profile details, settings summaries.

**When not to use**

- Comparing many records: use a Table.
- Editable values: use a form.

**Do**

- Show "Not set" in subtle text for empty values.
- Keep terms short: Email, Team, Joined.

**Don't**

- Don't put long paragraphs in details.

## Content guidelines

- Terms are nouns in sentence case.
- Dates in the same format everywhere.

## Accessibility

Native description list: terms and their details are announced together.

| Keys | Action |
|---|---|
| — | Not focusable. |

- Item wrappers carry role="none" so the list keeps its dt/dd semantics.

## Examples

### Stacked and inline

Two columns of details, and an inline divided summary.

```ts
import { Component } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmDescriptionListImports } from '@ds/helm/description-list';

// Stacked in two columns for a record's details, and inline (label beside value) for a short settings
// summary. Missing values say "Not set" in subtle text instead of leaving a gap.
@Component({
  selector: 'description-list-basic-example',
  imports: [HlmDescriptionListImports, HlmBadgeImports],
  styles: `:host { display: grid; gap: var(--space-stack-xl); width: 100%; max-width: calc(var(--size-search-width) * 2); } .subtle { color: var(--color-foreground-neutral-subtle); }`,
  template: `
    <dl hlmDescriptionList [columns]="2">
      <hlm-description-item><dt hlmDescriptionTerm>Full name</dt><dd hlmDescriptionDetails>Ananya Iyer</dd></hlm-description-item>
      <hlm-description-item><dt hlmDescriptionTerm>Email</dt><dd hlmDescriptionDetails>ananya.iyer&#64;lumenlabs.io</dd></hlm-description-item>
      <hlm-description-item><dt hlmDescriptionTerm>Team</dt><dd hlmDescriptionDetails>Product</dd></hlm-description-item>
      <hlm-description-item><dt hlmDescriptionTerm>Phone</dt><dd hlmDescriptionDetails class="subtle">Not set</dd></hlm-description-item>
    </dl>
    <dl hlmDescriptionList layout="inline" divided>
      <hlm-description-item><dt hlmDescriptionTerm>Two-factor</dt><dd hlmDescriptionDetails><span hlmBadge size="sm" variant="success">On</span></dd></hlm-description-item>
      <hlm-description-item><dt hlmDescriptionTerm>Sign-in</dt><dd hlmDescriptionDetails>Email and password</dd></hlm-description-item>
      <hlm-description-item><dt hlmDescriptionTerm>Last active</dt><dd hlmDescriptionDetails>2 hours ago</dd></hlm-description-item>
    </dl>
  `,
})
export class DescriptionListBasicExample {}
```

## Tokens used

Collected from `src/helm/description-list/description-list.css` by the token lint (12 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.border.neutral.subtle` · `color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `space.inline.md` · `space.inline.xl` · `space.inline.xs` · `space.inset.sm` · `space.stack.lg` · `space.stack.xs` · `text.body.md` · `text.label.sm`

## Notes for AI agents

- <dl hlmDescriptionList [columns]="2"><hlm-description-item><dt hlmDescriptionTerm>Email</dt><dd hlmDescriptionDetails>…</dd></hlm-description-item></dl>.
- layout="inline" divided for short summaries.
