import { Component } from '@angular/core';
import { HlmTableImports } from '@ds/helm/table';
import { TICKETS } from './data';

// Sticky header in a fixed-height container, compact rows, and more columns than fit: the
// container scrolls both ways and the header stays on top. Focus the container to scroll with keys.
@Component({
  selector: 'table-sticky-example',
  imports: [HlmTableImports],
  styles: `:host { display: block; width: 100%; } [hlmTableContainer] { max-height: 240px; } table { min-width: 1200px; }`,
  template: `
    <div hlmTableContainer aria-label="All tickets (scrollable)">
      <table hlmTable size="sm" stickyHeader>
        <caption hlmCaption class="ds-visually-hidden">All tickets</caption>
        <thead hlmThead><tr hlmTr><th hlmTh shrink>ID</th><th hlmTh>Subject</th><th hlmTh>Requester</th><th hlmTh>Priority</th><th hlmTh>Status</th><th hlmTh align="end">Replies</th></tr></thead>
        <tbody hlmTbody>
          @for (t of rows; track $index) {
            <tr hlmTr><td hlmTd shrink>#{{ t.id }}</td><td hlmTd>{{ t.subject }}</td><td hlmTd>{{ t.requester }}</td><td hlmTd>{{ t.priority }}</td><td hlmTd>{{ t.status }}</td><td hlmTd align="end">{{ t.replies }}</td></tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableStickyExample {
  protected readonly rows = [...TICKETS, ...TICKETS.map((t) => ({ ...t, id: t.id + 100 })), ...TICKETS.map((t) => ({ ...t, id: t.id + 200 }))];
}
