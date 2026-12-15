import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmSwitchImports } from '@ds/helm/switch';

// A switch applies immediately, like a light switch. No Save button.
@Component({
  selector: 'switch-basic-example',
  imports: [FormsModule, HlmFieldImports, HlmSwitchImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); }`,
  template: `
    <div class="col">
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmSwitch [(ngModel)]="away" />
        <label hlmLabel>Away mode</label>
        <hlm-hint>{{ away() ? 'New tickets go to your team.' : 'You receive new tickets.' }}</hlm-hint>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmSwitch checked />
        <label hlmLabel>Desktop notifications</label>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmSwitch disabled />
        <label hlmLabel>Two-factor authentication (managed by your admin)</label>
      </hlm-field>
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmSwitch disabled checked />
        <label hlmLabel>Audit log (always on)</label>
      </hlm-field>
    </div>
  `,
})
export class SwitchBasicExample {
  protected readonly away = signal(false);
}
