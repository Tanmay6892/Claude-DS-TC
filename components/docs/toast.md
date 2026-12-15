# Toast

GENERATED from `metadata/toast.json` and `preview/examples/toast/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Feedback · **Status:** beta · **Version:** 0.1.0

A short, temporary confirmation of something the user just did, shown in a stack at the edge of the screen. Service-based like Spartan's sonner: call it from anywhere, render one toaster. Timers pause on hover, focus and hidden tabs; text is announced through live regions.

```ts
import { HlmToastImports, HlmToastService } from '@ds/helm/toast';   // <hlm-toaster /> once, inject(HlmToastService) anywhere
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Toaster | Fixed region (a named landmark) on the toast layer, in one of six positions, size.toast.offset from the edges. | `z-index.toast`, `size.toast.offset`, `size.toast.width` |
| Toast | Raised surface with an intent accent on the leading edge. | `color.background.surface.raised`, `shadow.elevation.md`, `color.border.*.emphasis`, `radius.md` |
| Icon | Intent icon (none for neutral). | `color.foreground.*.default`, `icon-size.md` |
| Title and description | Title is the message; the description is optional. | `text.label.md`, `text.body.sm`, `color.foreground.neutral.subtle` |
| Action | Optional single action such as Undo. | `size.control.sm` |
| Close | Ghost icon button, on by default. | `size.control.sm` |

## Architecture

Angular 22 (standalone, signals). Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/toast/brn-toast.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/toast/` + `src/helm/toast/toast.css`. Class names and semantic tokens only.

Selector: `hlm-toaster + HlmToastService`

## API (inputs and outputs)

### HlmToastService

Shows and dismisses toasts. Same class as BrnToastService. Renders `injectable (root)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `show(options)` | `(ToastOptions) => id` | — | Shows a toast. Returns its id. |
| `neutral \| info \| success \| warning \| danger(title, options?)` | `(string, options) => id` | — | Shortcuts that set the variant. |
| `dismiss(id?)` | `(string?) => void` | — | Closes one toast, or all of them. |
| `toasts` | `Signal<ToastItem[]>` | — | Current toasts, newest first. |

### ToastOptions

What a toast says and does. Renders `object`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | required | The message. |
| `description` | `string` | — | One more sentence when needed. |
| `variant` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` | 'neutral' | Intent. danger is announced assertively. |
| `duration` | `number (ms)` | 5000, 10000 with action | Time open while not paused. Infinity keeps it until dismissed. |
| `action` | `{ label, onClick }` | — | One action. Closes the toast after onClick unless it returns false. |
| `dismissible` | `boolean` | true | Show the close button. |
| `id` | `string` | generated | Reuse to update a toast in place (progress → done). |

### hlm-toaster

Renders the stack and the live regions. Put exactly one near the app root. Renders `section[aria-label] > ol > li, plus two live regions`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `position` | `'top-start' \| 'top-center' \| 'top-end' \| 'bottom-start' \| 'bottom-center' \| 'bottom-end'` | 'bottom-end' | Where the stack sits. Newest is nearest the edge. |
| `max` | `number` | 3 | Toasts shown at once. Extra ones queue with timers stopped. |
| `label` | `string` | 'Notifications (F8)' | Name of the region landmark. Mention the hotkey. |
| `hotkey` | `string` | 'F8' | Moves focus to the newest toast. '' turns it off. |
| `closeLabel` | `string` | 'Dismiss notification' | Accessible name of each close button. |
| `pauseAll` | `boolean` | false | Keeps every toast open. For docs and visual tests only. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `neutral` | Plain confirmations: Copied, Moved to Billing. | accent: color.border.neutral.subtle; icon: none |
| `info` | Something started or will happen: Export started. | accent: color.border.info.emphasis; icon: color.foreground.info.default |
| `success` | A task finished: Ticket solved, Profile updated. | accent: color.border.success.emphasis; icon: color.foreground.success.default |
| `warning` | It worked, with a caveat: Saved offline. | accent: color.border.warning.emphasis; icon: color.foreground.warning.default |
| `danger` | A background action failed and can be retried. Assertive. | accent: color.border.danger.emphasis; icon: color.foreground.danger.default |

## States

| State | Behaviour and tokens |
|---|---|
| entering | Slides in from its edge over motion.duration.250 (0 with reduced motion). |
| open | Timer running. |
| paused | Pointer over the stack, focus inside it, or the tab hidden: every timer stops and resumes where it left off. |
| queued | Beyond max: not shown, timer stopped. |
| closing | Fades and shrinks over motion.duration.150, then is removed. Focus moves to the next toast or back to where it was. |

## Usage guidelines

**When to use**

- Confirming an action the user just took when the result isn't otherwise visible: Saved, Sent, Archived.
- Offering a short-lived Undo instead of a confirmation dialog.
- Background work that finished or failed: export ready, sync failed.
- Alert: persistent, inline, about this page or section, stays until the situation changes. Toast: brief, global confirmation of something the user just did, goes away by itself, never the only place important information lives. Dialog: interrupts; use when the user must decide or enter something before continuing.

**When not to use**

- Errors the user must fix before going on: use the Field error, an Alert or a Dialog.
- Information that must not be missed; toasts can be missed by design.
- Anything with more than one action or a form.
- Status that lasts (offline mode, trial ending): use an Alert.

**Do**

- Keep it to one short line; add a description only if it adds something.
- Make the action an Undo or a shortcut to the result (View ticket), and make sure the same thing can be done elsewhere.
- Use one toaster per app and a consistent position.
- Update a toast in place for progress instead of stacking more.

**Don't**

- Toast on every save in an autosave UI.
- Use danger toasts for validation errors.
- Put links or actions that only exist in the toast.
- Set short durations for toasts with actions.

## Content guidelines

- Past tense, subject first: Ticket #4521 solved. Profile updated.
- Name the thing: 3 tickets archived, not Done.
- Undo, not Revert or Cancel.
- Failures say what failed and what to try: Couldn't send reply. Check your connection and try again.
- No "Success!" or exclamation marks.

## Accessibility

region landmark named by label, with a list of toasts. Announcements go through a role=status (polite) and a role=alert (assertive, danger only) region that exist before any toast.

| Keys | Action |
|---|---|
| F8 | Moves focus to the newest toast's first button (hotkey input). Focus returns where it was when the stack empties. |
| Tab / Shift+Tab | Moves through actions and close buttons in the stack. |
| Escape | Dismisses the toast that has focus. |
| Enter / Space | Runs the focused action or closes. |

- Each toast is announced once with its title and description, politely, except danger which is assertive.
- Timers pause on hover, focus and hidden tabs, and actions get 10 seconds by default (WCAG 2.2.1 Timing adjustable). Use duration: Infinity for anything the user must not miss.
- Toasts never take focus on their own.
- Reduced motion: durations come from motion tokens, which drop to 0.
- Text passes AA on the raised surface; icons and accents pass 3:1.

## Examples

### Setup and position

The one toaster on this page. Change its position and show a toast.

```ts
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmSelectImports } from '@ds/helm/select';
import { HlmToastImports, HlmToastService, type ToastPosition } from '@ds/helm/toast';

// Render <hlm-toaster /> once, near the root of the app (this docs page has exactly this one).
// Every component then calls HlmToastService. The toaster owns the live regions, so it must be on
// the page before the first toast.
@Component({
  selector: 'toast-setup-example',
  imports: [FormsModule, HlmButtonImports, HlmFieldImports, HlmSelectImports, HlmToastImports],
  styles: `.row { display: flex; gap: var(--space-inline-md); align-items: flex-end; flex-wrap: wrap; } hlm-field { width: 200px; }`,
  template: `
    <hlm-toaster [position]="position()" />
    <div class="row">
      <hlm-field>
        <label hlmLabel>Position</label>
        <hlm-select [(ngModel)]="position">
          @for (p of positions; track p) { <hlm-option [value]="p">{{ p }}</hlm-option> }
        </hlm-select>
      </hlm-field>
      <button hlmBtn variant="secondary" (click)="toast.info('Toasts now appear ' + position(), { description: 'Press F8 to move focus to them.' })">Show a toast</button>
    </div>
  `,
})
export class ToastSetupExample {
  protected readonly toast = inject(HlmToastService);
  protected readonly position = signal<ToastPosition>('bottom-end');
  protected readonly positions: ToastPosition[] = ['top-start', 'top-center', 'top-end', 'bottom-start', 'bottom-center', 'bottom-end'];
}
```

### Variants

One helper per intent.

```ts
import { Component, inject } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmToastService } from '@ds/helm/toast';

// One helper per intent. Danger is announced assertively; the rest politely.
@Component({
  selector: 'toast-variants-example',
  imports: [HlmButtonImports],
  styles: `.row { display: flex; gap: var(--space-inline-sm); flex-wrap: wrap; }`,
  template: `
    <div class="row">
      <button hlmBtn variant="secondary" (click)="toast.neutral('Macro copied')">Neutral</button>
      <button hlmBtn variant="secondary" (click)="toast.info('Export started', { description: 'We\\'ll email you when the file is ready.' })">Info</button>
      <button hlmBtn variant="secondary" (click)="toast.success('Ticket #4521 solved')">Success</button>
      <button hlmBtn variant="secondary" (click)="toast.warning('Saved offline', { description: 'Changes will sync when you\\'re back online.' })">Warning</button>
      <button hlmBtn variant="secondary" (click)="toast.danger('Couldn\\'t send reply', { description: 'Check your connection and try again.' })">Danger</button>
    </div>
  `,
})
export class ToastVariantsExample {
  protected readonly toast = inject(HlmToastService);
}
```

### Undo action

Archive, then undo from the toast.

```ts
import { Component, inject, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmToastService } from '@ds/helm/toast';

// Undo instead of "Are you sure?". Toasts with an action stay 10 seconds by default, and the timer
// stops while the pointer is over the stack or focus is in it.
@Component({
  selector: 'toast-action-example',
  imports: [HlmButtonImports],
  styles: `.col { display: grid; gap: var(--space-stack-sm); justify-items: start; }`,
  template: `
    <div class="col">
      <button hlmBtn variant="danger" [disabled]="!count()" (click)="archive()">Archive {{ count() }} tickets</button>
      <span class="text-caption-md">{{ count() }} tickets in the view</span>
    </div>
  `,
})
export class ToastActionExample {
  private readonly toast = inject(HlmToastService);
  protected readonly count = signal(3);
  protected archive() {
    const n = this.count();
    this.count.set(0);
    this.toast.show({
      title: `${n} tickets archived`,
      action: { label: 'Undo', onClick: () => { this.count.set(n); this.toast.success('Tickets restored'); } },
    });
  }
}
```

### Stacking and updates

Five at once queue behind three; an import updates one toast in place.

```ts
import { Component, inject } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmToastService } from '@ds/helm/toast';

// Up to three show at once (max on the toaster). More wait in a queue with their timers stopped.
// Reuse an id to update a toast instead of adding another.
@Component({
  selector: 'toast-stacking-example',
  imports: [HlmButtonImports],
  styles: `.row { display: flex; gap: var(--space-inline-sm); flex-wrap: wrap; }`,
  template: `
    <div class="row">
      <button hlmBtn variant="secondary" (click)="burst()">Show five</button>
      <button hlmBtn variant="secondary" (click)="progress()">Update in place</button>
      <button hlmBtn variant="ghost" (click)="toast.dismiss()">Dismiss all</button>
    </div>
  `,
})
export class ToastStackingExample {
  protected readonly toast = inject(HlmToastService);
  protected burst() { for (let i = 1; i <= 5; i++) this.toast.neutral(`Ticket #${4520 + i} assigned to you`); }
  protected progress() {
    this.toast.info('Importing 1,200 contacts…', { id: 'import', duration: Infinity, dismissible: false });
    setTimeout(() => this.toast.success('1,200 contacts imported', { id: 'import' }), 1500);
  }
}
```

## Tokens used

Collected from `src/helm/toast/toast.css` by the token lint (33 tokens, all semantic or from categories without a semantic layer):

`border-width.md` · `border-width.sm` · `color.background.surface.raised` · `color.border.danger.emphasis` · `color.border.info.emphasis` · `color.border.neutral.subtle` · `color.border.success.emphasis` · `color.border.warning.emphasis` · `color.foreground.danger.default` · `color.foreground.info.default` · `color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `color.foreground.success.default` · `color.foreground.warning.default` · `icon-size.md` · `motion.duration.150` · `motion.duration.250` · `motion.easing.enter` · `motion.easing.standard` · `opacity.100` · `radius.md` · `shadow.elevation.md` · `size.toast.offset` · `size.toast.width` · `space.inline.sm` · `space.inset.md` · `space.inset.xs` · `space.stack.sm` · `space.stack.xs` · `text.body.md` · `text.body.sm` · `text.label.md` · `z-index.toast`

## Notes for AI agents

- Render <hlm-toaster /> once in the root component. Never inside a feature component.
- inject(HlmToastService).success('Ticket solved'); use the variant helpers.
- For Undo: show({ title, action: { label: 'Undo', onClick } }).
- Never use a toast for form validation or as the only place for important information.
- Use id to update a progress toast in place; duration: Infinity while it is running.
- Keep titles past tense and specific.
