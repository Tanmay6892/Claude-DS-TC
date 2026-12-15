import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';

@Component({
  selector: 'button-with-icon-example',
  imports: [HlmButtonImports, HlmIcon],
  template: `
    <button hlmBtn><hlm-icon name="plus" /> New ticket</button>
    <button hlmBtn variant="secondary"><hlm-icon name="download-simple" /> Export CSV</button>
    <button hlmBtn variant="outline">Continue <hlm-icon name="arrow-right" /></button>
    <button hlmBtn variant="ghost" size="sm"><hlm-icon name="plus" /> Add row</button>
  `,
})
export class ButtonWithIconExample {}
