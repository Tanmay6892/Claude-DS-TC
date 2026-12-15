import { Component } from '@angular/core';
import { HlmProgressImports } from '@ds/helm/progress';

// Circular progress in three sizes from size.progress.ring.*. Only lg has room for the percentage inside.
@Component({
  selector: 'progress-circle-example',
  imports: [HlmProgressImports],
  styles: `.row { display: flex; gap: var(--space-inline-xl); align-items: center; flex-wrap: wrap; }`,
  template: `
    <div class="row">
      <hlm-progress-circle size="sm" [value]="30" aria-label="Uploading attachment" />
      <hlm-progress-circle size="md" [value]="60" label="Sending 6 of 10" valueLabel="6 of 10 sent" />
      <hlm-progress-circle size="lg" [value]="75" showValue aria-label="Profile complete" />
      <hlm-progress-circle size="lg" [value]="100" showValue variant="success" aria-label="Setup complete" />
    </div>
  `,
})
export class ProgressCircleExample {}
