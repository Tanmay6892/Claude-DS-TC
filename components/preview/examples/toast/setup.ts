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
