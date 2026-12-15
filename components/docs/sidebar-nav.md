# Sidebar nav

GENERATED from `metadata/sidebar-nav.json` and `preview/examples/sidebar-nav/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Navigation · **Status:** beta · **Version:** 0.1.0

The app's primary navigation: native links in labelled groups, with the current page marked by aria-current. Collapses to an icon rail inside the app shell.

```ts
import { HlmSidebarNavImports } from '@ds/helm/sidebar-nav';   // imports: [HlmSidebarNavImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Header | Product mark or workspace name. | `size.control.md` |
| Group | Named group of links with a caption label. | `text.caption.md`, `space.stack.xs` |
| Item | 40px link with icon, label and optional meta. | `size.control.md`, `radius.md`, `text.label.md`, `icon-size.md` |
| Current item | Raised surface with a primary icon. | `color.background.surface.default`, `shadow.elevation.sm`, `color.foreground.primary.default` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `none (helm only; links are native, routerLinkActive sets aria-current)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/sidebar-nav/` + `src/helm/sidebar-nav/sidebar-nav.css`. Class names and semantic tokens only.

Selector: `nav[hlmSidebarNav] and parts`

## API (inputs and outputs)

### nav[hlmSidebarNav]

The navigation landmark. Name it with aria-label. Renders `nav`.

_No props beyond standard HTML attributes._

### hlm-sidebar-nav-header, hlm-sidebar-nav-footer

Top slot and a footer pinned to the bottom.

_No props beyond standard HTML attributes._

### hlm-sidebar-nav-group

role="group", labelled by its visible label. Renders `hlm-sidebar-nav-group`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | '' | Group heading. Empty for an unnamed first group. |

### a[hlmSidebarNavItem]

A link. Mark the current page with aria-current="page" (routerLinkActive ariaCurrentWhenActive="page"). Renders `a`.

_No props beyond standard HTML attributes._

### [hlmSidebarNavLabel]

The link text. Visually hidden, still read, in rail mode. Renders `span`.

_No props beyond standard HTML attributes._

### [hlmSidebarNavMeta]

Trailing count or badge. Hidden in rail mode. Renders `span`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `expanded` | Default: icons and labels. | item: size.control.md |
| `rail` | Inside any element with data-sidebar="rail" (the app shell on tablet): icons only, centred. | width: size.sidebar.rail |

## States

| State | Behaviour and tokens |
|---|---|
| hover | color.background.neutral.ghost-hover, text to neutral.default. |
| focus-visible | Focus ring with spacer. |
| current | aria-current="page": raised surface (surface.default + shadow.elevation.sm), primary icon. |

## Usage guidelines

**When to use**

- Top-level destinations of an app, in the app shell sidebar.

**When not to use**

- Switching views inside a page: use Tabs.
- Actions: use buttons or a Dropdown Menu.

**Do**

- Keep labels to one or two words.
- Give every item an icon, so the rail stays usable.
- Add tooltips with the same label in rail mode.

**Don't**

- Don't nest more than one level.
- Don't style the current item by class; set aria-current.

## Content guidelines

- Nouns for destinations: Users, Roles, Audit log.
- Group labels in sentence case: People, Workspace.

## Accessibility

navigation landmark with named groups of links.

| Keys | Action |
|---|---|
| Tab | Moves through the links. |
| Enter | Follows a link. |

- aria-current="page" tells screen readers which page is open.
- Labels stay in the accessibility tree in rail mode.
- In forced colors the current item gets a Highlight outline.

## Examples

### Groups and current page

A header, two named groups, a count and the current page.

```ts
import { Component, signal } from '@angular/core';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmIcon, phClockCounterClockwise, phGear, phShieldCheck, phUsers } from '@ds/helm/icon';
import { HlmSidebarNavImports } from '@ds/helm/sidebar-nav';

// Links in named groups. The current page carries aria-current="page" (routerLinkActive's
// ariaCurrentWhenActive="page" in an app), which is also what styles it. Meta holds a count.
@Component({
  selector: 'sidebar-nav-basic-example',
  imports: [HlmSidebarNavImports, HlmIcon, HlmAvatarImports],
  styles: `.box { width: var(--size-sidebar-width); background: var(--color-background-surface-subtle); border-radius: var(--radius-lg); }
    .brand { font: var(--text-heading-sm); } .count { color: var(--color-foreground-neutral-subtle); font: var(--text-caption-md); }`,
  template: `
    <div class="box">
      <nav hlmSidebarNav aria-label="Main">
        <hlm-sidebar-nav-header>
          <hlm-avatar name="Lumen Labs" shape="square" size="sm" decorative /><span hlmSidebarNavLabel class="brand">Lumen Labs</span>
        </hlm-sidebar-nav-header>
        <hlm-sidebar-nav-group label="People">
          @for (l of links; track l.id) {
            <a hlmSidebarNavItem href="#sidebar-nav" [attr.aria-current]="current() === l.id ? 'page' : null" (click)="$event.preventDefault(); current.set(l.id)">
              <hlm-icon [icon]="l.icon" /><span hlmSidebarNavLabel>{{ l.label }}</span>
              @if (l.count) { <span hlmSidebarNavMeta class="count">{{ l.count }}</span> }
            </a>
          }
        </hlm-sidebar-nav-group>
        <hlm-sidebar-nav-group label="Workspace">
          <a hlmSidebarNavItem href="#sidebar-nav" [attr.aria-current]="current() === 'audit' ? 'page' : null" (click)="$event.preventDefault(); current.set('audit')">
            <hlm-icon [icon]="audit" /><span hlmSidebarNavLabel>Audit log</span>
          </a>
          <a hlmSidebarNavItem href="#sidebar-nav" [attr.aria-current]="current() === 'settings' ? 'page' : null" (click)="$event.preventDefault(); current.set('settings')">
            <hlm-icon [icon]="settings" /><span hlmSidebarNavLabel>Settings</span>
          </a>
        </hlm-sidebar-nav-group>
      </nav>
    </div>
  `,
})
export class SidebarNavBasicExample {
  protected readonly current = signal('users');
  protected readonly links = [{ id: 'users', label: 'Users', icon: phUsers, count: 42 }, { id: 'roles', label: 'Roles', icon: phShieldCheck, count: 0 }];
  protected readonly audit = phClockCounterClockwise;
  protected readonly settings = phGear;
}
```

### Rail

Icons only inside data-sidebar="rail", with tooltips.

```ts
import { Component } from '@angular/core';
import { HlmIcon, phClockCounterClockwise, phShieldCheck, phUsers } from '@ds/helm/icon';
import { HlmSidebarNavImports } from '@ds/helm/sidebar-nav';
import { HlmTooltipImports } from '@ds/helm/tooltip';

// Rail mode: any ancestor with data-sidebar="rail" (the app shell sets it on tablet widths) hides labels
// visually, keeps them for screen readers, and centres the icons. Add a tooltip with the same label.
@Component({
  selector: 'sidebar-nav-rail-example',
  imports: [HlmSidebarNavImports, HlmIcon, HlmTooltipImports],
  styles: `.box { width: var(--size-sidebar-rail); background: var(--color-background-surface-subtle); border-radius: var(--radius-lg); }`,
  template: `
    <div class="box" data-sidebar="rail">
      <nav hlmSidebarNav aria-label="Main (rail)">
        <hlm-sidebar-nav-group label="People">
          <a hlmSidebarNavItem href="#sidebar-nav" aria-current="page" hlmTooltipTrigger="Users" tooltipSide="right"><hlm-icon [icon]="i.users" /><span hlmSidebarNavLabel>Users</span></a>
          <a hlmSidebarNavItem href="#sidebar-nav" hlmTooltipTrigger="Roles" tooltipSide="right"><hlm-icon [icon]="i.roles" /><span hlmSidebarNavLabel>Roles</span></a>
          <a hlmSidebarNavItem href="#sidebar-nav" hlmTooltipTrigger="Audit log" tooltipSide="right"><hlm-icon [icon]="i.audit" /><span hlmSidebarNavLabel>Audit log</span></a>
        </hlm-sidebar-nav-group>
      </nav>
    </div>
  `,
})
export class SidebarNavRailExample {
  protected readonly i = { users: phUsers, roles: phShieldCheck, audit: phClockCounterClockwise };
}
```

## Tokens used

Collected from `src/helm/sidebar-nav/sidebar-nav.css` by the token lint (27 tokens, all semantic or from categories without a semantic layer):

`border-width.md` · `border-width.sm` · `color.background.neutral.ghost-active` · `color.background.neutral.ghost-hover` · `color.background.surface.default` · `color.border.primary.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `color.foreground.primary.default` · `focus.ring.spacer-color` · `focus.ring.spacer-width` · `focus.ring.width` · `icon-size.md` · `motion.duration.100` · `motion.easing.standard` · `radius.md` · `shadow.elevation.sm` · `size.control.md` · `space.inline.sm` · `space.inset.md` · `space.inset.sm` · `space.inset.xs` · `space.stack.lg` · `space.stack.xs` · `text.body.md` · `text.caption.md` · `text.label.md`

## Notes for AI agents

- <a hlmSidebarNavItem routerLink="/users" routerLinkActive ariaCurrentWhenActive="page"><hlm-icon [icon]="phUsers" /><span hlmSidebarNavLabel>Users</span></a>.
- Wrap links in <hlm-sidebar-nav-group label="People">.
- In rail mode add hlmTooltipTrigger with tooltipSide="right" and [tooltipDisabled] when not a rail.
