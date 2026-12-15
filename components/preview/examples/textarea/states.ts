import { Component } from '@angular/core';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmTextareaImports } from '@ds/helm/textarea';

@Component({
  selector: 'textarea-states-example',
  imports: [HlmFieldImports, HlmTextareaImports],
  styles: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-stack-lg); width: 100%; }`,
  template: `
    <div class="grid">
      <hlm-field><label hlmLabel>Read-only</label><textarea hlmTextarea readonly rows="3">Customer called twice about the same order.</textarea></hlm-field>
      <hlm-field><label hlmLabel>Disabled</label><textarea hlmTextarea disabled rows="3">Locked while the ticket is closed.</textarea></hlm-field>
      <hlm-field invalid required><label hlmLabel>Reason for refund</label><textarea hlmTextarea rows="3"></textarea><hlm-error>Add a reason so finance can approve the refund.</hlm-error></hlm-field>
    </div>
  `,
})
export class TextareaStatesExample {}
