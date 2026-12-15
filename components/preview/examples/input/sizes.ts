import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmInputImports } from '@ds/helm/input';

// Inputs share size.control.* with buttons, so a search box and its button line up.
@Component({
  selector: 'input-sizes-example',
  imports: [HlmButtonImports, HlmInputImports],
  styles: `.row { display: flex; gap: var(--space-inline-sm); width: 100%; max-width: 480px; } .col { display: grid; gap: var(--space-stack-md); width: 100%; }`,
  template: `
    <div class="col">
      <div class="row"><input hlmInput size="sm" aria-label="Small search" placeholder="Small · 32" /><button hlmBtn size="sm">Search</button></div>
      <div class="row"><input hlmInput aria-label="Medium search" placeholder="Medium · 40" /><button hlmBtn>Search</button></div>
      <div class="row"><input hlmInput size="lg" aria-label="Large search" placeholder="Large · 48" /><button hlmBtn size="lg">Search</button></div>
    </div>
  `,
})
export class InputSizesExample {}
