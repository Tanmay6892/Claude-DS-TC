import { Component, signal } from '@angular/core';
import { HlmAlertImports } from '@ds/helm/alert';
import { HlmButtonImports } from '@ds/helm/button';

// An alert that appears because of something the user did. role="auto" makes danger role="alert"
// (assertive) and the rest role="status" (polite). Screen readers announce a role="alert" element as
// soon as it is inserted. Insertion of role="status" is less reliable, so for confirmations prefer a
// toast, whose live region already exists on the page.
@Component({
  selector: 'alert-live-example',
  imports: [HlmAlertImports, HlmButtonImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); width: 100%; max-width: 640px; } .row { display: flex; gap: var(--space-inline-sm); }`,
  template: `
    <div class="col">
      <div class="row">
        <button hlmBtn variant="secondary" [loading]="saving()" (click)="save(false)">Save (fails)</button>
        <button hlmBtn variant="secondary" [loading]="saving()" (click)="save(true)">Save (works)</button>
      </div>
      <div>
        @if (result() === 'error') {
          <hlm-alert variant="danger">
            <h3 hlmAlertTitle>We couldn't save your changes</h3>
            <p hlmAlertDescription>The connection timed out. Your edits are still here; try again in a moment.</p>
          </hlm-alert>
        } @else if (result() === 'ok') {
          <hlm-alert variant="success">
            <p hlmAlertTitle>Changes saved</p>
          </hlm-alert>
        }
      </div>
    </div>
  `,
})
export class AlertLiveExample {
  protected readonly saving = signal(false);
  protected readonly result = signal<'ok' | 'error' | null>(null);
  protected save(ok: boolean) {
    this.saving.set(true); this.result.set(null);
    setTimeout(() => { this.saving.set(false); this.result.set(ok ? 'ok' : 'error'); }, 600);
  }
}
