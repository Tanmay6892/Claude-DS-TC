import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';

// (triggered) fires on click, Enter or Space. The trigger emits opened/closed for analytics or state.
@Component({
  selector: 'dropdown-menu-events-example',
  imports: [HlmButtonImports, HlmDropdownMenuImports, HlmIcon],
  template: `
    <button hlmBtn variant="outline" align="end" [hlmDropdownMenuTrigger]="menu"
      (hlmDropdownMenuOpened)="open.set(true)" (hlmDropdownMenuClosed)="open.set(false)">
      Export <hlm-icon name="chevron-down" />
    </button>
    <span class="text-caption-md">Open: {{ open() }} · Last selected: {{ last() }}</span>

    <ng-template #menu>
      <hlm-dropdown-menu>
        <button hlmDropdownMenuItem (triggered)="last.set('CSV')">CSV</button>
        <button hlmDropdownMenuItem (triggered)="last.set('Excel')">Excel</button>
        <button hlmDropdownMenuItem (triggered)="last.set('PDF')">PDF</button>
      </hlm-dropdown-menu>
    </ng-template>
  `,
})
export class DropdownMenuEventsExample {
  protected readonly open = signal(false);
  protected readonly last = signal('nothing yet');
}
