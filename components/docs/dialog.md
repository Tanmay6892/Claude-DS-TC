# Dialog

GENERATED from `metadata/dialog.json` and `preview/examples/dialog/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Feedback · **Status:** beta · **Version:** 0.1.0

A modal window that interrupts to ask for a decision or input. On @angular/cdk/dialog: focus trap, focus return, Escape and backdrop dismiss, scroll lock, aria-modal, and automatic labelling from its title and description. Includes an alert-dialog role for destructive confirmations and a service for opening from code.

```ts
import { HlmDialogImports } from '@ds/helm/dialog';   // imports: [HlmDialogImports]; HlmDialogService to open from code
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Backdrop | Dims the page and blocks it. Click closes a dialog (not an alert dialog). | `color.background.overlay.default`, `motion.duration.200` |
| Container | cdk-dialog-container with role, aria-modal, aria-labelledby and aria-describedby. |  |
| Card | hlm-dialog-content: raised surface, sm/md/lg width, never taller than the viewport. | `color.background.surface.raised`, `shadow.elevation.lg`, `radius.lg`, `size.dialog.*` |
| Header | Title (a heading) and optional description. | `text.heading.lg`, `text.body.md`, `color.foreground.neutral.subtle` |
| Body | Scrolls when content is long; header and footer stay. | `space.inset.lg` |
| Footer | Actions, trailing aligned: secondary then primary. | `space.inline.sm` |
| Close button | Ghost icon button, top end. Hidden for alert dialogs. | `size.control.sm` |

## Architecture

Angular 22 + @angular/cdk/dialog. Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/dialog/brn-dialog.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/dialog/` + `src/helm/dialog/dialog.css`. Class names and semantic tokens only.

Selector: `hlm-dialog, button[brnDialogTrigger], *brnDialogContent, hlm-dialog-content`

## API (inputs and outputs)

### hlm-dialog

Holds the state and options of one dialog. Contains the trigger and the content template. Renders `hlm-dialog (display: contents, hosts BrnDialog)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `open / (openChange)` | `boolean, two-way [(open)]` | false | Open state. Set it to open from code; it goes back to false when closed. |
| `role` | `'dialog' \| 'alertdialog'` | 'dialog' | alertdialog for destructive confirmations: no X, backdrop doesn't close. |
| `closeOnBackdrop` | `boolean` | true (false for alertdialog) | Close when the backdrop is clicked. Turn off when closing would lose input. |
| `closeOnEscape` | `boolean` | true | Close on Escape. |
| `autoFocus` | `'first-tabbable' \| 'dialog' \| 'first-heading' \| CSS selector` | 'first-tabbable' | Where focus goes on open. |
| `restoreFocus` | `boolean` | true | Return focus to the trigger on close. |
| `data` | `any` | undefined | Context for the template: *brnDialogContent="let ctx". |
| `(closed)` | `output: result \| undefined` | — | Fires on close with the result from brnDialogClose [result] or close(result). |
| `(opened)` | `output: void` | — | Fires after opening. |
| `close(result?)` | `method (exportAs hlmDialog)` | — | Close from the template or code. |

### button[brnDialogTrigger]

Opens the parent hlm-dialog, or the one passed: [brnDialogTrigger]="dlg". Sets aria-haspopup="dialog", aria-expanded and aria-controls. Renders `button`.

_No props beyond standard HTML attributes._

### hlm-dialog-content

The dialog card. Renders `div-like card (put *brnDialogContent on it)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `'sm' \| 'md' \| 'lg'` | 'md' | Width 400, 544 or 800px (size.dialog.*), capped by the viewport. |
| `showClose` | `boolean` | true (false for alertdialog) | Show the X button. |
| `closeLabel` | `string` | 'Close' | Accessible name of the X. |

### hlm-dialog-header, hlm-dialog-body, hlm-dialog-footer

Layout slots. Body scrolls; give it tabindex="0" and an aria-label when it holds only text, so keyboard users can scroll it. Renders `blocks`.

_No props beyond standard HTML attributes._

### [hlmDialogTitle], [hlmDialogDescription]

Label and describe the dialog automatically (aria-labelledby / aria-describedby). Renders `h2, p`.

_No props beyond standard HTML attributes._

### button[brnDialogClose]

Closes the dialog it is in. Renders `button`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `result` | `any` | undefined | Value emitted by (closed). |

### HlmDialogService

open(component | template, { role, data, closeOnBackdrop, closeOnEscape, autoFocus, … }) → DialogRef. The component reads DIALOG_DATA and closes with DialogRef.close(result). Renders `injectable (root)`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `dialog` | Forms, settings, details: anything the user can cancel without harm. | surface: color.background.surface.raised; backdrop: color.background.overlay.default |
| `alertdialog` | Confirming something destructive or irreversible. Needs a clear choice; no X. | surface: color.background.surface.raised; destructive action: hlmBtn variant="danger" |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `sm` | size.dialog.sm (400px wide) | text.body.md | — | Confirmations and alert dialogs. |
| `md` | size.dialog.md (544px wide) | text.body.md | — | Default: short forms, settings. |
| `lg` | size.dialog.lg (800px wide) | text.body.md | — | Wide forms, previews, long text. |

## States

| State | Behaviour and tokens |
|---|---|
| closed | Nothing rendered. Trigger has aria-expanded="false". |
| open | Backdrop and card fade in (motion.duration.200, 0 with reduced motion). Page behind is aria-hidden, inert to the pointer and doesn't scroll. |
| scrolling | Body scrolls inside a card capped at the viewport height minus an inset. |
| nested | A second dialog stacks above; Escape closes only the top one. |

## Usage guidelines

**When to use**

- The user must decide or provide something before continuing: confirm a destructive action, fill a short form.
- A focused task that is short and self-contained, where leaving the page would lose context.
- Alert: persistent, inline, about this page or section, stays until the situation changes. Toast: brief, global confirmation of something the user just did, goes away by itself, never the only place important information lives. Dialog: interrupts; use when the user must decide or enter something before continuing.

**When not to use**

- Messages the user doesn't have to act on: use an Alert or a Toast.
- Long or multi-step flows: use a page.
- Confirming every action: prefer Undo in a toast for reversible actions.
- Showing content people want to compare with the page behind it.

**Do**

- Title says the task or question: Edit profile, Delete view?
- Footer: the primary action on the trailing side, Cancel before it. Label buttons with the action (Delete view), not Yes/OK.
- Use alertdialog with a danger button for destructive confirmations, and say what will happen.
- Keep the body short; if it scrolls a lot, consider a page.
- Turn off closeOnBackdrop when a click outside could lose typed input.

**Don't**

- Open a dialog on page load or without a user action.
- Nest more than one level.
- Put the only Cancel inside the scrolling body.
- Remove the X and Escape from normal dialogs.
- Use the X as the only way to cancel an alert dialog.

## Content guidelines

- Title: the task (Edit profile) or a question for confirmations (Delete "Urgent – unassigned"?).
- Description: the consequence, specific: The view is removed for all 14 agents who use it. Tickets are not deleted.
- Buttons repeat the verb: Delete view / Cancel. Never Yes / No.
- Discard flows: Keep editing / Discard.

## Accessibility

role='dialog' (or 'alertdialog') with aria-modal='true', labelled by the title and described by the description.

| Keys | Action |
|---|---|
| Enter / Space on the trigger | Opens. Focus moves to the first focusable element (alert dialog: Cancel, by putting it first). |
| Tab / Shift+Tab | Cycles within the dialog (focus trap). |
| Escape | Closes the top dialog and returns focus to its trigger. Blocked when closeOnEscape is false. |

- Everything outside the dialog gets aria-hidden while it is open (CDK), so screen readers stay inside.
- Focus returns to the element that opened the dialog, including from a nested dialog to its trigger.
- Escape inside an open Select or menu in the dialog closes that first, not the dialog.
- Alert dialogs ignore backdrop clicks so a stray click can't confirm or cancel by accident.
- Page scroll is blocked with CDK's block strategy (document scroll; app-shell scroll containers need their own lock).
- Body that only holds text needs tabindex="0" and a name so keyboard users can scroll it.

## Examples

### Form in a dialog

Reactive form with validation; Save closes with a result and confirms with a toast.

```ts
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDialogImports } from '@ds/helm/dialog';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';
import { HlmSelectImports } from '@ds/helm/select';
import { HlmToastService } from '@ds/helm/toast';

// A form in a dialog. Focus lands on the first field, Tab stays inside, Escape or the backdrop closes
// it and focus goes back to the trigger. The submit button is type="submit" inside the <form>, so
// Enter in a field submits; the dialog closes only when the form is valid.
@Component({
  selector: 'dialog-form-example',
  imports: [ReactiveFormsModule, HlmButtonImports, HlmDialogImports, HlmFieldImports, HlmInputImports, HlmSelectImports],
  styles: `form { display: contents; } .fields { display: grid; gap: var(--space-stack-md); }`,
  template: `
    <hlm-dialog #dlg="hlmDialog" (closed)="form.reset()">
      <button hlmBtn brnDialogTrigger>Edit profile</button>
      <hlm-dialog-content *brnDialogContent>
        <form [formGroup]="form" (ngSubmit)="save(dlg)" novalidate>
          <hlm-dialog-header>
            <h2 hlmDialogTitle>Edit profile</h2>
            <p hlmDialogDescription>This is how requesters see you on tickets and emails.</p>
          </hlm-dialog-header>
          <hlm-dialog-body>
            <div class="fields">
              <hlm-field>
                <label hlmLabel>Display name</label>
                <input hlmInput formControlName="name" autocomplete="name" />
                <hlm-error>Enter a display name.</hlm-error>
              </hlm-field>
              <hlm-field>
                <label hlmLabel>Role</label>
                <hlm-select formControlName="role">
                  <hlm-option value="agent">Agent</hlm-option>
                  <hlm-option value="lead">Team lead</hlm-option>
                  <hlm-option value="admin">Admin</hlm-option>
                </hlm-select>
                <hlm-hint>Admins can change billing and security settings.</hlm-hint>
              </hlm-field>
            </div>
          </hlm-dialog-body>
          <hlm-dialog-footer>
            <button hlmBtn variant="secondary" brnDialogClose>Cancel</button>
            <button hlmBtn type="submit">Save changes</button>
          </hlm-dialog-footer>
        </form>
      </hlm-dialog-content>
    </hlm-dialog>
  `,
})
export class DialogFormExample {
  private readonly toast = inject(HlmToastService);
  protected readonly form = inject(FormBuilder).nonNullable.group({ name: ['Asha Rao', Validators.required], role: ['agent'] });
  protected save(dlg: { close(r?: unknown): void }) {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const name = this.form.getRawValue().name;
    dlg.close(this.form.getRawValue());
    this.toast.success('Profile updated', { description: `Requesters now see ${name}.` });
  }
}
```

### Alert dialog

Destructive confirmation: role alertdialog, no X, focus on Cancel.

```ts
import { Component, inject, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDialogImports } from '@ds/helm/dialog';
import { HlmToastService } from '@ds/helm/toast';

// role="alertdialog" for a destructive confirmation. No close (X), the backdrop doesn't dismiss it,
// and focus starts on Cancel, the safe choice. Escape still cancels. The result comes back through
// (closed): true only when the destructive button was pressed.
@Component({
  selector: 'dialog-alert-example',
  imports: [HlmButtonImports, HlmDialogImports],
  template: `
    <hlm-dialog role="alertdialog" (closed)="onClosed($event)">
      <button hlmBtn variant="danger" brnDialogTrigger [disabled]="deleted()">Delete view</button>
      <hlm-dialog-content *brnDialogContent size="sm">
        <hlm-dialog-header>
          <h2 hlmDialogTitle>Delete "Urgent – unassigned"?</h2>
          <p hlmDialogDescription>The view is removed for all 14 agents who use it. Tickets in it are not deleted.</p>
        </hlm-dialog-header>
        <hlm-dialog-footer>
          <button hlmBtn variant="secondary" brnDialogClose>Cancel</button>
          <button hlmBtn variant="danger" brnDialogClose [result]="true">Delete view</button>
        </hlm-dialog-footer>
      </hlm-dialog-content>
    </hlm-dialog>
    @if (deleted()) { <button hlmBtn variant="link" (click)="deleted.set(false)">Restore the demo</button> }
  `,
})
export class DialogAlertExample {
  private readonly toast = inject(HlmToastService);
  protected readonly deleted = signal(false);
  protected onClosed(result: unknown) {
    if (result === true) { this.deleted.set(true); this.toast.neutral('View deleted'); }
  }
}
```

### Sizes

sm, md and lg widths from size.dialog.*.

```ts
import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDialogImports, type DialogSize } from '@ds/helm/dialog';

// size.dialog.sm (400px), md (544px, default) and lg (800px). On narrow screens every size shrinks
// to the viewport minus an inset.
@Component({
  selector: 'dialog-sizes-example',
  imports: [HlmButtonImports, HlmDialogImports],
  styles: `.row { display: flex; gap: var(--space-inline-sm); flex-wrap: wrap; }`,
  template: `
    <div class="row">
      @for (s of sizes; track s) {
        <hlm-dialog>
          <button hlmBtn variant="secondary" brnDialogTrigger>Open {{ s }}</button>
          <hlm-dialog-content *brnDialogContent [size]="s">
            <hlm-dialog-header>
              <h2 hlmDialogTitle>Size {{ s }}</h2>
              <p hlmDialogDescription>Pick the smallest size that fits the content without wrapping awkwardly.</p>
            </hlm-dialog-header>
            <hlm-dialog-footer><button hlmBtn brnDialogClose>Done</button></hlm-dialog-footer>
          </hlm-dialog-content>
        </hlm-dialog>
      }
    </div>
  `,
})
export class DialogSizesExample {
  protected readonly sizes: DialogSize[] = ['sm', 'md', 'lg'];
}
```

### Long content

Body scrolls; header and footer stay.

```ts
import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCheckboxImports } from '@ds/helm/checkbox';
import { HlmDialogImports } from '@ds/helm/dialog';
import { HlmFieldImports } from '@ds/helm/field';

// Long content: the header and footer stay put and only the body scrolls. The page behind can't
// scroll while the dialog is open.
@Component({
  selector: 'dialog-scrolling-example',
  imports: [HlmButtonImports, HlmCheckboxImports, HlmDialogImports, HlmFieldImports],
  template: `
    <hlm-dialog>
      <button hlmBtn variant="secondary" brnDialogTrigger>Review data policy</button>
      <hlm-dialog-content *brnDialogContent size="lg">
        <hlm-dialog-header>
          <h2 hlmDialogTitle>Data processing policy</h2>
          <p hlmDialogDescription>Updated 1 December 2026. Read it before you turn on AI summaries.</p>
        </hlm-dialog-header>
        <hlm-dialog-body tabindex="0" aria-label="Policy text">
          @for (s of sections; track s; let i = $index) {
            <h3 class="text-label-md">{{ i + 1 }}. {{ s }}</h3>
            <p>Ticket content is processed in the region you chose during setup. Summaries are generated on demand and stored with the ticket for as long as the ticket exists. You can turn the feature off at any time; existing summaries are deleted within 30 days.</p>
          }
        </hlm-dialog-body>
        <hlm-dialog-footer>
          <hlm-field orientation="horizontal" style="margin-inline-end: auto">
            <input type="checkbox" hlmCheckbox #agree (change)="agreed.set(agree.checked)" />
            <label hlmLabel>I've read the policy</label>
          </hlm-field>
          <button hlmBtn variant="secondary" brnDialogClose>Not now</button>
          <button hlmBtn brnDialogClose [disabled]="!agreed()">Turn on</button>
        </hlm-dialog-footer>
      </hlm-dialog-content>
    </hlm-dialog>
  `,
})
export class DialogScrollingExample {
  protected readonly agreed = signal(false);
  protected readonly sections = ['What we process', 'Where it is stored', 'Who can see it', 'Retention', 'Sub-processors', 'Your controls', 'Security', 'Changes to this policy'];
}
```

### Nested confirmation

Cancel with unsaved text asks first. Escape closes one level at a time.

```ts
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDialogImports } from '@ds/helm/dialog';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmTextareaImports } from '@ds/helm/textarea';

// A dialog can open another one (keep it to one level). Escape closes only the top dialog, and
// focus returns to the button that opened it. Here, Cancel with unsaved text asks first.
@Component({
  selector: 'dialog-nested-example',
  imports: [FormsModule, HlmButtonImports, HlmDialogImports, HlmFieldImports, HlmTextareaImports],
  template: `
    <hlm-dialog #outer="hlmDialog" [closeOnBackdrop]="false" (closed)="note.set('')">
      <button hlmBtn variant="secondary" brnDialogTrigger>Add internal note</button>
      <hlm-dialog-content *brnDialogContent>
        <hlm-dialog-header><h2 hlmDialogTitle>Internal note</h2></hlm-dialog-header>
        <hlm-dialog-body>
          <hlm-field>
            <label hlmLabel>Note</label>
            <textarea hlmTextarea rows="4" [(ngModel)]="note"></textarea>
            <hlm-hint>Only agents can see internal notes.</hlm-hint>
          </hlm-field>
        </hlm-dialog-body>
        <hlm-dialog-footer>
          @if (note()) {
            <hlm-dialog role="alertdialog" (closed)="$event === true && outer.close()">
              <button hlmBtn variant="secondary" brnDialogTrigger>Cancel</button>
              <hlm-dialog-content *brnDialogContent size="sm">
                <hlm-dialog-header>
                  <h2 hlmDialogTitle>Discard this note?</h2>
                  <p hlmDialogDescription>You'll lose what you've written.</p>
                </hlm-dialog-header>
                <hlm-dialog-footer>
                  <button hlmBtn variant="secondary" brnDialogClose>Keep editing</button>
                  <button hlmBtn variant="danger" brnDialogClose [result]="true">Discard</button>
                </hlm-dialog-footer>
              </hlm-dialog-content>
            </hlm-dialog>
          } @else {
            <button hlmBtn variant="secondary" brnDialogClose>Cancel</button>
          }
          <button hlmBtn brnDialogClose [disabled]="!note()">Add note</button>
        </hlm-dialog-footer>
      </hlm-dialog-content>
    </hlm-dialog>
  `,
})
export class DialogNestedExample {
  protected readonly note = signal('');
}
```

### Open from code

HlmDialogService with a component, DIALOG_DATA and a result.

```ts
import { Component, inject } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDialogImports, HlmDialogService } from '@ds/helm/dialog';
import { HlmToastService } from '@ds/helm/toast';

// The dialog's own component. DIALOG_DATA carries the input, DialogRef.close(result) the output.
@Component({
  selector: 'merge-tickets-dialog',
  imports: [HlmButtonImports, HlmDialogImports],
  template: `
    <hlm-dialog-content size="sm">
      <hlm-dialog-header>
        <h2 hlmDialogTitle>Merge {{ data.ids.length }} tickets?</h2>
        <p hlmDialogDescription>Comments move into #{{ data.ids[0] }}. The other tickets are closed.</p>
      </hlm-dialog-header>
      <hlm-dialog-footer>
        <button hlmBtn variant="secondary" brnDialogClose>Cancel</button>
        <button hlmBtn (click)="ref.close(true)">Merge tickets</button>
      </hlm-dialog-footer>
    </hlm-dialog-content>
  `,
})
export class MergeTicketsDialog {
  protected readonly data = inject<{ ids: number[] }>(DIALOG_DATA);
  protected readonly ref = inject<DialogRef<boolean>>(DialogRef);
}

// Open from code when there is no natural trigger element in the template, or from a service.
@Component({
  selector: 'dialog-service-example',
  imports: [HlmButtonImports],
  template: `<button hlmBtn variant="secondary" (click)="merge()">Merge selected (3)</button>`,
})
export class DialogServiceExample {
  private readonly dialog = inject(HlmDialogService);
  private readonly toast = inject(HlmToastService);
  protected merge() {
    const ref = this.dialog.open<boolean>(MergeTicketsDialog, { data: { ids: [4521, 4522, 4530] } });
    ref.closed.subscribe((ok) => { if (ok) this.toast.success('3 tickets merged into #4521'); });
  }
}
```

## Tokens used

Collected from `src/helm/dialog/dialog.css` by the token lint (25 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.overlay.default` · `color.background.surface.raised` · `color.border.neutral.subtle` · `color.border.primary.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `focus.ring.width` · `motion.duration.200` · `motion.easing.enter` · `motion.easing.standard` · `opacity.100` · `radius.lg` · `shadow.elevation.lg` · `size.control.sm` · `size.dialog.lg` · `size.dialog.md` · `size.dialog.sm` · `space.inline.sm` · `space.inset.lg` · `space.inset.md` · `space.inset.sm` · `space.stack.xs` · `text.body.md` · `text.heading.lg`

## Notes for AI agents

- <hlm-dialog><button hlmBtn brnDialogTrigger>…</button><hlm-dialog-content *brnDialogContent>…</hlm-dialog-content></hlm-dialog>.
- Always include <h2 hlmDialogTitle>; add <p hlmDialogDescription> for context. Never set aria-labelledby yourself.
- Destructive confirmations: role="alertdialog", size="sm", Cancel first, then hlmBtn variant="danger" brnDialogClose [result]="true".
- Forms: wrap header/body/footer in <form> and make Save type="submit"; close via the exported dialog only when valid.
- Use HlmDialogService.open(Component, { data }) when there is no trigger in the template.
- Don't nest more than one level; don't open dialogs without a user action.
