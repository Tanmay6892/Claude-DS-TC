import { Component } from '@angular/core';
import { HlmProgressImports } from '@ds/helm/progress';

// Determinate bars: a visible label names the progressbar; showValue prints the value at the end of the
// label row. valueLabel replaces the percentage, on screen and for screen readers. Intents report a
// result or a limit (85% of storage), never decoration.
@Component({
  selector: 'progress-linear-example',
  imports: [HlmProgressImports],
  styles: `.col { display: grid; gap: var(--space-stack-lg); width: 360px; }`,
  template: `
    <div class="col">
      <hlm-progress label="Uploading report.pdf" [value]="42" showValue />
      <hlm-progress label="Importing tickets" [value]="2" [max]="5" valueLabel="Step 2 of 5" showValue size="lg" />
      <hlm-progress label="Storage used" [value]="85" showValue variant="warning" size="sm" />
      <hlm-progress label="Export complete" [value]="100" showValue variant="success" size="sm" />
    </div>
  `,
})
export class ProgressLinearExample {}
