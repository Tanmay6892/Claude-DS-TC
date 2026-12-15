import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';

// One primary action per view. Pair it with secondary or ghost, never with another primary.
@Component({
  selector: 'button-hierarchy-example',
  imports: [HlmButtonImports],
  styles: `.footer { display: flex; gap: var(--space-inline-md); justify-content: flex-end; width: 100%; }`,
  template: `
    <div class="footer">
      <button hlmBtn variant="ghost">Cancel</button>
      <button hlmBtn variant="secondary">Save draft</button>
      <button hlmBtn>Publish</button>
    </div>
  `,
})
export class ButtonHierarchyExample {}
