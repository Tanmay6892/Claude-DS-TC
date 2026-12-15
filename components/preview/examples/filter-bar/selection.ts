import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmFilterBarImports } from '@ds/helm/filter-bar';

// While rows are selected, show the selection bar in place of the filter bar: how many, the bulk actions,
// and Clear selection. The count is a live region, so changes are announced.
@Component({
  selector: 'filter-bar-selection-example',
  imports: [HlmFilterBarImports, HlmButtonImports],
  styles: `:host { display: block; width: 100%; }`,
  template: `
    @if (count()) {
      <hlm-filter-bar-selection aria-label="Bulk actions">
        <span role="status">{{ count() }} selected</span>
        <button hlmBtn variant="secondary" size="sm">Change role</button>
        <button hlmBtn variant="secondary" size="sm">Deactivate</button>
        <hlm-filter-bar-end><button hlmBtn variant="ghost" size="sm" (click)="count.set(0)">Clear selection</button></hlm-filter-bar-end>
      </hlm-filter-bar-selection>
    } @else {
      <button hlmBtn variant="secondary" (click)="count.set(3)">Select 3 rows</button>
    }
  `,
})
export class FilterBarSelectionExample {
  protected readonly count = signal(3);
}
