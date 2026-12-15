import { Component, computed, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';

@Component({
  selector: 'dropdown-menu-radio-example',
  imports: [HlmButtonImports, HlmDropdownMenuImports, HlmIcon],
  template: `
    <button hlmBtn variant="secondary" [hlmDropdownMenuTrigger]="menu">Sort: {{ label() }} <hlm-icon name="chevron-down" /></button>

    <ng-template #menu>
      <hlm-dropdown-menu>
        <hlm-dropdown-menu-group>
          <hlm-dropdown-menu-label inset>Sort tickets by</hlm-dropdown-menu-label>
          @for (option of options; track option.value) {
            <button hlmDropdownMenuRadio [checked]="sort() === option.value" (triggered)="sort.set(option.value)">
              <hlm-dropdown-menu-radio-indicator /> {{ option.label }}
            </button>
          }
        </hlm-dropdown-menu-group>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class DropdownMenuRadioExample {
  protected readonly options = [
    { value: 'newest', label: 'Newest first' },
    { value: 'oldest', label: 'Oldest first' },
    { value: 'priority', label: 'Priority' },
    { value: 'updated', label: 'Last updated' },
  ];
  protected readonly sort = signal('newest');
  protected readonly label = computed(() => this.options.find((o) => o.value === this.sort())?.label);
}
