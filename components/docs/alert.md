# Alert

GENERATED from `metadata/alert.json` and `preview/examples/alert/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Feedback · **Status:** beta · **Version:** 0.1.0

An inline message about the page or a section: a status, a risk or a result that stays visible until the situation changes. Five intents, an optional title, actions and dismiss, and a live-region role that matches how urgent the message is.

```ts
import { HlmAlertImports } from '@ds/helm/alert';   // imports: [HlmAlertImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Container | Tinted surface with a matching border. Never color alone: the icon and the words carry the intent. | `color.background.*.subtle`, `color.border.*.subtle`, `radius.md`, `space.inset.md` |
| Icon | One per intent (info, success, warning, danger, bell for neutral). Decorative: aria-hidden. | `color.foreground.*.default`, `icon-size.md` |
| Title | Optional. One line that says what happened. Your choice of heading level. | `text.label.md`, `color.foreground.*.emphasis` |
| Description | What it means and what to do. | `text.body.md`, `color.foreground.neutral.default` |
| Actions | Optional, at most two small buttons or a link. | `space.inline.sm` |
| Dismiss | Optional ghost icon button with an aria-label. | `size.control.sm` |

## Architecture

Angular 22 (standalone, signals). Two layers, the same split as Spartan UI:

- **Brain (headless):** `none (helm only, like Spartan: no behaviour beyond dismiss)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/alert/` + `src/helm/alert/alert.css`. Class names and semantic tokens only.

Selector: `hlm-alert, [hlmAlertTitle], [hlmAlertDescription], [hlmAlertActions]`

## API (inputs and outputs)

### hlm-alert

The alert. Content is projected: title, description, actions. Renders `hlm-alert (block, role from the role input)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | 'info' | Intent: colors and default icon. |
| `role` | `'auto' \| 'status' \| 'alert' \| 'none'` | 'auto' | auto: danger gets role=alert (assertive), others role=status (polite). Use 'none' for alerts that are part of the page on load. |
| `icon` | `IconDef \| false` | variant icon | Another icon constant (e.g. phLightning), or false for none. |
| `dismissible` | `boolean` | false | Shows an X button. The alert hides itself on press. |
| `dismissLabel` | `string` | 'Dismiss' | Accessible name of the X. Make it specific when several alerts can be dismissed: Dismiss trial reminder. |
| `(dismissed)` | `output: void` | — | Fires after the X is pressed. Move focus somewhere sensible and remember the choice if it should stay dismissed. |
| `reset()` | `method` | — | Shows a dismissed alert again (exportAs hlmAlert). |

### [hlmAlertTitle]

Title text in the intent's emphasis color. Renders `h2–h6 or p`.

_No props beyond standard HTML attributes._

### [hlmAlertDescription]

Body text. Renders `p or div`.

_No props beyond standard HTML attributes._

### [hlmAlertActions]

Row for one or two related actions (hlmBtn size sm). Renders `div`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `info` | Neutral facts the user should know: maintenance, a changed setting, a tip that matters. | background: color.background.info.subtle; border: color.border.info.subtle; icon: color.foreground.info.default; title: color.foreground.info.emphasis |
| `success` | Something is set up or working, and that is worth keeping visible. | background: color.background.success.subtle; border: color.border.success.subtle; icon: color.foreground.success.default; title: color.foreground.success.emphasis |
| `warning` | Something will go wrong unless the user acts: trial ending, quota nearly used. | background: color.background.warning.subtle; border: color.border.warning.subtle; icon: color.foreground.warning.default; title: color.foreground.warning.emphasis |
| `danger` | Something failed or is broken now: a disconnected channel, a failed save. | background: color.background.danger.subtle; border: color.border.danger.subtle; icon: color.foreground.danger.default; title: color.foreground.danger.emphasis |
| `neutral` | Context without judgement: read-only mode, an archived item. | background: color.background.surface.subtle; border: color.border.neutral.subtle; icon: color.foreground.neutral.subtle; title: color.foreground.neutral.default |

## States

| State | Behaviour and tokens |
|---|---|
| default | Visible, static. |
| with actions | Actions row under the text, small buttons. |
| dismissible | X button at the end; the alert hides itself and emits (dismissed). |
| dismissed | hidden attribute set; reset() shows it again. |

## Usage guidelines

**When to use**

- A condition that affects the page or section and lasts: a trial ending, a broken integration, read-only mode.
- A form-level error after submit that isn't tied to one field (Couldn't save. Try again.).
- Alert: persistent, inline, about this page or section, stays until the situation changes. Toast: brief, global confirmation of something the user just did, goes away by itself, never the only place important information lives. Dialog: interrupts; use when the user must decide or enter something before continuing.

**When not to use**

- Confirming an action the user just took: use a Toast.
- An error on one field: use the Field error.
- A decision the user must make before continuing: use a Dialog.
- Marketing or promotions.

**Do**

- Put the alert next to what it is about: top of the page for page-wide, top of the section for a section.
- Say what happened and what to do, with an action when there is one.
- Use role="none" for alerts that are in the page when it loads; keep live roles for alerts that appear after an action.
- Pick the lowest intent that is honest: warning only when something will go wrong.

**Don't**

- Stack several alerts; combine them or show the most important.
- Auto-hide an alert; if it should disappear, it is probably a toast.
- Make every alert dismissible; dismiss is for information the user has understood, not for errors that still apply.
- Use danger styling for things that aren't broken.

## Content guidelines

- Title: what happened, in plain words, sentence case, no ending period: Email channel disconnected.
- Body: why it matters and what to do: We can't fetch new emails. Reconnect the account to start again.
- Action labels are verbs that finish the job: Reconnect, Add payment method. Not OK or Learn more alone.
- Danger: no blame and no codes up front. Put an error code after the fix if support needs it.
- Don't write "Warning:" or "Error:"; the icon and color already say it, and screen readers hear the role.

## Accessibility

role='status' (polite) or 'alert' (assertive) when it appears after an action; none when it is part of the page. auto picks alert for danger, status for the rest.

| Keys | Action |
|---|---|
| Tab | Moves through the actions and the dismiss button. The alert itself is not focusable. |
| Enter / Space | Activates the focused action or dismiss. |

- role="alert" interrupts the screen reader. Use it only for problems that need attention now; everything else is role="status" or none.
- Insertion of a role="alert" element is announced. For polite messages, the region should exist before its text changes, which is why confirmations belong in toasts.
- Icon is aria-hidden; the title or text must say the intent.
- Text and icons pass AA on every tint in light and dark (tokens.json contrast pairs).
- After dismiss, focus would fall to <body>: move it to a nearby heading or the next control (see the example).

## Examples

### Variants

Five intents with title and description, as page content (role none).

```ts
import { Component } from '@angular/core';
import { HlmAlertImports } from '@ds/helm/alert';

// Static alerts that are part of the page. role="none" so screen readers don't treat them as news;
// they are read in order like any other content.
@Component({
  selector: 'alert-variants-example',
  imports: [HlmAlertImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); width: 100%; max-width: 640px; }`,
  template: `
    <div class="col">
      <hlm-alert variant="info" role="none">
        <h3 hlmAlertTitle>Scheduled maintenance on Sunday</h3>
        <p hlmAlertDescription>Reporting will be read-only from 02:00 to 03:00 IST. Tickets are not affected.</p>
      </hlm-alert>
      <hlm-alert variant="success" role="none">
        <h3 hlmAlertTitle>Email channel connected</h3>
        <p hlmAlertDescription>New emails to support&#64;acme.com now create tickets.</p>
      </hlm-alert>
      <hlm-alert variant="warning" role="none">
        <h3 hlmAlertTitle>Your trial ends in 3 days</h3>
        <p hlmAlertDescription>Add a payment method to keep your tickets, macros and settings.</p>
      </hlm-alert>
      <hlm-alert variant="danger" role="none">
        <h3 hlmAlertTitle>Twitter channel disconnected</h3>
        <p hlmAlertDescription>We can't fetch new mentions. Reconnect the account to start again.</p>
      </hlm-alert>
      <hlm-alert variant="neutral" role="none">
        <h3 hlmAlertTitle>You're viewing an archived view</h3>
        <p hlmAlertDescription>Changes won't be saved. Duplicate it to make your own copy.</p>
      </hlm-alert>
    </div>
  `,
})
export class AlertVariantsExample {}
```

### Actions and dismiss

Related actions under the text and a dismiss that moves focus to the section heading.

```ts
import { Component, signal } from '@angular/core';
import { HlmAlertImports } from '@ds/helm/alert';
import { HlmButtonImports } from '@ds/helm/button';

// Actions sit under the text; dismiss is the X. After a dismiss, focus moves to the heading of the
// section so keyboard users aren't dropped at the top of the page.
@Component({
  selector: 'alert-actions-example',
  imports: [HlmAlertImports, HlmButtonImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); width: 100%; max-width: 640px; } h3:focus { outline: none; }`,
  template: `
    <div class="col">
      <h3 class="text-label-md" tabindex="-1" #heading>Billing</h3>
      <hlm-alert #trial="hlmAlert" variant="warning" role="none" dismissible dismissLabel="Dismiss trial reminder" (dismissed)="heading.focus(); hidden.set(true)">
        <h3 hlmAlertTitle>Your trial ends in 3 days</h3>
        <p hlmAlertDescription>Add a payment method to keep your tickets, macros and settings.</p>
        <div hlmAlertActions>
          <button hlmBtn size="sm" variant="secondary">Add payment method</button>
          <button hlmBtn size="sm" variant="link">Compare plans</button>
        </div>
      </hlm-alert>
      @if (hidden()) { <button hlmBtn size="sm" variant="ghost" (click)="hidden.set(false); trial.reset()">Show the alert again</button> }
      <hlm-alert variant="info" role="none" [icon]="false">
        <p hlmAlertDescription>Without an icon, keep the title or text explicit: color alone doesn't carry the meaning.</p>
      </hlm-alert>
    </div>
  `,
})
export class AlertActionsExample {
  protected readonly hidden = signal(false);
}
```

### Appears after an action

role auto: a failed save is announced assertively as role=alert.

```ts
import { Component, signal } from '@angular/core';
import { HlmAlertImports } from '@ds/helm/alert';
import { HlmButtonImports } from '@ds/helm/button';

// An alert that appears because of something the user did. role="auto" makes danger role="alert"
// (assertive) and the rest role="status" (polite). Screen readers announce a role="alert" element as
// soon as it is inserted. Insertion of role="status" is less reliable, so for confirmations prefer a
// toast, whose live region already exists on the page.
@Component({
  selector: 'alert-live-example',
  imports: [HlmAlertImports, HlmButtonImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); width: 100%; max-width: 640px; } .row { display: flex; gap: var(--space-inline-sm); }`,
  template: `
    <div class="col">
      <div class="row">
        <button hlmBtn variant="secondary" [loading]="saving()" (click)="save(false)">Save (fails)</button>
        <button hlmBtn variant="secondary" [loading]="saving()" (click)="save(true)">Save (works)</button>
      </div>
      <div>
        @if (result() === 'error') {
          <hlm-alert variant="danger">
            <h3 hlmAlertTitle>We couldn't save your changes</h3>
            <p hlmAlertDescription>The connection timed out. Your edits are still here; try again in a moment.</p>
          </hlm-alert>
        } @else if (result() === 'ok') {
          <hlm-alert variant="success">
            <p hlmAlertTitle>Changes saved</p>
          </hlm-alert>
        }
      </div>
    </div>
  `,
})
export class AlertLiveExample {
  protected readonly saving = signal(false);
  protected readonly result = signal<'ok' | 'error' | null>(null);
  protected save(ok: boolean) {
    this.saving.set(true); this.result.set(null);
    setTimeout(() => { this.saving.set(false); this.result.set(ok ? 'ok' : 'error'); }, 600);
  }
}
```

## Tokens used

Collected from `src/helm/alert/alert.css` by the token lint (29 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.danger.subtle` · `color.background.info.subtle` · `color.background.success.subtle` · `color.background.surface.subtle` · `color.background.warning.subtle` · `color.border.danger.subtle` · `color.border.info.subtle` · `color.border.neutral.subtle` · `color.border.success.subtle` · `color.border.warning.subtle` · `color.foreground.danger.default` · `color.foreground.danger.emphasis` · `color.foreground.info.default` · `color.foreground.info.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `color.foreground.success.default` · `color.foreground.success.emphasis` · `color.foreground.warning.default` · `color.foreground.warning.emphasis` · `icon-size.md` · `radius.md` · `space.inline.sm` · `space.inset.md` · `space.inset.xs` · `space.stack.xs` · `text.body.md` · `text.label.md`

## Notes for AI agents

- <hlm-alert variant="warning" role="none"><h3 hlmAlertTitle>…</h3><p hlmAlertDescription>…</p></hlm-alert> for static page alerts.
- Leave role="auto" only for alerts inserted after a user action; danger becomes role=alert.
- Use HlmToastService, not an alert, for "Saved" style confirmations.
- At most two actions, hlmBtn size="sm" variant secondary or link, inside <div hlmAlertActions>.
- Give dismissible alerts a specific dismissLabel and handle (dismissed) to move focus.
- Never style alerts with custom colors; pick the variant.
