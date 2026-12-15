# Icon

GENERATED from `metadata/icon.json` and `preview/examples/icon/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Data display · **Status:** beta · **Version:** 0.1.0

Phosphor icons (MIT) as inline SVG. Six weights, five sizes bound to the icon-size tokens, painted with currentColor, decorative by default. Tree-shakable: only the icons you import are bundled.

```ts
import { HlmIconImports, phHouse } from '@ds/helm/icon';   // imports: [HlmIconImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Glyph | Inline SVG on a 256×256 grid, drawn with currentColor. One export per icon and weight, such as phHouse, phHouseFill. | `icon-size.*` |
| Wrapper | <hlm-icon> inline-flex box that sizes the glyph with font-size. | `icon-size.md` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `none (helm only)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/icon/` + `src/helm/icon/icon.css`. Class names and semantic tokens only.

Selector: `hlm-icon`

## API (inputs and outputs)

### hlm-icon

Renders one icon. Hidden from assistive tech unless label is set. Renders `hlm-icon`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `icon` | `IconDef \| null` | null | Imported icon constant, e.g. phHouse. Tree-shakable and needs no registration. Wins over name. |
| `name` | `string \| null` | null | Phosphor name, e.g. 'house'. The icon must be registered with registerIcons() or provideIcons(). |
| `weight` | `'thin' \| 'light' \| 'regular' \| 'bold' \| 'fill' \| 'duotone'` | 'regular' | Weight, used with name. Falls back to regular if that weight isn't registered. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| null` | null | Size from the icon-size tokens. Unset: inherits the surrounding font-size (1em). |
| `label` | `string` | '' | Accessible name. Sets role="img" and aria-label; without it the icon is aria-hidden. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `regular` | Default for navigation, actions and form chrome. | color: currentColor |
| `bold` | Small sizes and control chrome (chevrons, checks, close) that need to hold at 12–16px. | color: currentColor |
| `fill` | Selected or active state, and status icons in alerts and toasts. | color: currentColor |
| `thin / light` | Large decorative icons (xl and above) where regular looks heavy. | color: currentColor |
| `duotone` | Empty states and feature tiles. The back layer is 20% opacity of the same color. | color: currentColor |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `xs` | icon-size.xs (10px) | caption | icon-size.xs | Tiny indicators beside caption text. |
| `sm` | icon-size.sm (12px) | caption, badge | icon-size.sm | Badges, dense table cells, sort arrows. |
| `md` | icon-size.md (16px) | body | icon-size.md | Default beside body text, in buttons and menus. |
| `lg` | icon-size.lg (26px) | heading | icon-size.lg | Next to headings, avatars, standalone status. |
| `xl` | icon-size.xl (32px) | display | icon-size.xl | Empty states, feature tiles. |

## States

| State | Behaviour and tokens |
|---|---|
| static | Icons have no states of their own. They inherit color from the control they sit in (hover, disabled, selected) through currentColor. |

## Usage guidelines

**When to use**

- Reinforcing a label: a plus next to New ticket.
- Naming an action in a space-constrained control: icon-only buttons.
- Showing status next to text: info, success, warning, danger.
- Navigation and file or object types where the glyph is widely understood.

**When not to use**

- As the only label for an uncommon action: add text or a tooltip.
- Decoration that adds noise.
- Brand marks or illustrations: use real artwork.
- Conveying meaning by color alone.

**Do**

- Use regular by default, fill for selected, bold for small sizes.
- Size with the icon-size tokens or leave the size unset to match adjacent text.
- Give icon-only buttons an aria-label on the button, and keep the icon decorative.
- Color icons with semantic foreground tokens (color.foreground.neutral.subtle, color.foreground.danger.default), never hex.

**Don't**

- Mix weights in one toolbar or menu.
- Scale an icon with width/height: change the size token.
- Put label on an icon that already sits next to visible text with the same meaning.
- Import the whole catalog in an app.

## Content guidelines

- Icon name in code is the Phosphor name in kebab-case: caret-down, not chevron-down.
- aria-label on the control describes the action (Delete ticket), not the glyph (trash can).
- label on a standalone icon describes the meaning (Solved), not the picture.

## Accessibility

Decorative icons: aria-hidden="true". With label: role="img" and aria-label.

| Keys | Action |
|---|---|
| — | Not focusable. Focus belongs to the button or link that holds the icon. |

- Icon-only buttons need an accessible name (hlmBtn warns in dev mode).
- Icon color must reach 3:1 against its background when it conveys meaning (WCAG 1.4.11). Use the *-default foreground tokens, which are checked.
- Status icons are always paired with text or a label: color and shape alone are not enough.
- Icons follow forced-colors mode because they paint with currentColor.

## Examples

### Weights

The six Phosphor weights, imported as constants.

```ts
import { Component } from '@angular/core';
import { HlmIcon, phHouseThin, phHouseLight, phHouse, phHouseBold, phHouseFill, phHouseDuotone } from '@ds/helm/icon';

// Import the constants you use: bundlers drop every icon you don't import, so the bundle stays small.
// Regular is the default. Use fill for the selected or active state, bold for small sizes that need weight.
@Component({
  selector: 'icon-weights-example',
  imports: [HlmIcon],
  styles: `.row { display: flex; gap: var(--space-inline-xl); align-items: flex-end; flex-wrap: wrap; } figure { margin: 0; display: grid; justify-items: center; gap: var(--space-stack-xs); } figcaption { font: var(--text-caption-md); color: var(--color-foreground-neutral-subtle); }`,
  template: `
    <div class="row">
      <figure><hlm-icon size="xl" [icon]="thin" /><figcaption>thin</figcaption></figure>
      <figure><hlm-icon size="xl" [icon]="light" /><figcaption>light</figcaption></figure>
      <figure><hlm-icon size="xl" [icon]="regular" /><figcaption>regular</figcaption></figure>
      <figure><hlm-icon size="xl" [icon]="bold" /><figcaption>bold</figcaption></figure>
      <figure><hlm-icon size="xl" [icon]="fill" /><figcaption>fill</figcaption></figure>
      <figure><hlm-icon size="xl" [icon]="duotone" /><figcaption>duotone</figcaption></figure>
    </div>
  `,
})
export class IconWeightsExample {
  protected readonly thin = phHouseThin;
  protected readonly light = phHouseLight;
  protected readonly regular = phHouse;
  protected readonly bold = phHouseBold;
  protected readonly fill = phHouseFill;
  protected readonly duotone = phHouseDuotone;
}
```

### Sizes

xs to xl from the icon-size tokens, and inheriting text size.

```ts
import { Component } from '@angular/core';
import { HlmIcon, phStar } from '@ds/helm/icon';

// size maps to the icon-size tokens: xs 10px, sm 12px, md 16px, lg 26px, xl 32px. With no size the icon
// takes the surrounding font-size (1em), so it stays in step with the text next to it.
@Component({
  selector: 'icon-sizes-example',
  imports: [HlmIcon],
  styles: `.row { display: flex; gap: var(--space-inline-lg); align-items: center; flex-wrap: wrap; } p { margin: 0; font: var(--text-body-md); display: inline-flex; gap: var(--space-inline-xs); align-items: center; }`,
  template: `
    <div class="row">
      <hlm-icon size="xs" [icon]="star" />
      <hlm-icon size="sm" [icon]="star" />
      <hlm-icon size="md" [icon]="star" />
      <hlm-icon size="lg" [icon]="star" />
      <hlm-icon size="xl" [icon]="star" />
      <p><hlm-icon [icon]="star" /> Inherits the 16px body text</p>
    </div>
  `,
})
export class IconSizesExample {
  protected readonly star = phStar;
}
```

### Decorative and informative

Icon-only button, button with text, and icons with a label.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon, phCheckCircleFill, phTrash, phWarningFill } from '@ds/helm/icon';

// Decorative icons (the default) are hidden from screen readers: the text or aria-label next to them is the name.
// An icon that carries meaning on its own gets label, which turns it into role="img" with that name.
// Color: icons paint with currentColor, so set color from a semantic token on the icon or its parent.
@Component({
  selector: 'icon-accessibility-example',
  imports: [HlmIcon, HlmButtonImports],
  styles: `.row { display: flex; gap: var(--space-inline-lg); align-items: center; flex-wrap: wrap; } .ok { color: var(--color-foreground-success-default); } .warn { color: var(--color-foreground-warning-default); }`,
  template: `
    <div class="row">
      <button hlmBtn iconOnly variant="secondary" aria-label="Delete ticket"><hlm-icon [icon]="trash" /></button>
      <button hlmBtn variant="secondary"><hlm-icon [icon]="trash" /> Delete ticket</button>
      <hlm-icon class="ok" size="lg" [icon]="ok" label="Solved" />
      <hlm-icon class="warn" size="lg" [icon]="warn" label="Needs attention" />
    </div>
  `,
})
export class IconAccessibilityExample {
  protected readonly trash = phTrash;
  protected readonly ok = phCheckCircleFill;
  protected readonly warn = phWarningFill;
}
```

### By name

Register icons once, then use name and weight.

```ts
import { Component } from '@angular/core';
import { HlmIcon, registerIcons, phHouse, phHouseFill, phGear } from '@ds/helm/icon';

// By name: register what you use once (or provideIcons(...) in app config), then use name and weight.
// Only the registered constants are bundled. Icons that aren't registered render nothing and warn in dev mode.
registerIcons(phHouse, phHouseFill, phGear);

@Component({
  selector: 'icon-by-name-example',
  imports: [HlmIcon],
  styles: `.row { display: flex; gap: var(--space-inline-lg); align-items: center; font-size: var(--icon-size-lg); }`,
  template: `
    <div class="row">
      <hlm-icon name="house" />
      <hlm-icon name="house" weight="fill" />
      <hlm-icon name="gear" />
    </div>
  `,
})
export class IconByNameExample {}
```

## Tokens used

Collected from `src/helm/icon/icon.css` by the token lint (5 tokens, all semantic or from categories without a semantic layer):

`icon-size.lg` · `icon-size.md` · `icon-size.sm` · `icon-size.xl` · `icon-size.xs`

## Notes for AI agents

- Prefer <hlm-icon [icon]="phHouse" /> with the imported constant; use name="house" only after registerIcons()/provideIcons().
- Names are Phosphor names (caret-down, gear, dots-three, sign-out), not chevron-down or settings.
- Add an icon: add its name to src/helm/icon/icon-set.json, run npm run build, import phName / phNameFill / phNameBold.
- Icon-only buttons: <button hlmBtn iconOnly aria-label="…"><hlm-icon [icon]="phTrash" /></button>.
- Never set icon colors with hex or palette tokens; use color.foreground.* semantic tokens or inherit.
- Never import catalog.generated.ts in an app: it bundles every icon.
