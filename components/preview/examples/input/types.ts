import { Component } from '@angular/core';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';

// Use the right type and autocomplete: mobile keyboards and password managers depend on them.
@Component({
  selector: 'input-types-example',
  imports: [HlmFieldImports, HlmInputImports],
  styles: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-stack-lg); width: 100%; }`,
  template: `
    <div class="grid">
      <hlm-field><label hlmLabel>Email</label><input hlmInput type="email" autocomplete="email" /></hlm-field>
      <hlm-field><label hlmLabel>Password</label><input hlmInput type="password" autocomplete="current-password" /></hlm-field>
      <hlm-field><label hlmLabel>Phone</label><input hlmInput type="tel" autocomplete="tel" inputmode="tel" /></hlm-field>
      <hlm-field><label hlmLabel>Seats</label><input hlmInput type="number" min="1" value="5" /></hlm-field>
      <hlm-field><label hlmLabel>Search tickets</label><input hlmInput type="search" placeholder="Subject, requester or ID" /></hlm-field>
      <hlm-field><label hlmLabel>Due date</label><input hlmInput type="date" /></hlm-field>
    </div>
  `,
})
export class InputTypesExample {}
