import { Component } from '@angular/core';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';

// The label's for=, the hint's id and aria-describedby are wired for you.
@Component({
  selector: 'field-basic-example',
  imports: [HlmFieldImports, HlmInputImports],
  styles: `.col { display: grid; gap: var(--space-stack-lg); width: 360px; }`,
  template: `
    <div class="col">
      <hlm-field>
        <label hlmLabel>Display name</label>
        <input hlmInput autocomplete="nickname" />
        <hlm-hint>Shown on tickets and comments. You can change it later.</hlm-hint>
      </hlm-field>
      <hlm-field required>
        <label hlmLabel>Work email</label>
        <input hlmInput type="email" autocomplete="email" placeholder="name@company.com" />
      </hlm-field>
      <hlm-field invalid>
        <label hlmLabel>Company website</label>
        <input hlmInput type="url" value="acme" />
        <hlm-error>Enter a full web address, like https://acme.com.</hlm-error>
      </hlm-field>
    </div>
  `,
})
export class FieldBasicExample {}
