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
