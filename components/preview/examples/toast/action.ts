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
