# Avatar

GENERATED from `metadata/avatar.json` and `preview/examples/avatar/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Data display · **Status:** beta · **Version:** 0.1.0

A picture of a person, team or organization, with initials or an icon when there is no image or it fails to load. Five sizes, circle or square, an optional presence status, and a stacked group with a +N overflow.

```ts
import { HlmAvatarImports } from '@ds/helm/avatar';   // imports: [HlmAvatarImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Container | Circle or square, 24 to 64px. | `size.avatar.*`, `radius.full`, `radius.md`, `color.background.neutral.muted` |
| Image | Cover-fit photo; fades in once loaded. | `motion.duration.150` |
| Fallback | Initials (one at xs) or projected content such as an icon. | `color.foreground.neutral.default`, `text.label.md`, `text.label.sm`, `text.heading.md`, `text.heading.lg` |
| Status | Presence dot on the bottom-end corner with a ring in the page color. | `color.background.success.emphasis`, `color.background.warning.emphasis`, `color.background.danger.emphasis`, `color.background.neutral.emphasis`, `color.background.surface.default` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/avatar/brn-avatar.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/avatar/` + `src/helm/avatar/avatar.css`. Class names and semantic tokens only.

Selector: `hlm-avatar`

## API (inputs and outputs)

### hlm-avatar

One avatar. Project content (an icon) to replace the initials fallback. Renders `span-like (role="img")`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | required | Person or team name. The accessible name and the source of the initials. |
| `src` | `string \| null` | — | Image URL. Initials show while it loads and if it fails. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | 'md' | 24, 32, 40, 48 or 64px (size.avatar.*). |
| `shape` | `'circle' \| 'square'` | 'circle' | circle for people; square for teams, organizations and bots. |
| `status` | `'online' \| 'away' \| 'busy' \| 'offline'` | — | Presence dot, added to the accessible name. |
| `statusLabel` | `string` | — | Overrides the status word in the accessible name (translations). |
| `decorative` | `boolean` | false | aria-hidden, for avatars next to a visible name. |

### hlm-avatar-group

Overlapping stack of avatars with a +N chip. Renders `div-like (role="group")`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `max` | `number` | 0 | Show at most this many, then +N. 0 shows all. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | — | Size for every avatar in the group. |
| `overflowLabel` | `string` | '{n} more' | Accessible name of the +N chip; {n} is the count. |
| `aria-label` | `string` | — | Required: who these people are, such as Assignees. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `circle` | People. | shape: radius.full |
| `square` | Teams, organizations, bots and apps. | shape: radius.md (radius.lg at lg and xl) |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `xs` | size.avatar.xs (24px) | text.label.sm, 1 initial | icon-size.md | Dense lists, table cells, stacked groups. |
| `sm` | size.avatar.sm (32px) | text.label.sm | icon-size.md | Comments, menus, compact headers. |
| `md` | size.avatar.md (40px) | text.label.md | icon-size.md | Default: lists and cards. |
| `lg` | size.avatar.lg (48px) | text.heading.md | icon-size.lg | Profile headers, account menus. |
| `xl` | size.avatar.xl (64px) | text.heading.lg | icon-size.lg | Profile pages. |

## States

| State | Behaviour and tokens |
|---|---|
| loading | Initials show; the image is transparent until it loads (data-image="loading"). |
| loaded | The image fades in over motion.duration.150; the fallback is removed. |
| error / no image | Initials (or projected content) on neutral.muted. No broken-image icon ever shows. |

## Usage guidelines

**When to use**

- Showing who did something or who something belongs to: requester, assignee, author.
- Lists of people where faces or initials help scanning.
- Showing presence (online, away) next to a person.

**When not to use**

- Decoration without a person or team behind it.
- As the only way to identify someone in a dense table; show the name too.

**Do**

- Always pass name, even with an image.
- Use one size per list.
- Mark avatars decorative when the name is printed next to them.

**Don't**

- Use color alone for status; the status word is in the accessible name, and pair it with text where it matters.
- Make an avatar clickable on its own; wrap it in a button or link with a name.
- Mix circle and square for the same kind of thing.

## Content guidelines

- Initials come from the first and last words of name: Asha Rao → AR.
- Group labels name the relationship: Assignees, Followers, Viewing now.
- Status words: Online, Away, Busy, Offline.

## Accessibility

role='img' named by name and status ('Asha Rao, online'). Image, initials and dot are hidden from assistive tech. Groups are role='group' with an aria-label; the +N chip is role='img' named '2 more'.

| Keys | Action |
|---|---|
| — | Not focusable. Put interactive avatars inside a button or link. |

- decorative removes it from the accessibility tree when the name is already visible.
- Initials on neutral.muted pass AA: 10.82:1 light, 9.45:1 dark.
- Status dots have a ring in the page color so they read on any photo, and pass 3:1 against the surface.

## Examples

### Image and fallbacks

Photo, initials, a failed image falling back to initials, an icon for a team, and the square shape.

```ts
import { Component } from '@angular/core';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmIcon } from '@ds/helm/icon';

// Image, initials fallback (no image, or the image failed), an icon fallback for teams, and both shapes.
// Every avatar is one image to screen readers, named by name.
@Component({
  selector: 'avatar-basic-example',
  imports: [HlmAvatarImports, HlmIcon],
  styles: `.row { display: flex; gap: var(--space-inline-md); align-items: center; flex-wrap: wrap; }`,
  template: `
    <div class="row">
      <hlm-avatar name="Asha Rao" [src]="photo" />
      <hlm-avatar name="Ravi Menon" />
      <hlm-avatar name="Mei Tan" src="data:image/gif;base64," />
      <hlm-avatar name="Billing team" shape="square"><hlm-icon name="user" /></hlm-avatar>
      <hlm-avatar name="Acme Retail" shape="square" />
    </div>
  `,
})
export class AvatarBasicExample {
  // A tiny inline picture so the example works offline. Use real photo URLs in your app.
  protected readonly photo = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#cce0f1"/><circle cx="20" cy="16" r="7" fill="#1f73b7"/><path d="M6 40c2-9 8-13 14-13s12 4 14 13z" fill="#1f73b7"/></svg>');
}
```

### Sizes and status

xs to xl, and the four presence statuses.

```ts
import { Component } from '@angular/core';
import { HlmAvatarImports } from '@ds/helm/avatar';

// Five sizes from size.avatar.*: xs 24, sm 32, md 40 (default), lg 48, xl 64. xs shows one initial.
// Presence status adds a dot and is part of the accessible name ("Asha Rao, online").
@Component({
  selector: 'avatar-sizes-example',
  imports: [HlmAvatarImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); } .row { display: flex; gap: var(--space-inline-md); align-items: center; flex-wrap: wrap; }`,
  template: `
    <div class="col">
      <div class="row">
        <hlm-avatar name="Asha Rao" size="xs" />
        <hlm-avatar name="Asha Rao" size="sm" />
        <hlm-avatar name="Asha Rao" size="md" />
        <hlm-avatar name="Asha Rao" size="lg" />
        <hlm-avatar name="Asha Rao" size="xl" />
      </div>
      <div class="row">
        <hlm-avatar name="Asha Rao" status="online" />
        <hlm-avatar name="Ravi Menon" status="away" />
        <hlm-avatar name="Mei Tan" status="busy" />
        <hlm-avatar name="Tom Silva" status="offline" />
        <hlm-avatar name="Support bot" shape="square" status="online" size="lg" />
      </div>
    </div>
  `,
})
export class AvatarSizesExample {}
```

### Group

A stacked group with +N overflow, and a decorative avatar next to a name.

```ts
import { Component } from '@angular/core';
import { HlmAvatarImports } from '@ds/helm/avatar';

// A stacked group with max="3": the rest collapse into "+2", which is named "2 more". The group is
// role="group" and needs an aria-label that says who these people are. Next to a visible name, mark the
// avatar decorative so the name isn't read twice.
@Component({
  selector: 'avatar-group-example',
  imports: [HlmAvatarImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); } .person { display: flex; align-items: center; gap: var(--space-inline-sm); }`,
  template: `
    <div class="col">
      <hlm-avatar-group aria-label="Assignees" [max]="3" size="sm">
        <hlm-avatar name="Asha Rao" />
        <hlm-avatar name="Ravi Menon" />
        <hlm-avatar name="Mei Tan" />
        <hlm-avatar name="Tom Silva" />
        <hlm-avatar name="Lena Fischer" />
      </hlm-avatar-group>
      <span class="person"><hlm-avatar name="Asha Rao" size="sm" decorative status="online" /> Asha Rao</span>
    </div>
  `,
})
export class AvatarGroupExample {}
```

## Tokens used

Collected from `src/helm/avatar/avatar.css` by the token lint (27 tokens, all semantic or from categories without a semantic layer):

`border-width.md` · `border-width.sm` · `color.background.danger.emphasis` · `color.background.neutral.emphasis` · `color.background.neutral.muted` · `color.background.success.emphasis` · `color.background.surface.default` · `color.background.surface.subtle` · `color.background.warning.emphasis` · `color.border.neutral.default` · `color.foreground.neutral.default` · `icon-size.lg` · `icon-size.md` · `motion.duration.150` · `motion.easing.standard` · `radius.full` · `radius.lg` · `radius.md` · `size.avatar.lg` · `size.avatar.md` · `size.avatar.sm` · `size.avatar.xl` · `size.avatar.xs` · `text.heading.lg` · `text.heading.md` · `text.label.md` · `text.label.sm`

## Notes for AI agents

- <hlm-avatar name="Asha Rao" src="…" />; name is required even with an image.
- shape="square" for teams, organizations and bots.
- Add decorative when the name is shown next to the avatar.
- <hlm-avatar-group aria-label="Assignees" [max]="3" size="sm"> for stacks.
- Never make hlm-avatar itself clickable.
