import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';

type Column = 'status' | 'assignee' | 'priority' | 'sla';

// Checkbox items stay open after a toggle (keepOpen defaults to true), so people can tick several.
@Component({
  selector: 'dropdown-menu-checkbox-example',
  imports: [HlmButtonImports, HlmDropdownMenuImports, HlmIcon],
  template: `
    <button hlmBtn variant="secondary" [hlmDropdownMenuTrigger]="menu">Columns <hlm-icon name="chevron-down" /></button>

    <ng-template #menu>
      <hlm-dropdown-menu>
        <hlm-dropdown-menu-group>
          <hlm-dropdown-menu-label inset>Show columns</hlm-dropdown-menu-label>
          <button hlmDropdownMenuCheckbox [checked]="cols().status" (triggered)="toggle('status')">
            <hlm-dropdown-menu-checkbox-indicator /> Status
          </button>
          <button hlmDropdownMenuCheckbox [checked]="cols().assignee" (triggered)="toggle('assignee')">
            <hlm-dropdown-menu-checkbox-indicator /> Assignee
          </button>
          <button hlmDropdownMenuCheckbox [checked]="cols().priority" (triggered)="toggle('priority')">
            <hlm-dropdown-menu-checkbox-indicator /> Priority
          </button>
          <button hlmDropdownMenuCheckbox [checked]="cols().sla" disabled>
            <hlm-dropdown-menu-checkbox-indicator /> SLA (upgrade)
          </button>
        </hlm-dropdown-menu-group>
        <hlm-dropdown-menu-separator />
        <button hlmDropdownMenuItem inset (triggered)="reset()">Reset to default</button>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class DropdownMenuCheckboxExample {
  protected readonly cols = signal<Record<Column, boolean>>({ status: true, assignee: true, priority: false, sla: false });
  protected toggle(key: Column) { this.cols.update((c) => ({ ...c, [key]: !c[key] })); }
  protected reset() { this.cols.set({ status: true, assignee: true, priority: false, sla: false }); }
}
