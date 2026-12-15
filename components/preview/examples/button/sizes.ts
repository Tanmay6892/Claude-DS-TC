import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';

@Component({
  selector: 'button-sizes-example',
  imports: [HlmButtonImports],
  template: `
    <button hlmBtn size="sm">Small · 32</button>
    <button hlmBtn size="md">Medium · 40</button>
    <button hlmBtn size="lg">Large · 48</button>
  `,
})
export class ButtonSizesExample {}
