# Dropdown Menu

GENERATED from `metadata/dropdown-menu.json` and `preview/examples/dropdown-menu/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Actions · **Status:** beta · **Version:** 0.1.0

A list of actions or options that opens from a trigger button. Built on Angular CDK Menu like Spartan: groups with labels, separators, checkbox and radio items, submenus, shortcuts, disabled and destructive items, full keyboard support and collision-aware placement.

```ts
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';   // imports: [HlmButtonImports, HlmDropdownMenuImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Trigger | The element with [hlmDropdownMenuTrigger]="menu", usually a <button hlmBtn> with a chevron or a More icon. | `see Button` |
| Content | hlm-dropdown-menu inside an <ng-template>. CDK renders it in an overlay on document.body. Raised surface, subtle border, menu elevation. | `color.background.surface.raised`, `color.border.neutral.subtle`, `shadow.elevation.md`, `radius.md`, `size.menu.min-width`, `z-index.dropdown` |
| Label | Non-interactive heading for a group. | `text.label.sm`, `color.foreground.neutral.subtle` |
| Item | One action. Optional leading icon and trailing shortcut. | `text.body.md`, `color.background.primary.ghost-hover`, `radius.sm` |
| Indicator | Check or dot in the inset gutter of checkbox and radio items. | `color.foreground.primary.default`, `icon-size.md` |
| Shortcut | Trailing keyboard hint. Visual only. | `text.caption.md`, `color.foreground.neutral.subtle` |
| Separator | 1px divider between groups. | `color.border.neutral.subtle`, `border-width.sm` |
| Sub-trigger and sub-content | An item with [hlmDropdownMenuSubTrigger] and a chevron, opening another template with hlm-dropdown-menu-sub. | `icon-size.sm` |

## Architecture

Angular 22 + @angular/cdk/menu. Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/menu/ (on @angular/cdk/menu)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/dropdown-menu/` + `src/helm/dropdown-menu/dropdown-menu.css`. Class names and semantic tokens only.

Selector: `[hlmDropdownMenuTrigger] + <ng-template> + hlm-dropdown-menu`

## API (inputs and outputs)

### [hlmDropdownMenuTrigger]

Opens the menu template. Sets aria-haspopup, aria-expanded and aria-controls, and gets focus back on close. Renders `directive on a button (CdkMenuTrigger)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `hlmDropdownMenuTrigger` | `TemplateRef` | required | The <ng-template> that holds hlm-dropdown-menu. |
| `side` | `'bottom' \| 'top' \| 'right' \| 'left'` | 'bottom' | Preferred side. Flips to the opposite side when there isn't room. |
| `align` | `'start' \| 'center' \| 'end'` | 'start' | Alignment against the trigger. Falls back to the other alignments when there isn't room. |
| `hlmDropdownMenuTriggerData` | `unknown` | — | Context passed to the template (let-row from a table, for example). |
| `(hlmDropdownMenuOpened)` | `output: void` | — | Emits when the menu opens. |
| `(hlmDropdownMenuClosed)` | `output: void` | — | Emits when the menu closes. |

### hlm-dropdown-menu

The panel. Arrow keys with wrap, Home/End, typeahead, Escape and Tab come from CDK. Labelled by its trigger. Renders `[role=menu] (CdkMenu)`.

_No props beyond standard HTML attributes._

### [hlmDropdownMenuItem]

An action. Put it on a <button>. Renders `button[role=menuitem] (CdkMenuItem)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `(triggered)` | `output: void` | — | Fires on click, Enter or Space. The menu then closes. |
| `variant` | `'default' \| 'destructive'` | 'default' | Destructive uses the danger role colors. |
| `inset` | `boolean` | false | Indent to line up with checkbox, radio or icon items. |
| `disabled` | `boolean` | false | aria-disabled: still focusable with arrows (APG), can't be triggered. |
| `typeaheadLabel` | `string` | text content | Text used by typeahead when the content isn't plain text. |

### [hlmDropdownMenuCheckbox]

A toggle. Add <hlm-dropdown-menu-checkbox-indicator /> inside. Renders `button[role=menuitemcheckbox]`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | false | Checked state (you own it). |
| `(triggered)` | `output: void` | — | Toggle your state here. |
| `keepOpen` | `boolean` | true | Stay open after a toggle so people can change several options. |
| `disabled` | `boolean` | false | As on items. |

### [hlmDropdownMenuRadio]

One option of a set. Wrap the set in hlm-dropdown-menu-group. Add <hlm-dropdown-menu-radio-indicator /> inside. Renders `button[role=menuitemradio]`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | false | True for the selected option. |
| `(triggered)` | `output: void` | — | Set your value here. |
| `keepOpen` | `boolean` | false | Closes after choosing by default. |
| `disabled` | `boolean` | false | As on items. |

### hlm-dropdown-menu-group

Groups related items. A label inside it names the group (aria-labelledby). Radios in one group are exclusive. Renders `[role=group] (CdkMenuGroup)`.

_No props beyond standard HTML attributes._

### hlm-dropdown-menu-label

Group heading. Not focusable. Renders `div`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `inset` | `boolean` | false | Indent to line up with inset items. |

### hlm-dropdown-menu-separator

Divider between groups. Renders `[role=separator]`.

_No props beyond standard HTML attributes._

### hlm-dropdown-menu-shortcut

Visual shortcut hint. Put aria-keyshortcuts on the item for screen readers. Renders `span[aria-hidden]`.

_No props beyond standard HTML attributes._

### [hlmDropdownMenuSubTrigger]

Turns an item into a submenu trigger. Add <hlm-dropdown-menu-item-sub-indicator /> for the chevron. Renders `directive on an item (CdkMenuTrigger)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `hlmDropdownMenuSubTrigger` | `TemplateRef` | required | Template holding hlm-dropdown-menu-sub. |
| `side / align` | `MenuSide / MenuAlign` | 'right' / 'start' | Preferred placement; flips when there isn't room. |

### hlm-dropdown-menu-sub

Submenu panel. Renders `[role=menu] (CdkMenu)`.

_No props beyond standard HTML attributes._

### indicators

Check, dot and chevron icons, shown by CSS from aria-checked. Renders `hlm-dropdown-menu-checkbox-indicator, -radio-indicator, -item-sub-indicator`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `item: default` | Regular actions. | foreground: color.foreground.neutral.default; highlight: color.background.primary.ghost-hover (-active) |
| `item: destructive` | Delete, remove, revoke. Put it last, after a separator. | foreground: color.foreground.danger.default (-hover, -active); highlight: color.background.danger.ghost-hover (-active) |
| `item: checkbox` | Independent on/off options such as visible columns. | indicator: color.foreground.primary.default |
| `item: radio` | One choice from a set, such as sort order. | indicator: color.foreground.primary.default |

## States

| State | Behaviour and tokens |
|---|---|
| closed / open | aria-expanded on the trigger; CDK adds and removes the overlay. |
| highlighted | The focused item (keyboard or pointer, focus follows the mouse): color.background.primary.ghost-hover. The highlight is the focus indicator inside the menu, as in the APG pattern. |
| pressed | color.background.primary.ghost-active while the pointer is down. |
| checked | Checkbox and radio items show the indicator and aria-checked=true. |
| disabled | color.foreground.neutral.disabled with aria-disabled. Still reachable with arrow keys (APG) but cannot be triggered. |
| sub-open | The sub-trigger stays highlighted while its submenu is open. |

## Usage guidelines

**When to use**

- Three or more related actions that don't all need to be visible, such as row actions in a table.
- Account, workspace or overflow (More) menus.
- View options with a small number of toggles or one-of-many choices: columns, sort order, density.

**When not to use**

- Picking a value for a form field: use Select or Combobox, which have form semantics.
- Navigation between pages: use a navigation menu or links.
- One or two actions: show them as buttons; hiding them costs a click.
- Long or searchable lists (more than about 15 items): use a Combobox or Command palette.
- Rich content like forms or previews: use a Popover.

**Do**

- Order items by frequency, and group related ones with a Label and a Separator.
- Put destructive items last, separated, and confirm them in a dialog if they can't be undone.
- Show disabled items when people need to learn the option exists, and say why in the label; otherwise hide them.
- Keep submenus to one level where you can. Two levels is the practical maximum.
- Give icon-only triggers an aria-label that names the menu (Ticket actions).

**Don't**

- Don't put the only way to do a primary task inside a menu.
- Don't mix checkbox, radio and action items without groups and labels.
- Don't use a menu item to show status or plain text; menus are for actions.
- Don't rely on shortcuts in the menu as the only place they're documented.
- Don't nest interactive controls (inputs, buttons) inside items.

## Content guidelines

- Items start with a verb in sentence case: Duplicate, Move to, Delete ticket.
- Add the object when it isn't obvious from the trigger: Delete ticket, not Delete.
- A sub-trigger names the category, not an action (Move to, Assign to). Don't add an ellipsis.
- Add an ellipsis only when the item opens a dialog that needs more input: Rename…
- Group labels are short nouns: Account, Sort by, Show columns.
- Explain why an item is disabled in the label when it isn't obvious: Archive (closed tickets only).

## Accessibility

Trigger: button with aria-haspopup=menu, aria-expanded and aria-controls (CDK). Content: role=menu, aria-orientation=vertical, labelled by the trigger. Items: menuitem, menuitemcheckbox, menuitemradio with aria-checked. Groups: role=group labelled by their label. Separator: role=separator.

| Keys | Action |
|---|---|
| Enter / Space / ArrowDown (on trigger) | Opens the menu and focuses the first item. |
| ArrowUp (on trigger) | Opens the menu and focuses the last item. |
| ArrowDown / ArrowUp | Moves to the next or previous item, wrapping at the ends. Disabled items are reachable but can't be triggered. |
| Home / End | First or last item. |
| A–Z (typeahead) | Jumps to the next item starting with the typed characters (CDK typeahead). |
| Enter / Space | Triggers the item. Checkbox items toggle and stay open (keepOpen); radio items select and close; actions close the menu and focus returns to the trigger. |
| ArrowRight (Enter, Space) on a sub-trigger | Opens the submenu and focuses its first item. |
| ArrowLeft in a submenu | Closes the submenu and returns focus to its sub-trigger. ArrowRight in RTL. |
| Escape | Closes the current level. In a submenu, focus returns to its sub-trigger; at the top level, to the trigger. |
| Tab | Closes the whole menu and moves focus to the next element after the trigger. |

- Built on @angular/cdk/menu, which implements the WAI-ARIA menu pattern: roving focus, typeahead, submenu keys and focus return.
- Focus really moves to the highlighted item, so screen readers announce each item as you arrow. Focus also follows the mouse (brnMenuFocusOnHover), so there is only ever one highlight.
- Disabled items use aria-disabled, not the native attribute, so they stay discoverable by keyboard and screen reader (APG recommendation).
- Shortcut text is aria-hidden. Put aria-keyshortcuts on the item so assistive tech gets the real shortcut.
- The menu is labelled by its trigger (aria-labelledby), and each group by its label.
- The menu is non-modal: the page stays scrollable and clicking outside closes it.
- Forced-colors mode keeps a visible highlight outline and panel border.
- Animations use motion tokens, which become 0ms when the OS asks for reduced motion.

## Examples

### Account menu

Label, items with icons and shortcuts, a disabled item, a separator and a destructive item.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';

@Component({
  selector: 'dropdown-menu-basic-example',
  imports: [HlmButtonImports, HlmDropdownMenuImports, HlmIcon],
  template: `
    <button hlmBtn variant="secondary" [hlmDropdownMenuTrigger]="menu">
      My account <hlm-icon name="chevron-down" />
    </button>

    <ng-template #menu>
      <hlm-dropdown-menu>
        <hlm-dropdown-menu-group>
          <hlm-dropdown-menu-label>Signed in as Asha</hlm-dropdown-menu-label>
          <button hlmDropdownMenuItem aria-keyshortcuts="Shift+Meta+P">
            <hlm-icon name="user" /> Profile <hlm-dropdown-menu-shortcut>⇧⌘P</hlm-dropdown-menu-shortcut>
          </button>
          <button hlmDropdownMenuItem aria-keyshortcuts="Meta+,">
            <hlm-icon name="settings" /> Settings <hlm-dropdown-menu-shortcut>⌘,</hlm-dropdown-menu-shortcut>
          </button>
          <button hlmDropdownMenuItem disabled>
            <hlm-icon name="user" /> Billing (admins only)
          </button>
        </hlm-dropdown-menu-group>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem variant="destructive"><hlm-icon name="trash" /> Delete account</button>
        <button hlmDropdownMenuItem><hlm-icon name="log-out" /> Sign out</button>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class DropdownMenuBasicExample {}
```

### Checkbox items

Toggle visible columns. Checkbox items stay open after a toggle (keepOpen), so people can tick several.

```ts
import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';

type Column = 'status' | 'assignee' | 'priority' | 'sla';

// Checkbox items stay open after a toggle (keepOpen defaults to true), so people can tick several.
@Component({
  selector: 'dropdown-menu-checkbox-example',
  imports: [HlmButtonImports, HlmDropdownMenuImports, HlmIcon],
  template: `
    <button hlmBtn variant="secondary" [hlmDropdownMenuTrigger]="menu">Columns <hlm-icon name="chevron-down" /></button>

    <ng-template #menu>
      <hlm-dropdown-menu>
        <hlm-dropdown-menu-group>
          <hlm-dropdown-menu-label inset>Show columns</hlm-dropdown-menu-label>
          <button hlmDropdownMenuCheckbox [checked]="cols().status" (triggered)="toggle('status')">
            <hlm-dropdown-menu-checkbox-indicator /> Status
          </button>
          <button hlmDropdownMenuCheckbox [checked]="cols().assignee" (triggered)="toggle('assignee')">
            <hlm-dropdown-menu-checkbox-indicator /> Assignee
          </button>
          <button hlmDropdownMenuCheckbox [checked]="cols().priority" (triggered)="toggle('priority')">
            <hlm-dropdown-menu-checkbox-indicator /> Priority
          </button>
          <button hlmDropdownMenuCheckbox [checked]="cols().sla" disabled>
            <hlm-dropdown-menu-checkbox-indicator /> SLA (upgrade)
          </button>
        </hlm-dropdown-menu-group>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem inset (triggered)="reset()">Reset to default</button>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class DropdownMenuCheckboxExample {
  protected readonly cols = signal<Record<Column, boolean>>({ status: true, assignee: true, priority: false, sla: false });
  protected toggle(key: Column) { this.cols.update((c) => ({ ...c, [key]: !c[key] })); }
  protected reset() { this.cols.set({ status: true, assignee: true, priority: false, sla: false }); }
}
```

### Radio items

One choice from a set. The trigger shows the current value.

```ts
import { Component, computed, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';

@Component({
  selector: 'dropdown-menu-radio-example',
  imports: [HlmButtonImports, HlmDropdownMenuImports, HlmIcon],
  template: `
    <button hlmBtn variant="secondary" [hlmDropdownMenuTrigger]="menu">Sort: {{ label() }} <hlm-icon name="chevron-down" /></button>

    <ng-template #menu>
      <hlm-dropdown-menu>
        <hlm-dropdown-menu-group>
          <hlm-dropdown-menu-label inset>Sort tickets by</hlm-dropdown-menu-label>
          @for (option of options; track option.value) {
            <button hlmDropdownMenuRadio [checked]="sort() === option.value" (triggered)="sort.set(option.value)">
              <hlm-dropdown-menu-radio-indicator /> {{ option.label }}
            </button>
          }
        </hlm-dropdown-menu-group>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class DropdownMenuRadioExample {
  protected readonly options = [
    { value: 'newest', label: 'Newest first' },
    { value: 'oldest', label: 'Oldest first' },
    { value: 'priority', label: 'Priority' },
    { value: 'updated', label: 'Last updated' },
  ];
  protected readonly sort = signal('newest');
  protected readonly label = computed(() => this.options.find((o) => o.value === this.sort())?.label);
}
```

### Submenus and icon trigger

Row-actions pattern with two levels of submenus. Try ArrowRight and ArrowLeft.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';

// Each submenu is its own <ng-template>, opened by an item with [hlmDropdownMenuSubTrigger].
@Component({
  selector: 'dropdown-menu-submenu-example',
  imports: [HlmButtonImports, HlmDropdownMenuImports, HlmIcon],
  template: `
    <button hlmBtn iconOnly variant="ghost" aria-label="Ticket actions" [hlmDropdownMenuTrigger]="menu">
      <hlm-icon name="more" />
    </button>

    <ng-template #menu>
      <hlm-dropdown-menu>
        <button hlmDropdownMenuItem aria-keyshortcuts="Meta+D">
          <hlm-icon name="copy" /> Duplicate <hlm-dropdown-menu-shortcut>⌘D</hlm-dropdown-menu-shortcut>
        </button>
        <button hlmDropdownMenuItem inset [hlmDropdownMenuSubTrigger]="moveTo">
          Move to <hlm-dropdown-menu-item-sub-indicator />
        </button>
        <button hlmDropdownMenuItem inset [hlmDropdownMenuSubTrigger]="assignTo">
          Assign to <hlm-dropdown-menu-item-sub-indicator />
        </button>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem variant="destructive"><hlm-icon name="trash" /> Delete ticket</button>
      </hlm-dropdown-menu>
    </ng-template>

    <ng-template #moveTo>
      <hlm-dropdown-menu-sub>
        <button hlmDropdownMenuItem>Billing queue</button>
        <button hlmDropdownMenuItem>Technical support</button>
        <button hlmDropdownMenuItem [hlmDropdownMenuSubTrigger]="escalations">
          Escalations <hlm-dropdown-menu-item-sub-indicator />
        </button>
        <button hlmDropdownMenuItem disabled>Archive (closed tickets only)</button>
      </hlm-dropdown-menu-sub>
    </ng-template>

    <ng-template #escalations>
      <hlm-dropdown-menu-sub>
        <button hlmDropdownMenuItem>Tier 2</button>
        <button hlmDropdownMenuItem>Tier 3</button>
      </hlm-dropdown-menu-sub>
    </ng-template>

    <ng-template #assignTo>
      <hlm-dropdown-menu-sub>
        <button hlmDropdownMenuItem>Me</button>
        <button hlmDropdownMenuItem>Asha Rao</button>
        <button hlmDropdownMenuItem>Marco Diaz</button>
      </hlm-dropdown-menu-sub>
    </ng-template>
  `,
})
export class DropdownMenuSubmenuExample {}
```

### Events

React to (triggered) on items and to the trigger opening and closing.

```ts
import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';

// (triggered) fires on click, Enter or Space. The trigger emits opened/closed for analytics or state.
@Component({
  selector: 'dropdown-menu-events-example',
  imports: [HlmButtonImports, HlmDropdownMenuImports, HlmIcon],
  template: `
    <button hlmBtn variant="outline" align="end" [hlmDropdownMenuTrigger]="menu"
      (hlmDropdownMenuOpened)="open.set(true)" (hlmDropdownMenuClosed)="open.set(false)">
      Export <hlm-icon name="chevron-down" />
    </button>
    <span class="text-caption-md">Open: {{ open() }} · Last selected: {{ last() }}</span>

    <ng-template #menu>
      <hlm-dropdown-menu>
        <button hlmDropdownMenuItem (triggered)="last.set('CSV')">CSV</button>
        <button hlmDropdownMenuItem (triggered)="last.set('Excel')">Excel</button>
        <button hlmDropdownMenuItem (triggered)="last.set('PDF')">PDF</button>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class DropdownMenuEventsExample {
  protected readonly open = signal(false);
  protected readonly last = signal('nothing yet');
}
```

### Placement and collisions

side and align are preferences: the menu flips and shifts to stay in the viewport.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports, type MenuAlign, type MenuSide } from '@ds/helm/dropdown-menu';

// side and align are preferences. If there's no room, the menu flips to the other side or alignment.
// Scroll so a trigger sits near the bottom of the window, then open it.
@Component({
  selector: 'dropdown-menu-placement-example',
  imports: [HlmButtonImports, HlmDropdownMenuImports],
  template: `
    @for (p of placements; track $index) {
      <button hlmBtn variant="secondary" size="sm" [side]="p.side" [align]="p.align" [hlmDropdownMenuTrigger]="menu">
        {{ p.side }} · {{ p.align }}
      </button>
    }
    <ng-template #menu>
      <hlm-dropdown-menu>
        <button hlmDropdownMenuItem>Rename</button>
        <button hlmDropdownMenuItem>Duplicate</button>
        <button hlmDropdownMenuItem>Share</button>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class DropdownMenuPlacementExample {
  protected readonly placements: { side: MenuSide; align: MenuAlign }[] = [
    { side: 'bottom', align: 'start' },
    { side: 'bottom', align: 'end' },
    { side: 'top', align: 'center' },
    { side: 'right', align: 'start' },
  ];
}
```

## Tokens used

Collected from `src/helm/dropdown-menu/dropdown-menu.css` by the token lint (35 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.danger.ghost-active` · `color.background.danger.ghost-hover` · `color.background.neutral.ghost-hover` · `color.background.primary.ghost-active` · `color.background.primary.ghost-hover` · `color.background.surface.raised` · `color.border.neutral.subtle` · `color.foreground.danger.default` · `color.foreground.danger.default-active` · `color.foreground.danger.default-hover` · `color.foreground.neutral.default` · `color.foreground.neutral.disabled` · `color.foreground.neutral.subtle` · `color.foreground.primary.default` · `icon-size.md` · `icon-size.sm` · `motion.duration.100` · `motion.duration.150` · `motion.easing.enter` · `motion.easing.standard` · `opacity.100` · `radius.md` · `radius.sm` · `shadow.elevation.md` · `size.menu.min-width` · `space.inline.lg` · `space.inline.sm` · `space.inset.md` · `space.inset.sm` · `space.inset.xs` · `space.stack.xs` · `text.body.md` · `text.caption.md` · `text.label.sm`

## Notes for AI agents

- Compose: <button hlmBtn [hlmDropdownMenuTrigger]="menu"> + <ng-template #menu><hlm-dropdown-menu> … </hlm-dropdown-menu></ng-template>.
- Items are native buttons: <button hlmDropdownMenuItem (triggered)="…">. Never <div> or <a> without the directive.
- Use hlm-dropdown-menu-group with hlm-dropdown-menu-label for headings so groups get accessible names.
- Destructive items: variant="destructive", placed last after hlm-dropdown-menu-separator.
- Checkbox and radio items are controlled: bind [checked] and update your signal in (triggered). Add the matching indicator component inside.
- Submenus: an item with [hlmDropdownMenuSubTrigger]="tpl" and <hlm-dropdown-menu-item-sub-indicator />, and a separate <ng-template #tpl><hlm-dropdown-menu-sub>.
- Use inset on plain items and labels when some items in the same menu have icons or indicators.
- For form values use a Select, not a dropdown menu. For navigation use links.
