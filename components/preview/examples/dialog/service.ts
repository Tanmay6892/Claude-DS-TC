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
