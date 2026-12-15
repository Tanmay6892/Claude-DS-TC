import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmTableImports } from '@ds/helm/table';
import { STATUS_BADGE, TICKETS } from './data';

// Native table markup: caption, th with scope, numbers aligned to the end. The container scrolls
// sideways on narrow screens and is a named region so keyboard users can scroll it.
@Component({
  selector: 'table-basic-example',
  imports: [HlmTableImports, HlmBadgeImports, DatePipe],
  styles: `:host { display: block; width: 100%; }`,
  template: `
    <div hlmTableContainer aria-label="Recent tickets">
      <table hlmTable>
        <caption hlmCaption>Recent tickets</caption>
        <thead hlmThead>
          <tr hlmTr><th hlmTh shrink>ID</th><th hlmTh>Subject</th><th hlmTh>Requester</th><th hlmTh>Status</th><th hlmTh align="end">Replies</th><th hlmTh align="end">Updated</th></tr>
        </thead>
        <tbody hlmTbody>
          @for (t of tickets.slice(0, 5); track t.id) {
            <tr hlmTr>
              <td hlmTd shrink>#{{ t.id }}</td>
              <td hlmTd>{{ t.subject }}</td>
              <td hlmTd>{{ t.requester }}</td>
              <td hlmTd><span hlmBadge size="sm" [variant]="badge[t.status]">{{ t.status }}</span></td>
              <td hlmTd align="end">{{ t.replies }}</td>
              <td hlmTd align="end">{{ t.updated | date: 'd MMM, HH:mm' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableBasicExample {
  protected readonly tickets = TICKETS;
  protected readonly badge = STATUS_BADGE;
}
