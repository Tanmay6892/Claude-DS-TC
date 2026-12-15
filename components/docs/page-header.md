# Page header

GENERATED from `metadata/page-header.json` and `preview/examples/page-header/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Layout · **Status:** beta · **Version:** 0.1.0

The top of a page: optional breadcrumb, leading avatar or icon, the page's h1, a description, a row of meta and the page actions. Actions move under the title on mobile.

```ts
import { HlmPageHeaderImports } from '@ds/helm/page-header';   // imports: [HlmPageHeaderImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Breadcrumb | Optional, above the title. | `space.stack.md` |
| Title | The page's h1. | `text.heading.xl` |
| Description | One sentence. | `text.body.md`, `color.foreground.neutral.subtle` |
| Meta | Badges and short facts. | `text.body.sm`, `space.inline.sm` |
| Actions | Page-level buttons at the end of the row. | `space.inline.sm` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `none (helm only)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/page-header/` + `src/helm/page-header/page-header.css`. Class names and semantic tokens only.

Selector: `hlm-page-header and parts`

## API (inputs and outputs)

### hlm-page-header

Root. Projects nav, hlm-breadcrumb-trail or [hlmPageHeaderNav] first. Renders `hlm-page-header`.

_No props beyond standard HTML attributes._

### [hlmPageHeaderTitle]

The page title. Renders `h1`.

_No props beyond standard HTML attributes._

### [hlmPageHeaderDescription]

One sentence under the title. Renders `p`.

_No props beyond standard HTML attributes._

### hlm-page-header-meta

Badges and facts. Renders `hlm-page-header-meta`.

_No props beyond standard HTML attributes._

### hlm-page-header-media

Leading avatar or icon for record pages. Renders `hlm-page-header-media`.

_No props beyond standard HTML attributes._

### hlm-page-header-actions

Page actions. Renders `hlm-page-header-actions`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `list` | Collection pages: title, description, actions. | title: text.heading.xl |
| `record` | One record: breadcrumb, avatar, meta and actions. | media: size.avatar.xl |

## States

| State | Behaviour and tokens |
|---|---|
| mobile | html[data-viewport="mobile"]: actions wrap onto their own row under the title. |

## Usage guidelines

**When to use**

- The top of every page in the app shell.

**When not to use**

- Section headings inside a page: use a card header or a plain heading.

**Do**

- One primary action at most.
- Put rarely used actions in an overflow menu button.
- Use the breadcrumb on pages below the top level.

**Don't**

- Don't put filters here; use a Filter bar under it.
- Don't use more than one page header per page.

## Content guidelines

- Title: the page or record name, not a sentence.
- Description: what the page is for, in one sentence.

## Accessibility

No role of its own. The title is the page h1.

| Keys | Action |
|---|---|
| Tab | Moves through the breadcrumb links and the actions. |

- Mark the avatar decorative when the title already names the person.
- Icon-only actions need aria-label.

## Examples

### List page

Title, description and actions.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon, phDownloadSimple, phUserPlus } from '@ds/helm/icon';
import { HlmPageHeaderImports } from '@ds/helm/page-header';

// A list page: title (the page's h1), one sentence on what the page is for, and the page actions:
// one primary, the rest secondary.
@Component({
  selector: 'page-header-basic-example',
  imports: [HlmPageHeaderImports, HlmButtonImports, HlmIcon],
  styles: `:host { display: block; width: 100%; }`,
  template: `
    <hlm-page-header>
      <h1 hlmPageHeaderTitle>Users</h1>
      <p hlmPageHeaderDescription>Manage who can access Lumen Labs and what they can do.</p>
      <hlm-page-header-actions>
        <button hlmBtn variant="secondary"><hlm-icon [icon]="i.export" /> Export</button>
        <button hlmBtn><hlm-icon [icon]="i.invite" /> Invite people</button>
      </hlm-page-header-actions>
    </hlm-page-header>
  `,
})
export class PageHeaderBasicExample {
  protected readonly i = { export: phDownloadSimple, invite: phUserPlus };
}
```

### Record page

Breadcrumb, avatar, meta and an overflow action.

```ts
import { Component } from '@angular/core';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmBreadcrumbImports } from '@ds/helm/breadcrumb';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon, phDotsThree, phShieldCheck } from '@ds/helm/icon';
import { HlmPageHeaderImports } from '@ds/helm/page-header';

// A record page: breadcrumb above, a leading avatar, badges and facts in meta, and actions with an
// overflow menu button.
@Component({
  selector: 'page-header-record-example',
  imports: [HlmPageHeaderImports, HlmBreadcrumbImports, HlmAvatarImports, HlmBadgeImports, HlmButtonImports, HlmIcon],
  styles: `:host { display: block; width: 100%; }`,
  template: `
    <hlm-page-header>
      <nav hlmBreadcrumb>
        <ol hlmBreadcrumbList>
          <li hlmBreadcrumbItem><a hlmBreadcrumbLink href="#page-header">Users</a></li>
          <li hlmBreadcrumbSeparator></li>
          <li hlmBreadcrumbItem><span hlmBreadcrumbPage>Ananya Iyer</span></li>
        </ol>
      </nav>
      <hlm-page-header-media><hlm-avatar name="Ananya Iyer" size="xl" decorative /></hlm-page-header-media>
      <h1 hlmPageHeaderTitle>Ananya Iyer</h1>
      <p hlmPageHeaderDescription>Product Manager · Product</p>
      <hlm-page-header-meta>
        <span hlmBadge appearance="outline">Manager</span>
        <span hlmBadge dot variant="success">Active</span>
        <span>ananya.iyer&#64;lumenlabs.io</span>
      </hlm-page-header-meta>
      <hlm-page-header-actions>
        <button hlmBtn variant="secondary"><hlm-icon [icon]="i.access" /> Edit access</button>
        <button hlmBtn variant="secondary" iconOnly aria-label="More actions"><hlm-icon [icon]="i.more" /></button>
      </hlm-page-header-actions>
    </hlm-page-header>
  `,
})
export class PageHeaderRecordExample {
  protected readonly i = { access: phShieldCheck, more: phDotsThree };
}
```

## Tokens used

Collected from `src/helm/page-header/page-header.css` by the token lint (11 tokens, all semantic or from categories without a semantic layer):

`color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `space.inline.lg` · `space.inline.md` · `space.inline.sm` · `space.stack.md` · `space.stack.xl` · `space.stack.xs` · `text.body.md` · `text.body.sm` · `text.heading.xl`

## Notes for AI agents

- <hlm-page-header><h1 hlmPageHeaderTitle>Users</h1><p hlmPageHeaderDescription>…</p><hlm-page-header-actions>…</hlm-page-header-actions></hlm-page-header>.
- Breadcrumb goes first inside hlm-page-header as <nav hlmBreadcrumb>.
- One variant="primary" button at most in the actions.
