import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';

// Template-driven forms work too: hlmInput is just a native input.
@Component({
  selector: 'input-ngmodel-example',
  imports: [FormsModule, HlmFieldImports, HlmInputImports],
  styles: `.col { display: grid; gap: var(--space-stack-sm); width: 360px; }`,
  template: `
    <div class="col">
      <hlm-field>
        <label hlmLabel>Ticket subject</label>
        <input hlmInput [(ngModel)]="subject" required #m="ngModel" />
        <hlm-error>Add a subject so agents can triage the ticket.</hlm-error>
      </hlm-field>
      <span class="text-caption-md">Value: "{{ subject() }}" · valid: {{ m.valid }} · touched: {{ m.touched }}</span>
    </div>
  `,
})
export class InputNgModelExample {
  protected readonly subject = signal('Printer offline');
}
