import { Component } from '@angular/core';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmSelectImports } from '@ds/helm/select';

@Component({
  selector: 'select-states-example',
  imports: [HlmFieldImports, HlmSelectImports],
  styles: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-stack-lg); width: 100%; }`,
  template: `
    <div class="grid">
      <hlm-field>
        <label hlmLabel>Priority (disabled option)</label>
        <hlm-select placeholder="Choose a priority">
          <hlm-option value="low">Low</hlm-option>
          <hlm-option value="normal">Normal</hlm-option>
          <hlm-option value="high">High</hlm-option>
          <hlm-option value="urgent" disabled>Urgent (admins only)</hlm-option>
        </hlm-select>
      </hlm-field>
      <hlm-field>
        <label hlmLabel>Status (disabled)</label>
        <hlm-select disabled placeholder="Closed">
          <hlm-option value="closed">Closed</hlm-option>
        </hlm-select>
      </hlm-field>
      <hlm-field invalid required>
        <label hlmLabel>Assignee group</label>
        <hlm-select placeholder="Choose a group">
          <hlm-option value="billing">Billing</hlm-option>
          <hlm-option value="tech">Technical support</hlm-option>
        </hlm-select>
        <hlm-error>Choose a group so the ticket reaches someone.</hlm-error>
      </hlm-field>
      <hlm-field>
        <label hlmLabel>Small</label>
        <hlm-select size="sm" placeholder="Compact · 32">
          <hlm-option value="a">Option A</hlm-option>
          <hlm-option value="b">Option B</hlm-option>
        </hlm-select>
      </hlm-field>
    </div>
  `,
})
export class SelectStatesExample {}
