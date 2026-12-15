import { Component } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCardImports } from '@ds/helm/card';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon } from '@ds/helm/icon';

// Every part: header with title, description and a top-end action, content, footer with actions.
@Component({
  selector: 'card-basic-example',
  imports: [HlmCardImports, HlmButtonImports, HlmBadgeImports, HlmDropdownMenuImports, HlmIcon],
  styles: `section { width: 380px; } dl { display: grid; grid-template-columns: auto 1fr; gap: var(--space-stack-xs) var(--space-inline-md); margin: 0; } dt { color: var(--color-foreground-neutral-subtle); } dd { margin: 0; }`,
  template: `
    <section hlmCard aria-labelledby="card-req-title">
      <hlm-card-header>
        <h3 hlmCardTitle id="card-req-title">Asha Rao</h3>
        <p hlmCardDescription>Requester · Acme Retail</p>
        <hlm-card-action>
          <button hlmBtn variant="ghost" size="sm" iconOnly aria-label="Requester actions" [hlmDropdownMenuTrigger]="menu"><hlm-icon name="dots-three" /></button>
          <ng-template #menu>
            <hlm-dropdown-menu>
              <button hlmDropdownMenuItem>View profile</button>
              <button hlmDropdownMenuItem>Merge with another user</button>
            </hlm-dropdown-menu>
          </ng-template>
        </hlm-card-action>
      </hlm-card-header>
      <hlm-card-content>
        <dl>
          <dt>Plan</dt><dd><span hlmBadge variant="info" size="sm">Enterprise</span></dd>
          <dt>Email</dt><dd>asha&#64;acme.com</dd>
          <dt>Open tickets</dt><dd>3</dd>
        </dl>
      </hlm-card-content>
      <hlm-card-footer>
        <button hlmBtn variant="secondary" size="sm">View tickets</button>
        <button hlmBtn variant="ghost" size="sm">Send email</button>
      </hlm-card-footer>
    </section>
  `,
})
export class CardBasicExample {}
