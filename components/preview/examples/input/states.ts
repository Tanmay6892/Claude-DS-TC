import { Component } from '@angular/core';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';

@Component({
  selector: 'input-states-example',
  imports: [HlmFieldImports, HlmInputImports],
  styles: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-stack-lg); width: 100%; }`,
  template: `
    <div class="grid">
      <hlm-field><label hlmLabel>Default</label><input hlmInput placeholder="Placeholder" /></hlm-field>
      <hlm-field><label hlmLabel>Read-only</label><input hlmInput readonly value="ACC-20931" /><hlm-hint>Account IDs can't be changed.</hlm-hint></hlm-field>
      <hlm-field><label hlmLabel>Disabled</label><input hlmInput disabled value="Managed by your admin" /></hlm-field>
      <hlm-field invalid><label hlmLabel>Invalid</label><input hlmInput value="asha@" /><hlm-error>Enter an email address in the format name@company.com.</hlm-error></hlm-field>
    </div>
  `,
})
export class InputStatesExample {}
