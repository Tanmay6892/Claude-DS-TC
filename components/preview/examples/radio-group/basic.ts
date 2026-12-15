import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmRadioGroupImports } from '@ds/helm/radio-group';

// One tab stop for the group. Arrow keys move and select, like any native radio group.
@Component({
  selector: 'radio-group-basic-example',
  imports: [ReactiveFormsModule, HlmFieldImports, HlmRadioGroupImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); }`,
  template: `
    <div class="col">
      <hlm-field>
        <label hlmLabel>Notify me about</label>
        <hlm-radio-group [formControl]="notify">
          <hlm-radio value="all">All new tickets</hlm-radio>
          <hlm-radio value="assigned">Tickets assigned to me</hlm-radio>
          <hlm-radio value="mentions">Only mentions</hlm-radio>
          <hlm-radio value="none" disabled>Nothing (required while on call)</hlm-radio>
        </hlm-radio-group>
        <hlm-hint>Applies to email and push.</hlm-hint>
      </hlm-field>
      <span class="text-caption-md">Value: {{ notify.value }}</span>
    </div>
  `,
})
export class RadioGroupBasicExample {
  protected readonly notify = new FormControl('assigned');
}
