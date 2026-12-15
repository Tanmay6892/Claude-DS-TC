# Timeline

GENERATED from `metadata/timeline.json` and `preview/examples/timeline/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Data display · **Status:** beta · **Version:** 0.1.0

A vertical list of events in time order, for activity, history and audit trails: a marker per event (icon or dot, tinted by intent), a connecting line, title, description and time.

```ts
import { HlmTimelineImports } from '@ds/helm/timeline';   // imports: [HlmTimelineImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Marker | 32px circle with an icon or a dot. | `size.avatar.sm`, `icon-size.sm`, `color.background.*.subtle` |
| Line | Hairline joining markers. | `color.border.neutral.subtle`, `border-width.sm` |
| Title, description, time | Text of the event. | `text.body.md`, `text.body.sm`, `text.caption.md` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `none (helm only)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/timeline/` + `src/helm/timeline/timeline.css`. Class names and semantic tokens only.

Selector: `ol[hlmTimeline] and parts`

## API (inputs and outputs)

### ol[hlmTimeline]

Root. Name it with aria-label. Renders `ol`.

_No props beyond standard HTML attributes._

### li[hlmTimelineItem]

One event. Renders `li`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `icon` | `IconDef \| null` | null | Marker icon; a dot when unset. |
| `variant` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` | 'neutral' | Marker tint. |

### [hlmTimelineTitle], [hlmTimelineDescription], time[hlmTimelineTime]

Event text. Time always has a datetime attribute. Renders `p, time`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `neutral` | Routine events: sign-ins, edits. | marker: color.background.surface.subtle |
| `info / success / warning / danger` | Changes worth noticing: role changes, joined, failures, deactivation. | marker: color.background.*.subtle; icon: color.foreground.*.default |

## States

| State | Behaviour and tokens |
|---|---|
| static | No interactive states; links inside work as usual. |

## Usage guidelines

**When to use**

- Activity and history of a record.
- Audit logs.

**When not to use**

- Steps of a process the user is going through: use a stepper.
- Data to sort or compare: use a Table.

**Do**

- Newest first.
- Say who did it when it was someone else.
- Paginate or cap long histories.

**Don't**

- Don't rely on the marker color; the title says what happened.

## Content guidelines

- Titles in past tense: Role changed to Manager.
- Relative times for recent events, absolute dates for older ones.

## Accessibility

Ordered list of events.

| Keys | Action |
|---|---|
| — | Not focusable; links inside are. |

- Markers are decorative.
- Use <time datetime> so dates are machine-readable.

## Examples

### Activity

Icons, intents and times.

```ts
import { Component } from '@angular/core';
import { phKey, phSignIn, phUserGear, phUserPlus } from '@ds/helm/icon';
import { HlmTimelineImports } from '@ds/helm/timeline';

// An activity history. Each event has a marker (icon or dot, tinted by variant), a title, an optional
// description and a <time> with a machine-readable datetime.
@Component({
  selector: 'timeline-basic-example',
  imports: [HlmTimelineImports],
  styles: `:host { display: block; width: 100%; max-width: calc(var(--size-search-width) * 1.5); }`,
  template: `
    <ol hlmTimeline aria-label="Recent activity">
      <li hlmTimelineItem [icon]="i.signIn">
        <p hlmTimelineTitle>Signed in from Chrome on macOS</p>
        <p hlmTimelineDescription>Bengaluru, India</p>
        <time hlmTimelineTime datetime="2026-12-15T09:12">Today, 09:12</time>
      </li>
      <li hlmTimelineItem [icon]="i.role" variant="info">
        <p hlmTimelineTitle>Role changed to Manager</p>
        <p hlmTimelineDescription>From Member · by Riya Kapoor</p>
        <time hlmTimelineTime datetime="2026-12-10T16:40">10 Dec 2026, 16:40</time>
      </li>
      <li hlmTimelineItem [icon]="i.mfa" variant="success">
        <p hlmTimelineTitle>Turned on two-factor authentication</p>
        <time hlmTimelineTime datetime="2026-11-02T11:05">2 Nov 2026, 11:05</time>
      </li>
      <li hlmTimelineItem [icon]="i.joined" variant="success">
        <p hlmTimelineTitle>Joined Lumen Labs</p>
        <time hlmTimelineTime datetime="2026-11-02T10:58">2 Nov 2026, 10:58</time>
      </li>
      <li hlmTimelineItem>
        <p hlmTimelineTitle>Invitation sent</p>
        <time hlmTimelineTime datetime="2026-11-01T18:20">1 Nov 2026, 18:20</time>
      </li>
    </ol>
  `,
})
export class TimelineBasicExample {
  protected readonly i = { signIn: phSignIn, role: phUserGear, mfa: phKey, joined: phUserPlus };
}
```

## Tokens used

Collected from `src/helm/timeline/timeline.css` by the token lint (23 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.danger.subtle` · `color.background.info.subtle` · `color.background.success.subtle` · `color.background.surface.subtle` · `color.background.warning.subtle` · `color.border.neutral.subtle` · `color.foreground.danger.default` · `color.foreground.info.default` · `color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `color.foreground.success.default` · `color.foreground.warning.default` · `icon-size.sm` · `radius.full` · `size.avatar.sm` · `space.inline.md` · `space.inset.xs` · `space.stack.lg` · `space.stack.xs` · `text.body.md` · `text.body.sm` · `text.caption.md`

## Notes for AI agents

- <ol hlmTimeline aria-label="Activity"><li hlmTimelineItem [icon]="phSignIn"><p hlmTimelineTitle>…</p><time hlmTimelineTime datetime="…">…</time></li></ol>.
- variant="danger" only for destructive or failed events.
