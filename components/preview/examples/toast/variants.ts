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
