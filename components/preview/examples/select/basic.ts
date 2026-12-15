import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmSelectImports } from '@ds/helm/select';

// Keyboard: focus the trigger, then ArrowDown, type a letter, Enter. Focus stays on the trigger.
@Component({
  selector: 'select-basic-example',
  imports: [FormsModule, HlmFieldImports, HlmSelectImports],
  styles: `.col { display: grid; gap: var(--space-stack-sm); width: 320px; }`,
  template: `
    <div class="col">
      <hlm-field>
        <label hlmLabel>Country</label>
        <hlm-select [(ngModel)]="country" placeholder="Choose a country">
          @for (c of countries; track c.code) {
            <hlm-option [value]="c.code">{{ c.name }}</hlm-option>
          }
        </hlm-select>
        <hlm-hint>Used for tax and data residency.</hlm-hint>
      </hlm-field>
      <span class="text-caption-md">Value: {{ country() ?? 'none' }}</span>
    </div>
  `,
})
export class SelectBasicExample {
  protected readonly country = signal<string | null>('in');
  protected readonly countries = [
    { code: 'au', name: 'Australia' }, { code: 'br', name: 'Brazil' }, { code: 'ca', name: 'Canada' },
    { code: 'de', name: 'Germany' }, { code: 'in', name: 'India' }, { code: 'jp', name: 'Japan' },
    { code: 'mx', name: 'Mexico' }, { code: 'sg', name: 'Singapore' }, { code: 'gb', name: 'United Kingdom' },
    { code: 'us', name: 'United States' },
  ];
}
