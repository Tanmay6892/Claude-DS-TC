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
