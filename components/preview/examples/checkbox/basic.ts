import { Component } from '@angular/core';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmCheckboxImports } from '@ds/helm/checkbox';

// Horizontal fields put the checkbox first and the label beside it. The whole label is clickable.
@Component({
  selector: 'checkbox-basic-example',
  imports: [HlmFieldImports, HlmCheckboxImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); }`,
  template: `
    <div class="col">
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmCheckbox checked />
        <label hlmLabel>Notify requester when the ticket is solved</label>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmCheckbox />
        <label hlmLabel>Add to knowledge base</label>
        <hlm-hint>Publishes a draft article from this ticket.</hlm-hint>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmCheckbox disabled checked />
        <label hlmLabel>Keep a copy (required by your plan)</label>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmCheckbox disabled />
        <label hlmLabel>Sync to CRM (not connected)</label>
      </hlm-field>
    </div>
  `,
})
export class CheckboxBasicExample {}
