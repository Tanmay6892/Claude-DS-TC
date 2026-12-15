import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmEmptyStateImports } from '@ds/helm/empty-state';
import { HlmIcon, phArrowClockwise, phUserPlus, phUsersThree } from '@ds/helm/icon';

// The three reasons a view can be empty, each with its own next step: start (empty), widen the search
// (no-results) and retry (error).
@Component({
  selector: 'empty-state-variants-example',
  imports: [HlmEmptyStateImports, HlmButtonImports, HlmIcon],
  styles: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(var(--size-search-width), 1fr)); gap: var(--space-stack-md); width: 100%; }
    .grid > * { border: var(--border-width-sm) solid var(--color-border-neutral-subtle); border-radius: var(--radius-lg); }`,
  template: `
    <div class="grid">
      <hlm-empty-state variant="empty" [icon]="i.team" size="sm">
        <h3 hlmEmptyStateTitle>Bring your team in</h3>
        <p hlmEmptyStateDescription>Invite the people you work with and pick a role for each.</p>
        <hlm-empty-state-actions><button hlmBtn size="sm"><hlm-icon [icon]="i.invite" /> Invite people</button></hlm-empty-state-actions>
      </hlm-empty-state>
      <hlm-empty-state variant="no-results" size="sm" role="none">
        <h3 hlmEmptyStateTitle>No one matches “zed”</h3>
        <p hlmEmptyStateDescription>Check the spelling or clear the filters to see everyone.</p>
        <hlm-empty-state-actions><button hlmBtn variant="secondary" size="sm">Clear filters</button></hlm-empty-state-actions>
      </hlm-empty-state>
      <hlm-empty-state variant="error" size="sm" role="none">
        <h3 hlmEmptyStateTitle>We couldn't load your people</h3>
        <p hlmEmptyStateDescription>The server didn't respond. Your data is safe.</p>
        <hlm-empty-state-actions><button hlmBtn variant="secondary" size="sm"><hlm-icon [icon]="i.retry" /> Try again</button></hlm-empty-state-actions>
      </hlm-empty-state>
    </div>
  `,
})
export class EmptyStateVariantsExample {
  protected readonly i = { team: phUsersThree, invite: phUserPlus, retry: phArrowClockwise };
}
