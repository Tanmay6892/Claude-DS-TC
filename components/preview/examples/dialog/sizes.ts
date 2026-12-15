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
