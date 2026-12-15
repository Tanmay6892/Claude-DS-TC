import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmRadioGroupImports } from '@ds/helm/radio-group';

// Horizontal suits two or three short options. Any value type works, not only strings.
@Component({
  selector: 'radio-group-horizontal-example',
  imports: [FormsModule, HlmFieldImports, HlmRadioGroupImports],
  styles: `.col { display: grid; gap: var(--space-stack-lg); }`,
  template: `
    <div class="col">
      <hlm-field>
        <label hlmLabel>Density</label>
        <hlm-radio-group orientation="horizontal" [(ngModel)]="density">
          <hlm-radio [value]="1">Compact</hlm-radio>
          <hlm-radio [value]="2">Default</hlm-radio>
          <hlm-radio [value]="3">Comfortable</hlm-radio>
        </hlm-radio-group>
      </hlm-field>
      <hlm-field>
        <label hlmLabel>Billing cycle (disabled)</label>
        <hlm-radio-group orientation="horizontal" disabled [ngModel]="'yearly'">
          <hlm-radio value="monthly">Monthly</hlm-radio>
          <hlm-radio value="yearly">Yearly</hlm-radio>
        </hlm-radio-group>
      </hlm-field>
    </div>
  `,
})
export class RadioGroupHorizontalExample {
  protected readonly density = signal(2);
}
