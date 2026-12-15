import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';

@Component({
  selector: 'button-icon-only-example',
  imports: [HlmButtonImports, HlmIcon],
  template: `
    <button hlmBtn iconOnly variant="secondary" aria-label="Settings"><hlm-icon name="gear" /></button>
    <button hlmBtn iconOnly variant="ghost" aria-label="More actions"><hlm-icon name="dots-three" /></button>
    <button hlmBtn iconOnly variant="danger" aria-label="Delete"><hlm-icon name="trash" /></button>
    <button hlmBtn iconOnly size="sm" variant="ghost" aria-label="More actions"><hlm-icon name="dots-three" /></button>
    <button hlmBtn iconOnly size="lg" aria-label="Settings"><hlm-icon name="gear" /></button>
  `,
})
export class ButtonIconOnlyExample {}
