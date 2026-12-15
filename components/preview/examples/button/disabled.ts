import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';

@Component({
  selector: 'button-disabled-example',
  imports: [HlmButtonImports],
  template: `
    <button hlmBtn disabled>Primary</button>
    <button hlmBtn variant="secondary" disabled>Secondary</button>
    <button hlmBtn variant="outline" disabled>Outline</button>
    <button hlmBtn variant="ghost" disabled>Ghost</button>
    <button hlmBtn variant="danger" disabled>Danger</button>
    <button hlmBtn variant="link" disabled>Link</button>
  `,
})
export class ButtonDisabledExample {}
