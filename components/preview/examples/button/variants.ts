import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';

@Component({
  selector: 'button-variants-example',
  imports: [HlmButtonImports],
  template: `
    <button hlmBtn variant="primary">Save changes</button>
    <button hlmBtn variant="secondary">Cancel</button>
    <button hlmBtn variant="outline">Add filter</button>
    <button hlmBtn variant="ghost">Skip</button>
    <button hlmBtn variant="danger">Delete project</button>
    <button hlmBtn variant="link">Learn more</button>
  `,
})
export class ButtonVariantsExample {}
