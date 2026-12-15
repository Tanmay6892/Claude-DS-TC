import { Component } from '@angular/core';
import { HlmProgressImports } from '@ds/helm/progress';

// No value means indeterminate: the work has started but its length is unknown. The bar slides and the
// ring spins; under prefers-reduced-motion both hold still. Without a visible label, use aria-label.
@Component({
  selector: 'progress-indeterminate-example',
  imports: [HlmProgressImports],
  styles: `.col { display: grid; gap: var(--space-stack-lg); width: 360px; } .row { display: flex; gap: var(--space-inline-lg); align-items: center; }`,
  template: `
    <div class="col">
      <hlm-progress label="Connecting to your mail server" />
      <hlm-progress aria-label="Loading tickets" size="sm" />
      <div class="row">
        <hlm-progress-circle size="sm" aria-label="Saving" />
        <hlm-progress-circle aria-label="Loading conversation" />
        <hlm-progress-circle size="md" label="Syncing contacts" />
      </div>
    </div>
  `,
})
export class ProgressIndeterminateExample {}
