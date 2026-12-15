# Tabs

GENERATED from `metadata/tabs.json` and `preview/examples/tabs/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Navigation · **Status:** beta · **Version:** 0.1.0

Switch between related panels of content in the same place, without leaving the page. WAI-ARIA tabs with one tab stop, arrow keys, Home/End, automatic or manual activation, horizontal or vertical, in a line or contained style.

```ts
import { HlmTabsImports } from '@ds/helm/tabs';   // imports: [HlmTabsImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Tab list | role=tablist. line: hairline underneath; contained: tinted track. | `color.border.neutral.subtle`, `color.background.surface.subtle` |
| Tab | role=tab on a <button>. Label, optional badge or icon. | `text.label.md`, `size.control.md`, `color.foreground.neutral.subtle`, `color.foreground.primary.default` |
| Indicator | line: 3px bar under the selected tab. contained: raised segment. | `color.border.primary.emphasis`, `border-width.md`, `shadow.elevation.sm` |
| Panel | role=tabpanel, labelled by its tab; hidden when not selected. | `focus.ring.*` |

## Architecture

Angular 22 (standalone, signals). Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/tabs/brn-tabs.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/tabs/` + `src/helm/tabs/tabs.css`. Class names and semantic tokens only.

Selector: `hlm-tabs, hlm-tabs-list, button[hlmTabsTrigger], [hlmTabsContent]`

## API (inputs and outputs)

### hlm-tabs

State and options. Renders `hlm-tabs (hosts BrnTabs)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value / (valueChange)` | `string, two-way [(value)]` | first enabled tab | Selected tab. |
| `variant` | `'line' \| 'contained'` | 'line' | line for page and card sections; contained for switching views of the same data. |
| `orientation` | `'horizontal' \| 'vertical'` | 'horizontal' | Vertical uses Up/Down and puts the list beside the panels. |
| `activation` | `'automatic' \| 'manual'` | 'automatic' | automatic selects as focus moves; manual waits for Enter/Space (use for slow panels). |

### hlm-tabs-list

Holds the tabs. Give it aria-label (or aria-labelledby) when no heading names the set. Renders `hlm-tabs-list[role=tablist]`.

_No props beyond standard HTML attributes._

### button[hlmTabsTrigger]

One tab. The attribute value is the tab value. Renders `button[role=tab]`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `hlmTabsTrigger` | `string` | required | Value this tab selects. |
| `disabled` | `boolean` | false | aria-disabled: visible, skipped by arrows, not selectable. |

### [hlmTabsContent]

Panel for the tab with the same value. Renders `div[role=tabpanel]`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `hlmTabsContent` | `string` | required | Value of its tab. |
| `focusable` | `boolean` | true | tabindex=0 so Tab reaches the panel (APG). Set false when the panel starts with a focusable control. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `line` | Sections of a page, a record or a card: Conversation, Details, Activity. | list: color.border.neutral.subtle hairline; selected: color.foreground.primary.default + color.border.primary.emphasis bar |
| `contained` | Two to four views or periods of the same data: Today / This week / This month. | track: color.background.surface.subtle; selected: color.background.surface.default + shadow.elevation.sm |

## States

| State | Behaviour and tokens |
|---|---|
| default | color.foreground.neutral.subtle label. |
| hover | Label to neutral.default; line shows a neutral bar, contained a ghost fill. |
| selected | aria-selected="true", primary label and indicator (line) or raised segment (contained). Only the selected tab is in the tab order. |
| focus-visible | Inset focus ring on the tab; panels get the standard ring. |
| disabled | neutral.disabled label, not selectable, skipped by arrows. |

## Usage guidelines

**When to use**

- Two to seven peer sections of the same object that people switch between.
- Content that would make the page too long if stacked, and that people don't need to compare side by side.

**When not to use**

- Moving between pages or routes: use navigation links (a nav with aria-current), even if they look like tabs.
- Steps in a sequence: use a stepper or a wizard.
- Content people need to compare: show it together.
- One or two short sections: just show them.

**Do**

- Keep labels short (one or two words) and parallel.
- Order by frequency of use; select the most useful tab by default.
- Keep the tab list in one row; let it scroll sideways on small screens rather than wrap.
- Use manual activation if switching triggers loading.

**Don't**

- Nest tabs inside tabs.
- Hide critical information in a non-default tab.
- Use contained tabs for page sections or line tabs for view toggles.
- Disable tabs without saying why (label or tooltip).

## Content guidelines

- Nouns, sentence case: Conversation, Details, Related tickets.
- Counts go in a small badge after the label, with hidden text for what they count.
- No icons-only tabs unless the icons are universal, and then give them a label.

## Accessibility

tablist / tab / tabpanel (WAI-ARIA APG Tabs). Tabs have aria-selected and aria-controls; panels aria-labelledby.

| Keys | Action |
|---|---|
| Tab | Moves into the tab list onto the selected tab, then out to the panel. One tab stop for the whole list. |
| Arrow Right / Arrow Left | Next / previous tab, wrapping (horizontal; reversed in RTL). Selects it in automatic mode. |
| Arrow Down / Arrow Up | Same, for vertical tabs. |
| Home / End | First / last enabled tab. |
| Enter / Space | Selects the focused tab (manual mode). |

- Disabled tabs use aria-disabled so they are announced but skipped by the arrows.
- The tab list needs a name (aria-label or aria-labelledby) when several sets are on a page.
- Panels are focusable (tabindex 0) so screen reader and keyboard users can reach text-only content.
- Hidden panels use the hidden attribute, so their content is not in the accessibility tree.

## Examples

### Line tabs

Automatic activation with a count badge.

```ts
import { Component, signal } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmTabsImports } from '@ds/helm/tabs';

// Automatic activation (default): arrow keys move and select at once. Use it when panels render instantly.
@Component({
  selector: 'tabs-basic-example',
  imports: [HlmTabsImports, HlmBadgeImports],
  styles: `:host { display: block; width: 100%; max-width: 640px; } p { margin: 0; }`,
  template: `
    <hlm-tabs [(value)]="tab">
      <hlm-tabs-list aria-label="Ticket #4521">
        <button hlmTabsTrigger="conversation">Conversation</button>
        <button hlmTabsTrigger="details">Details</button>
        <button hlmTabsTrigger="activity">Activity <span hlmBadge size="sm">12<span class="ds-visually-hidden"> events</span></span></button>
        <button hlmTabsTrigger="related">Related tickets</button>
      </hlm-tabs-list>
      <div hlmTabsContent="conversation"><p>Asha: The export button does nothing on Safari 18. Chrome works.</p></div>
      <div hlmTabsContent="details"><p>Priority High · Group Billing · Created 14 Dec, 10:42</p></div>
      <div hlmTabsContent="activity"><p>12 events, newest first. Status changed to Open by Ravi.</p></div>
      <div hlmTabsContent="related"><p>2 tickets mention Safari export.</p></div>
    </hlm-tabs>
    <p class="text-caption-md" style="margin-top: var(--space-stack-sm)">Selected: {{ tab() }}</p>
  `,
})
export class TabsBasicExample {
  protected readonly tab = signal('conversation');
}
```

### Contained, manual activation

Switching periods of a report; arrows move, Enter selects.

```ts
import { Component } from '@angular/core';
import { HlmTabsImports } from '@ds/helm/tabs';

// Contained tabs switch between views of the same data. Manual activation: arrows only move focus,
// Enter or Space selects. Use it when a panel is slow to load, so browsing tabs doesn't trigger work.
@Component({
  selector: 'tabs-contained-example',
  imports: [HlmTabsImports],
  styles: `:host { display: block; width: 100%; max-width: 640px; } p { margin: 0; }`,
  template: `
    <hlm-tabs variant="contained" activation="manual" value="week">
      <hlm-tabs-list aria-label="Report period">
        <button hlmTabsTrigger="day">Today</button>
        <button hlmTabsTrigger="week">This week</button>
        <button hlmTabsTrigger="month">This month</button>
      </hlm-tabs-list>
      <div hlmTabsContent="day"><p>38 tickets solved today.</p></div>
      <div hlmTabsContent="week"><p>214 tickets solved this week, 9% more than last week.</p></div>
      <div hlmTabsContent="month"><p>872 tickets solved this month.</p></div>
    </hlm-tabs>
  `,
})
export class TabsContainedExample {}
```

### Vertical with a disabled tab

Settings sections; Up and Down move.

```ts
import { Component } from '@angular/core';
import { HlmTabsImports } from '@ds/helm/tabs';

// Vertical: Up and Down arrows move. A disabled tab stays visible (so people know it exists) but is
// skipped by the keyboard and can't be selected.
@Component({
  selector: 'tabs-vertical-example',
  imports: [HlmTabsImports],
  styles: `:host { display: block; width: 100%; max-width: 640px; } p { margin: 0; } hlm-tabs-list { width: 180px; }`,
  template: `
    <hlm-tabs orientation="vertical" value="profile">
      <hlm-tabs-list aria-label="Settings">
        <button hlmTabsTrigger="profile">Profile</button>
        <button hlmTabsTrigger="notifications">Notifications</button>
        <button hlmTabsTrigger="security">Security</button>
        <button hlmTabsTrigger="billing" disabled>Billing (admins)</button>
      </hlm-tabs-list>
      <div hlmTabsContent="profile"><p>Name, photo and signature.</p></div>
      <div hlmTabsContent="notifications"><p>Email and desktop alerts.</p></div>
      <div hlmTabsContent="security"><p>Password and two-factor authentication.</p></div>
      <div hlmTabsContent="billing"><p>Plan and invoices.</p></div>
    </hlm-tabs>
  `,
})
export class TabsVerticalExample {}
```

## Tokens used

Collected from `src/helm/tabs/tabs.css` by the token lint (26 tokens, all semantic or from categories without a semantic layer):

`border-width.md` · `border-width.sm` · `color.background.neutral.ghost-hover` · `color.background.surface.default` · `color.background.surface.subtle` · `color.border.neutral.default` · `color.border.neutral.subtle` · `color.border.primary.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.disabled` · `color.foreground.neutral.subtle` · `color.foreground.primary.default` · `focus.ring.spacer-color` · `focus.ring.spacer-width` · `focus.ring.width` · `motion.duration.100` · `motion.easing.standard` · `radius.md` · `radius.sm` · `shadow.elevation.sm` · `size.control.md` · `space.inline.xs` · `space.inset.md` · `space.inset.xs` · `space.stack.md` · `text.label.md`

## Notes for AI agents

- <hlm-tabs [(value)]="tab"><hlm-tabs-list aria-label="…"><button hlmTabsTrigger="a">A</button>…</hlm-tabs-list><div hlmTabsContent="a">…</div></hlm-tabs>.
- Every trigger value needs a matching hlmTabsContent.
- Use navigation links, not tabs, to change routes.
- variant="contained" only for view/period toggles.
- Do not add tabindex or key handlers; the brain handles them.
