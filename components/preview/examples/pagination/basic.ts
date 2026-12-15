import { Component, signal } from '@angular/core';
import { HlmPaginationImports } from '@ds/helm/pagination';

// Total and page size give the page count. The summary is announced politely when the page changes,
// because focus stays on the button you pressed. Changing the page size keeps the first row in view.
@Component({
  selector: 'pagination-basic-example',
  imports: [HlmPaginationImports],
  template: `
    <hlm-pagination aria-label="Tickets pages" [(page)]="page" [(pageSize)]="pageSize" [total]="312" showSummary [pageSizeOptions]="[10, 25, 50]" />
    <p class="text-caption-md" style="margin: var(--space-stack-sm) 0 0">Page {{ page() }}, {{ pageSize() }} per page</p>
  `,
})
export class PaginationBasicExample {
  protected readonly page = signal(7);
  protected readonly pageSize = signal(10);
}
