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
