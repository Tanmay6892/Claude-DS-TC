# Accordion

GENERATED from `metadata/accordion.json` and `preview/examples/accordion/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Navigation · **Status:** beta · **Version:** 0.1.0

A stack of headings that each show or hide a section of content. Single or multiple open, two looks, and the WAI-ARIA accordion pattern: buttons in headings with aria-expanded, regions, and arrow keys between headers.

```ts
import { HlmAccordionImports } from '@ds/helm/accordion';   // imports: [HlmAccordionImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Item | Heading plus content; divided by hairlines or inside one bordered box. | `color.border.neutral.subtle`, `color.border.neutral.default`, `radius.md` |
| Trigger | Full-width button inside a heading, at least 48px high, with a chevron. | `size.control.lg`, `text.label.md`, `color.background.neutral.ghost-hover`, `icon-size.md` |
| Content | Body text; height animates open and closed. | `text.body.md`, `space.inset.md`, `motion.duration.200` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/accordion/brn-accordion.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/accordion/` + `src/helm/accordion/accordion.css`. Class names and semantic tokens only.

Selector: `hlm-accordion`

## API (inputs and outputs)

### hlm-accordion

The group. Handles single/multiple and arrow keys. Renders `div-like (hosts BrnAccordion)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `'single' \| 'multiple'` | 'single' | single: one open at a time. multiple: any number. |
| `collapsible` | `boolean` | true | single only: the open item can close so none is open. |
| `value / (valueChange)` | `string[]` | [] | Open item values. Two-way: [(value)]. |
| `variant` | `'divided' \| 'contained'` | 'divided' | divided: hairlines between items. contained: one bordered box. |

### hlm-accordion-item

One section. Renders `div-like`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | required | Identifies the item in the accordion's value. |
| `disabled` | `boolean` | false | Can't be toggled; still focusable (aria-disabled) and skipped by arrow keys. |

### [hlmAccordionHeading]

The heading around the trigger. Pick the level that fits the page outline. Renders `h2–h6`.

_No props beyond standard HTML attributes._

### button[hlmAccordionTrigger]

The header button: aria-expanded, aria-controls and a chevron. Renders `button`.

_No props beyond standard HTML attributes._

### hlm-accordion-content

The panel: role="region" labelled by the header, inert while closed. Renders `div-like`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `region` | `boolean` | true | role="region". Turn off when there are more than about six panels (APG). |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `divided` | Default. FAQs and page sections: hairlines between items, no box. | divider: color.border.neutral.subtle |
| `contained` | Settings panels and side bars: one bordered box with inner padding. | border: color.border.neutral.default; divider: color.border.neutral.subtle |

## States

| State | Behaviour and tokens |
|---|---|
| rest | Transparent trigger, chevron down. |
| hover | color.background.neutral.ghost-hover on the trigger. |
| focus-visible | Inset focus ring (focus.ring.width, border.primary.emphasis). |
| active | color.background.neutral.ghost-active while pressed. |
| expanded | aria-expanded="true", chevron rotates 180°, content grows over motion.duration.200 (0 with reduced motion). |
| disabled | aria-disabled: neutral.disabled text, not toggleable, still focusable. |

## Usage guidelines

**When to use**

- Long pages where people need only some sections: FAQs, settings, help.
- Progressive disclosure of secondary details.
- Side panels with several groups of controls.

**When not to use**

- Content people need to compare across sections at once: show it all.
- Switching between views of the same thing: use Tabs.
- A single show/hide: a disclosure button is enough.
- Critical information that must not be missed.

**Do**

- Write headers that say what is inside.
- Open the most useful item by default when it helps.
- Use the heading level that fits the outline (h2–h6).

**Don't**

- Nest accordions.
- Put interactive controls inside the header button.
- Hide the only path to a required step in a collapsed item.

## Content guidelines

- Headers in sentence case, as a question for FAQs or a noun for sections: Notifications.
- Keep each header to one line.
- Badges in a header are fine (they are text); buttons are not.

## Accessibility

Each header is a button inside a heading, with aria-expanded and aria-controls. Each panel is role='region' with aria-labelledby (optional for long lists). Closed panels are inert.

| Keys | Action |
|---|---|
| Enter / Space | Toggle the focused section. |
| ArrowDown / ArrowUp | Next or previous header (wraps). |
| Home / End | First or last header. |
| Tab | Moves through headers and into open content in page order. |

- Disabled items use aria-disabled, so they stay discoverable and are skipped by arrow keys.
- Closed content is inert: out of the tab order and the accessibility tree, but kept in the DOM so its height can animate.
- The chevron is decorative (aria-hidden); state comes from aria-expanded.

## Examples

### Single

An FAQ with one item open at a time.

```ts
import { Component, signal } from '@angular/core';
import { HlmAccordionImports } from '@ds/helm/accordion';

// type="single": opening one closes the others; collapsible (default) lets the open one close too.
// Each header is a button inside a heading. ArrowUp/ArrowDown move between headers, Home/End jump.
@Component({
  selector: 'accordion-basic-example',
  imports: [HlmAccordionImports],
  styles: `:host { display: block; width: 100%; max-width: 560px; } p { margin: 0; }`,
  template: `
    <hlm-accordion [(value)]="open">
      <hlm-accordion-item value="sla">
        <h3 hlmAccordionHeading><button hlmAccordionTrigger>How are SLA targets calculated?</button></h3>
        <hlm-accordion-content><p>From the time a ticket is created to the first public reply, in business hours for the ticket's schedule.</p></hlm-accordion-content>
      </hlm-accordion-item>
      <hlm-accordion-item value="merge">
        <h3 hlmAccordionHeading><button hlmAccordionTrigger>What happens when I merge two tickets?</button></h3>
        <hlm-accordion-content><p>The source ticket is closed and its comments are copied to the target as a private note.</p></hlm-accordion-content>
      </hlm-accordion-item>
      <hlm-accordion-item value="export">
        <h3 hlmAccordionHeading><button hlmAccordionTrigger>Can I export tickets to CSV?</button></h3>
        <hlm-accordion-content><p>Yes. Admins can export any view from its menu. Exports over 10,000 rows are emailed.</p></hlm-accordion-content>
      </hlm-accordion-item>
    </hlm-accordion>
    <p class="text-caption-md" style="margin-top: var(--space-stack-sm)">Open: {{ open().join(', ') || 'none' }}</p>
  `,
})
export class AccordionBasicExample {
  protected readonly open = signal<string[]>(['sla']);
}
```

### Multiple, contained

Settings sections that open independently, with a disabled item.

```ts
import { Component, signal } from '@angular/core';
import { HlmAccordionImports } from '@ds/helm/accordion';
import { HlmBadgeImports } from '@ds/helm/badge';

// type="multiple" in the contained look: settings sections that people compare side by side.
// A disabled item stays focusable (aria-disabled) so its existence is still announced.
@Component({
  selector: 'accordion-multiple-example',
  imports: [HlmAccordionImports, HlmBadgeImports],
  styles: `:host { display: block; width: 100%; max-width: 560px; } p { margin: 0; }`,
  template: `
    <hlm-accordion type="multiple" variant="contained" [(value)]="open">
      <hlm-accordion-item value="notifications">
        <h3 hlmAccordionHeading><button hlmAccordionTrigger>Notifications</button></h3>
        <hlm-accordion-content><p>Email me when a ticket is assigned to me or a requester replies.</p></hlm-accordion-content>
      </hlm-accordion-item>
      <hlm-accordion-item value="signature">
        <h3 hlmAccordionHeading><button hlmAccordionTrigger>Signature</button></h3>
        <hlm-accordion-content><p>Asha Rao · Support lead, Acme Retail</p></hlm-accordion-content>
      </hlm-accordion-item>
      <hlm-accordion-item value="sso" disabled>
        <h3 hlmAccordionHeading><button hlmAccordionTrigger>Single sign-on <span hlmBadge size="sm">Enterprise</span></button></h3>
        <hlm-accordion-content><p>Available on the Enterprise plan.</p></hlm-accordion-content>
      </hlm-accordion-item>
    </hlm-accordion>
  `,
})
export class AccordionMultipleExample {
  protected readonly open = signal<string[]>(['notifications', 'signature']);
}
```

## Tokens used

Collected from `src/helm/accordion/accordion.css` by the token lint (23 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.neutral.ghost-active` · `color.background.neutral.ghost-hover` · `color.border.neutral.default` · `color.border.neutral.subtle` · `color.border.primary.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.disabled` · `color.foreground.neutral.subtle` · `focus.ring.width` · `icon-size.md` · `motion.duration.100` · `motion.duration.200` · `motion.easing.standard` · `radius.md` · `radius.sm` · `size.control.lg` · `space.inline.md` · `space.inset.md` · `space.inset.sm` · `space.inset.xs` · `text.body.md` · `text.label.md`

## Notes for AI agents

- <hlm-accordion-item value="x"><h3 hlmAccordionHeading><button hlmAccordionTrigger>…</button></h3><hlm-accordion-content>…</hlm-accordion-content></hlm-accordion-item>.
- value is always an array: [(value)]="open" with open = signal<string[]>([]).
- type="multiple" for settings; single (default) for FAQs.
- Set region=false on hlm-accordion-content when there are more than six items.
- Never nest accordions or put buttons in the trigger.
