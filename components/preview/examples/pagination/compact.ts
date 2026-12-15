import { Component, signal } from '@angular/core';
import { HlmPaginationImports } from '@ds/helm/pagination';

// For narrow spaces (cards, side panels, phones): compact shows "Page 3 of 12" between previous and next,
// and showLabels=false makes those icon-only with the same accessible names. size="sm" fits tables.
@Component({
  selector: 'pagination-compact-example',
  imports: [HlmPaginationImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); justify-items: start; }`,
  template: `
    <div class="col">
      <hlm-pagination aria-label="Comments pages" variant="compact" [(page)]="page" [pageCount]="12" />
      <hlm-pagination aria-label="Attachments pages" variant="compact" size="sm" [showLabels]="false" [(page)]="page" [pageCount]="12" />
      <hlm-pagination aria-label="Macros pages" size="sm" [(page)]="page" [pageCount]="12" [showLabels]="false" />
    </div>
  `,
})
export class PaginationCompactExample {
  protected readonly page = signal(3);
}
