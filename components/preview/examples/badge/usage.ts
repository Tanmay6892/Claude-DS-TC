import { Component } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmButtonImports } from '@ds/helm/button';

// Status with a dot, counts, and sizes. A count on its own needs visually hidden text that says what it counts (aria-label on a span is ignored).
@Component({
  selector: 'badge-usage-example',
  imports: [HlmBadgeImports, HlmButtonImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); } .row { display: flex; gap: var(--space-inline-md); align-items: center; flex-wrap: wrap; }`,
  template: `
    <div class="col">
      <div class="row">
        <span hlmBadge dot variant="success">Online</span>
        <span hlmBadge dot variant="warning">Away</span>
        <span hlmBadge dot>Offline</span>
      </div>
      <div class="row">
        <button hlmBtn variant="secondary">Inbox <span hlmBadge appearance="solid" variant="danger" size="sm">5<span class="ds-visually-hidden"> unread</span></span></button>
        <span hlmBadge size="sm">sm 20px</span>
        <span hlmBadge>md 24px</span>
      </div>
    </div>
  `,
})
export class BadgeUsageExample {}
