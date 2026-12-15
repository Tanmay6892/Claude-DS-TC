import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';

@Component({
  selector: 'button-loading-example',
  imports: [HlmButtonImports],
  template: `
    <button hlmBtn [loading]="saving()" loadingLabel="Saving" (click)="save()">Save changes</button>
    <button hlmBtn variant="secondary" loading>Refresh</button>
    <button hlmBtn variant="danger" loading>Delete</button>
  `,
})
export class ButtonLoadingExample {
  protected readonly saving = signal(false);
  protected save() {
    this.saving.set(true);
    setTimeout(() => this.saving.set(false), 2000);
  }
}
