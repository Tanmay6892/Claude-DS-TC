import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmCheckboxImports } from '@ds/helm/checkbox';

// Indeterminate: the parent shows "some" when only part of the list is checked.
@Component({
  selector: 'checkbox-select-all-example',
  imports: [FormsModule, HlmFieldImports, HlmCheckboxImports],
  styles: `.col { display: grid; gap: var(--space-stack-sm); } .kids { display: grid; gap: var(--space-stack-sm); padding-inline-start: var(--space-inset-lg); }`,
  template: `
    <div class="col" role="group" aria-label="Notification channels">
      <hlm-field orientation="horizontal">
        <input type="checkbox" hlmCheckbox [checked]="all()" [indeterminate]="some()" (change)="setAll($any($event.target).checked)" />
        <label hlmLabel>All channels</label>
      </hlm-field>
      <div class="kids">
        @for (c of channels(); track c.name) {
          <hlm-field orientation="horizontal">
            <input type="checkbox" hlmCheckbox [ngModel]="c.on" (ngModelChange)="toggle(c.name, $event)" />
            <label hlmLabel>{{ c.name }}</label>
          </hlm-field>
        }
      </div>
    </div>
  `,
})
export class CheckboxSelectAllExample {
  protected readonly channels = signal([{ name: 'Email', on: true }, { name: 'SMS', on: false }, { name: 'Push', on: true }]);
  protected readonly all = computed(() => this.channels().every((c) => c.on));
  protected readonly some = computed(() => !this.all() && this.channels().some((c) => c.on));
  protected setAll(on: boolean) { this.channels.update((l) => l.map((c) => ({ ...c, on }))); }
  protected toggle(name: string, on: boolean) { this.channels.update((l) => l.map((c) => (c.name === name ? { ...c, on } : c))); }
}
