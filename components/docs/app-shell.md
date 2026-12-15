# App shell

GENERATED from `metadata/app-shell.json` and `preview/examples/app-shell/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Layout · **Status:** beta · **Version:** 0.1.0

The frame of an app page: a sidebar, an app bar and the main region. The sidebar is expanded on desktop, an icon rail on tablet and a modal drawer on mobile, chosen from the breakpoint tokens at runtime.

```ts
import { HlmAppShellImports } from '@ds/helm/app-shell';   // imports: [HlmAppShellImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Sidebar | Full height, sticky. 248px expanded, 64px rail, off-canvas drawer on mobile. | `size.sidebar.width`, `size.sidebar.rail`, `color.background.surface.subtle` |
| App bar | Banner landmark, sticky at the top of the frame. | `size.app-bar.height`, `color.border.neutral.subtle` |
| Main | Main landmark, centred up to the page max width. | `size.page.max-width`, `space.inset.xl` |
| Backdrop | Behind the open drawer on mobile. | `color.background.overlay.default`, `z-index.overlay` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/app-shell/ (BrnViewport, BrnAppShell, sidebar, trigger, inert)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/app-shell/` + `src/helm/app-shell/app-shell.css`. Class names and semantic tokens only.

Selector: `hlm-app-shell and parts`

## API (inputs and outputs)

### hlm-app-shell

Root. Exported as hlmAppShell; its shell property exposes mode(), viewport(), expanded() and drawerOpen(). Renders `hlm-app-shell`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `collapsed / (collapsedChange)` | `boolean \| undefined` | undefined | Desktop and tablet: the person's choice. undefined follows the viewport (rail on tablet). |

### hlm-app-shell-sidebar

The sidebar region. Put nav[hlmSidebarNav] inside. Inert while it is a closed drawer; a modal dialog while open. Renders `hlm-app-shell-sidebar`.

_No props beyond standard HTML attributes._

### hlm-app-shell-header

The app bar (role="banner"). Renders `hlm-app-shell-header`.

_No props beyond standard HTML attributes._

### hlm-app-shell-spacer

Pushes the controls after it to the end of the app bar. Renders `hlm-app-shell-spacer`.

_No props beyond standard HTML attributes._

### hlm-app-shell-main

The main landmark (role="main", tabindex -1 so it can take focus after navigation). Renders `hlm-app-shell-main`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `fluid` | `boolean` | false | Use the full width instead of size.page.max-width. |

### button[hlmAppShellTrigger]

Opens the drawer on mobile, collapses or expands the sidebar elsewhere. Sets aria-controls and aria-expanded. Needs aria-label. Renders `button`.

_No props beyond standard HTML attributes._

### BrnViewport

Root service. current() is 'mobile' | 'tablet' | 'desktop' from --breakpoint-md and --breakpoint-xl, and it writes html[data-viewport] so any CSS can adapt without raw lengths.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `expanded` | Desktop (breakpoint.xl and up): icons and labels. | width: size.sidebar.width |
| `rail` | Tablet (breakpoint.md to xl), or collapsed on desktop: icons only, labels kept for screen readers. | width: size.sidebar.rail |
| `drawer` | Mobile (below breakpoint.md): off-canvas, opened by the trigger. | width: size.sidebar.width; shadow: shadow.elevation.lg |

## States

| State | Behaviour and tokens |
|---|---|
| drawer open | Sidebar is a modal dialog; the app bar and main are inert; backdrop shows. Escape, the backdrop or a link closes it. |
| collapsed | Desktop sidebar shown as a rail after the trigger is pressed. Resets when the viewport class changes. |

## Usage guidelines

**When to use**

- Every page of an app with more than three top-level destinations.
- Admin and settings areas that need persistent navigation.

**When not to use**

- Marketing pages and single-task flows such as sign-up: use a plain layout.
- Inside a dialog or a card.

**Do**

- Render it once, at the root, around the router outlet.
- Give the trigger an aria-label that says what it does in the current mode.
- Move focus to hlm-app-shell-main after each navigation.

**Don't**

- Don't put page actions in the app bar; they belong in hlm-page-header.
- Don't nest app shells.
- Don't use @media with raw lengths for layout; read html[data-viewport] instead.

## Content guidelines

- App bar: product or workspace name on mobile, then global controls (theme, account).
- Keep the sidebar to two or three groups of links.

## Accessibility

Landmarks: banner (app bar), navigation (the sidebar nav), main. The open drawer is role="dialog" with aria-modal.

| Keys | Action |
|---|---|
| Tab | Moves through the sidebar, app bar and page in order. |
| Enter / Space | On the trigger: opens, collapses or expands the sidebar. |
| Escape | Closes the drawer and returns focus to the trigger. |

- While the drawer is open everything else is inert, so focus cannot leave it.
- aria-expanded on the trigger reflects the drawer (mobile) or the expanded sidebar (desktop).
- Motion respects prefers-reduced-motion.

## Examples

### App shell

Sidebar, app bar and main. Resize the window to see rail and drawer.

```ts
import { Component } from '@angular/core';
import { HlmAppShellImports } from '@ds/helm/app-shell';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon, phChartBar, phGear, phHouse, phSidebarSimple, phUsers } from '@ds/helm/icon';
import { HlmSidebarNavImports } from '@ds/helm/sidebar-nav';

// The frame of an app page. The sidebar is expanded on desktop, an icon rail on tablet and a drawer on
// mobile (resize the window); the trigger collapses, expands or opens it. Here the shell is boxed in a
// frame so it fits the docs page; in an app it fills the viewport.
@Component({
  selector: 'app-shell-basic-example',
  imports: [HlmAppShellImports, HlmSidebarNavImports, HlmButtonImports, HlmIcon],
  styles: `
    :host { display: block; width: 100%; }
    .frame { width: calc(var(--size-search-width) * 2.5); max-width: 100%; height: calc(var(--size-search-width) * 1.25); overflow: auto; border: var(--border-width-sm) solid var(--color-border-neutral-subtle); border-radius: var(--radius-lg); }
    .frame .ds-app-shell, .frame .ds-app-shell__sidebar { min-height: 100%; height: auto; }
    .frame .ds-app-shell__main { padding: var(--space-inset-lg); }
    h1 { margin: 0 0 var(--space-stack-sm); font: var(--text-heading-lg); }
    p { margin: 0; color: var(--color-foreground-neutral-subtle); }
  `,
  template: `
    <div class="frame">
      <hlm-app-shell #app="hlmAppShell">
        <hlm-app-shell-sidebar>
          <nav hlmSidebarNav aria-label="Example">
            <hlm-sidebar-nav-group>
              <a hlmSidebarNavItem href="#app-shell" aria-current="page"><hlm-icon [icon]="i.home" /><span hlmSidebarNavLabel>Home</span></a>
              <a hlmSidebarNavItem href="#app-shell"><hlm-icon [icon]="i.users" /><span hlmSidebarNavLabel>People</span></a>
              <a hlmSidebarNavItem href="#app-shell"><hlm-icon [icon]="i.reports" /><span hlmSidebarNavLabel>Reports</span></a>
              <a hlmSidebarNavItem href="#app-shell"><hlm-icon [icon]="i.settings" /><span hlmSidebarNavLabel>Settings</span></a>
            </hlm-sidebar-nav-group>
          </nav>
        </hlm-app-shell-sidebar>
        <hlm-app-shell-header>
          <button hlmBtn variant="ghost" iconOnly hlmAppShellTrigger aria-label="Toggle navigation"><hlm-icon [icon]="i.toggle" /></button>
          <hlm-app-shell-spacer />
          <button hlmBtn variant="secondary" size="sm">Help</button>
        </hlm-app-shell-header>
        <hlm-app-shell-main>
          <h1>Home</h1>
          <p>Sidebar mode: {{ app.shell.mode() }}. Viewport: {{ app.shell.viewport() }}.</p>
        </hlm-app-shell-main>
      </hlm-app-shell>
    </div>
  `,
})
export class AppShellBasicExample {
  protected readonly i = { home: phHouse, users: phUsers, reports: phChartBar, settings: phGear, toggle: phSidebarSimple };
}
```

## Tokens used

Collected from `src/helm/app-shell/app-shell.css` by the token lint (26 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.overlay.default` · `color.background.surface.default` · `color.background.surface.raised` · `color.background.surface.subtle` · `color.border.neutral.subtle` · `color.foreground.neutral.default` · `motion.duration.200` · `motion.duration.250` · `motion.easing.enter` · `motion.easing.standard` · `shadow.elevation.lg` · `size.app-bar.height` · `size.page.max-width` · `size.sidebar.rail` · `size.sidebar.width` · `space.inline.sm` · `space.inset.lg` · `space.inset.md` · `space.inset.xl` · `space.stack.2xl` · `space.stack.xl` · `text.body.md` · `z-index.drawer` · `z-index.overlay` · `z-index.sticky`

## Notes for AI agents

- <hlm-app-shell #app="hlmAppShell"><hlm-app-shell-sidebar><nav hlmSidebarNav aria-label="Main">…</nav></hlm-app-shell-sidebar><hlm-app-shell-header><button hlmBtn variant="ghost" iconOnly hlmAppShellTrigger aria-label="Toggle navigation">…</button></hlm-app-shell-header><hlm-app-shell-main><router-outlet /></hlm-app-shell-main></hlm-app-shell>.
- Use app.shell.mode() to change the trigger label or enable rail tooltips.
- Responsive CSS elsewhere: :root[data-viewport="mobile"] .x { … }, never @media with px.
