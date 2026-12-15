import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';

@Component({
  selector: 'button-full-width-example',
  imports: [HlmButtonImports],
  // the layout (width, gap) belongs to the page, not the button
  styles: `.stack { display: grid; gap: var(--space-stack-sm); width: 320px; }`,
  template: `
    <div class="stack">
      <button hlmBtn fullWidth size="lg">Sign in</button>
      <button hlmBtn fullWidth size="lg" variant="secondary">Continue with SSO</button>
    </div>
  `,
})
export class ButtonFullWidthExample {}
