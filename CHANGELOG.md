# Changelog

## v2.7: User Management prototype and app patterns (2026-12-15)

- **Seven new components**, same brain/helm split, semantic tokens only, each with metadata, generated docs, live examples and Storybook stories:
  - **App shell** (Layout; brain: `BrnViewport`, `BrnAppShell`, sidebar, trigger, inert): sidebar, app bar and main landmarks. The sidebar is expanded on desktop, an icon rail on tablet and a modal drawer on mobile. Breakpoints come from the `breakpoint.md` and `breakpoint.xl` tokens at runtime, and `BrnViewport` writes `html[data-viewport="mobile|tablet|desktop"]` so any CSS can adapt without raw lengths in `@media`.
  - **Sidebar nav** (Navigation, helm only): native links in named groups, current page from `aria-current="page"`, labels kept for screen readers in rail mode.
  - **Page header** (Layout, helm only): breadcrumb, leading avatar, h1, description, meta and actions; actions wrap under the title on mobile.
  - **Filter bar** (Forms; brain: `BrnFilterSearch`): search field (Escape clears, `/` focuses), filter triggers with a count chip that is part of the accessible name, a live result summary, and a selection bar for bulk actions.
  - **Empty state** (Feedback, helm only): `empty`, `no-results` and `error`, with a status role for the last two.
  - **Description list** (Data display, helm only): native `<dl>`, stacked or inline, columns, dividers.
  - **Timeline** (Data display, helm only): activity and audit history with tinted icon markers and `<time datetime>`.
- **User Management prototype** in `components/apps/user-management/`: users list (search, role/status/team filters, sorting, bulk select, pagination, row actions), invite dialog with validation, profile (details, access, activity tabs), role and permissions editor with an unsaved-changes guard, deactivate and type-to-confirm delete dialogs, toasts with Undo, loading, empty, no-results and error states, light/dark toggle, and desktop, tablet and mobile layouts. The account menu has a "Prototype data" switch for the empty, loading and error scenarios. Run it with `npm run prototype`; CI builds it and GitHub Pages serves it at `/prototypes/user-management/`.
- **New tokens:** `size.app-bar.height` (56px), `size.sidebar.width` (248px), `size.sidebar.rail` (64px), `size.page.max-width` (1280px), `size.search.width` (320px) and `size.empty-state.max-width` (400px). 439 tokens; all 122 contrast pairs still pass.
- **Token lint** now also checks app CSS under `components/apps/`.
- **New icons:** `user-minus`, `user-check`, `clock-counter-clockwise`, `tray` (129 in all).
- **Dependency:** `@angular/router` (for the prototype only; the library does not import it).
- **Storybook:** new Components › Layout group.

## v2.6: Iconography with Phosphor Icons (2026-12-15)

- **Icon** (`hlm-icon`, helm only): renders [Phosphor](https://phosphoricons.com) icons (MIT) as inline SVG with `currentColor`. Inputs: `icon` (an imported constant, tree-shakable), `name` + `weight` (needs `registerIcons()` / `provideIcons()`), `size` (`xs|sm|md|lg|xl`, bound to `icon-size.*`; unset inherits the text size) and `label` (adds `role="img"` and an accessible name; icons are `aria-hidden` otherwise).
- **Why `@phosphor-icons/core` and not an Angular wrapper:** it ships plain SVG assets under MIT, so we generate one small constant per icon and weight and own the component. Imports of unused icons are dropped by the bundler, and there is no runtime dependency (the package is dev-only). The community Angular wrappers add a runtime and either bundle a whole weight or need their own registry.
- **Curated set:** 125 icons in `components/src/helm/icon/icon-set.json`, in six weights (thin, light, regular, bold, fill, duotone). `npm run build` regenerates `phosphor.generated.ts` and `catalog.generated.ts`; adding an icon is one line in the JSON.
- **New tokens:** `icon-size.xs` (10px) and `icon-size.xl` (32px). Existing `sm`, `md` and `lg` are unchanged. 433 tokens, all 122 contrast pairs still pass.
- **Components now use the Icon** in place of hand-drawn SVGs: Button spinner, Alert and Toast status icons (fill), Dialog, Popover, Alert and Toast close, Field error, Select chevron and option check, Dropdown Menu check, radio dot and submenu chevron, Accordion chevron, Pagination previous/next, Breadcrumb separator and overflow, Table sort. Control chrome uses the bold weight to match the previous 1.5px strokes. Checkbox and Radio keep their CSS-drawn marks because they are native inputs. Progress keeps its ring, which is a chart, not an icon.
- **Breaking:** icon names are now Phosphor names (`caret-down`, `gear`, `dots-three`, `sign-out`, `download-simple`) in place of the old minimal set, and nothing is registered by default. `hlm-alert`'s `icon` input takes an icon constant or `false`.
- **Storybook:** Foundations › Iconography with a searchable gallery, weights, sizes, accessibility and a Playground.
- **Legal:** `THIRD_PARTY_NOTICES.md` carries the Phosphor MIT notice.

## v2.5: Tooltip, Popover, Avatar, Pagination, Accordion, Skeleton and Progress (2026-12-15)

- **Tooltip** (brain: `BrnTooltipTrigger` on the CDK overlay): APG tooltip with WCAG 1.4.13 behaviour. Hover shows after 500ms, keyboard focus at once, moving between triggers skips the delay, Escape hides it without closing a surrounding dialog, and the pointer can move onto it. Text is wired with CDK's `AriaDescriber`, so the trigger is described even before the tooltip shows. Inputs are `tooltipSide`/`tooltipAlign`, so a button can carry both a tooltip and a dropdown menu.
- **Popover** (brain: `BrnPopover`, trigger, panel, title, description, close): a non-modal dialog anchored to its trigger. Focus moves in on open and back on Escape; outside clicks close it; Tab past the end closes it and continues after the trigger. `modal` traps focus behind a transparent backdrop.
- **Avatar** (brain: `BrnAvatar` image status): image with initials or icon fallback (no broken images), five sizes, circle/square, presence status in the accessible name, `decorative`, and `hlm-avatar-group` with `max` and a "+N" chip.
- **Pagination** (brain: `BrnPagination` + `paginationRange`): nav landmark, `aria-current="page"`, a constant-width page list with ellipses, previous/next that use `aria-disabled` so focus never drops, compact variant, polite range summary and an optional Rows per page select.
- **Accordion** (brain: `BrnAccordion`, item, trigger, content): APG accordion with buttons in headings, `aria-expanded`/`aria-controls`, labelled regions, inert closed panels, ArrowUp/ArrowDown/Home/End, single (collapsible) or multiple, and `divided` or `contained` looks. Height animates and respects reduced motion.
- **Skeleton** (helm only): text lines, circle and rect, always `aria-hidden`, with the `aria-busy` + status-message pattern documented and shown in an example. The pulse stops under reduced motion.
- **Progress** (brain: `BrnProgress`): `hlm-progress` (bar, sm/md/lg) and `hlm-progress-circle` (ring, sm/md/lg), determinate or indeterminate, four intents, `role="progressbar"` with value text and a dev-mode warning when it has no accessible name. Indeterminate motion holds still under reduced motion.
- **New tokens:** `color.background.neutral.muted` (skeletons, progress tracks, avatar fallbacks) and `color.background.neutral.inverse` (tooltips); `size.avatar.xs|sm|md|lg|xl` (24–64px), `size.tooltip.max-width` (240px), `size.popover.width` (320px), `size.progress.bar.sm|md|lg` (4, 8, 12px), `size.progress.ring.sm|md|lg` (24, 40, 64px) and `motion.duration.1500` for loops. The grammar gains the `muted` and `inverse` variants. New contrast pairs cover text on both new fills and every progress indicator against its track (3:1); all 122 pairs pass AA in light and dark.
- **Shared:** a `chevron-left` icon.

## v2.4: Navigation and Data display components (2026-12-15)

- **Tabs** (brain: `BrnTabs`, list, trigger, content): APG tabs with roving tabindex, arrows that follow the orientation (flipped in RTL), Home/End, automatic or manual activation, and disabled tabs that are skipped. Two looks: `line` and `contained`.
- **Breadcrumb** (helm parts plus `hlm-breadcrumb-trail`): nav landmark, `aria-current="page"`, truncated labels, and a middle that collapses into a Dropdown Menu.
- **Card** (outline, elevated, filled; link cards) and **Badge** (5 intents × subtle/solid/outline, sm/md, status dot).
- **Table** (brain: `BrnTableSort` + `sortRows`): native table markup, sortable headers with `aria-sort`, selection pattern with an indeterminate select-all, empty-state cell, three densities, sticky header, and a focusable named scroll region.
- **New tokens:** `size.table.row.sm|md|lg` (32, 40, 64px, from Garden's table source) and `size.badge.sm|md` (20, 24px). A new contrast pair covers neutral text on selected rows; all 110 pairs pass AA.
- **Preview:** new Components › Navigation and Components › Data display groups.

## v2.3: Feedback components (2026-12-15)

- **Alert, Toast and Dialog** in Angular 22, same brain/helm split. Alert is helm-only (as in Spartan). Toast has a brain service (`BrnToastService`, exported as `HlmToastService`) with a queue, timers that pause on hover, focus and hidden tabs, and pre-rendered polite/assertive live regions, plus one `<hlm-toaster>`. Dialog wraps `@angular/cdk/dialog` (`BrnDialog`, trigger, title/description labelling, close, service) with an `alertdialog` role for destructive confirmations.
- **New tokens:** an `info` role (`color.background|foreground|border.info.*`, aliasing the primary blue primitives today), `size.dialog.sm|md|lg` (400px, and Garden's 544px and 800px modal widths), `size.toast.width` (360px) and `size.toast.offset` (24px). There are now 108 contrast pairs, including status text and icons on their tints and on raised surfaces, and all of them pass AA in light and dark.
- **Preview:** new Components › Feedback group.

## v2.2: Forms components (2026-12-15)

- **Field, Input, Textarea, Select, Checkbox, Radio group and Switch** in Angular 22, same brain/helm split. New brain parts: `BrnField` / `BrnFieldControl` (label, hint and error wiring from Angular forms state), `BrnSelect` (APG select-only combobox with typeahead, CDK overlay) and `BrnRadioGroup`. Every control is a ControlValueAccessor or a native element, so `ngModel`, `formControl` and `formControlName` all work.
- **Error timing:** a control shows its error only when invalid and touched, or after the form is submitted. `aria-invalid`, `aria-describedby` and the visible message switch together.
- **New tokens:** `size.switch.track-width` (40px) and `size.switch.track-height` (20px), on the space scale; `size.listbox.max-height` (288px, this system).
- **Preview:** Components is now split into Actions and Forms. Forms includes a validation example that composes Field with every control.

## v2.1: First components (2026-12-15)

- **Button and Dropdown Menu** in Angular 22, following Spartan UI's split: a headless brain layer (`BrnButton`, CDK menu helpers) and a styled helm layer (`hlmBtn`, `hlm-dropdown-menu` and parts). Source in `components/src`.
- **New tokens:** `size.control.sm|md|lg` (32, 40, 48px, Garden button heights) and `size.menu.min-width` (180px, this system). `size.*` joins the semantic categories components may use.
- **Token lint** (`components/scripts/lint-tokens.mjs`): fails the build if component CSS uses a primitive, a raw color or a raw length.
- **AI-ready docs:** `components/metadata/*.json`, generated `components/docs/*.md` and `components/COMPONENTS.md`.
- **Preview:** new Components › Actions section with live Angular examples, a Button playground, input tables, usage guidelines and copyable snippets.

## v2: AI-ready foundation (2026-12-15)

### What changed from v1
- **One source of truth.** The three JSON files are now a single `tokens.json`. Dark values sit on each semantic token under `$extensions["ds.modes"].dark`. Every one of the 392 tokens has `$type`, `$value` and `$description`. Each also has a tier and a provenance, and semantic tokens add use/avoid guidance and a source file.
- **Own naming grammar.** `{category}.{property}.{role}.{variant}[-{state}]` replaces Garden's camelCase names. For example, `background.primaryEmphasis` is now `color.background.primary.emphasis`.
- **Interaction states.** New `-hover` and `-active` tokens for emphasis fills, ghost (transparent) buttons, link text and input borders. They use Garden's button logic (offset ±100/±200, ghost tint at 8% and 16%).
- **Complete intent sets.** Primary now has `subtle` background, `emphasis` text and `subtle` border, which Garden lacks. They're built with the same step pattern Garden uses for success, warning and danger.
- **Linear space scale.** Steps are 0, 4, 8, 12, 16, 20, 24, 32, 40, 48 and 64, named `space.0` to `space.16` after their multiple of 4. Semantic aliases are `space.inset.*` for padding, `space.stack.*` for vertical gaps and `space.inline.*` for horizontal gaps.
- **Typography finished.** The size/line-height pairing is now verified from Garden's typography source. "Bold" means semibold (600), and code text is 1px smaller. There are 14 composite text styles: display, heading, body, label, caption and code.
- **Elevation.** Three shadow levels, `sm`, `md` and `lg`, come from Garden's tooltip, menu and modal source, with dark-mode variants.
- **Focus ring.** Color, width, spacer and offset tokens, plus a complete `focus.ring.shadow`, follow Garden's recipe: a 1px spacer, then a 3px ring.
- **Motion and z-index.** Durations (100 to 300ms) and easings come from Garden components. The z-index scale is built around Garden's modal (400), drawer (500) and menu (1000) values. Reduced motion sets every duration to 0ms.
- **Tooling.** `validate.mjs` checks the naming grammar, references, primitive/semantic tier rules, translucent color math, and 78 contrast pairs across light and dark. All 78 pass WCAG AA. `build.mjs` generates the CSS, the flat manifest and `TOKENS.md`.
- Dropped Garden's rarely used weights (thin, extralight, light, extrabold, black), keeping regular, medium, semibold and bold. Renamed `xxl` and `xxxl` to `2xl` and `3xl`, and the `system` font to `sans`.

### Still not verified, or defined here rather than taken from Garden
- **Defined by this system:** letter-spacing values, the `radius.none` and `radius.full` tokens, the `z-index` values for sticky, tooltip and toast, every `space.inset`, `space.stack` and `space.inline` mapping, and the text style names.
- **Garden rule, not Garden values:** neutral emphasis hover/active, neutral ghost tints, and primary subtle/emphasis/border-subtle. These are consistent with Garden's logic, but Garden doesn't ship them as named values.
- **Line height type:** `lineHeight` is stored in px, which keeps it on Garden's 4px grid. The DTCG spec prefers a unitless number, so some tools may need a transform.
- **Contrast scope:** contrast is checked for the defined text/background pairs only. Combinations outside those pairs, such as `foreground.warning.default` on `background.surface.subtle`, aren't tested yet.
- **Live docs:** not cross-checked against garden.zendesk.com, because the site renders through JavaScript.
