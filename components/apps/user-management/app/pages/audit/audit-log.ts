import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCardImports } from '@ds/helm/card';
import { HlmEmptyStateImports } from '@ds/helm/empty-state';
import { HlmFilterBarImports } from '@ds/helm/filter-bar';
import { HlmPageHeaderImports } from '@ds/helm/page-header';
import { HlmSkeletonImports } from '@ds/helm/skeleton';
import { HlmTimelineImports } from '@ds/helm/timeline';
import { WORKSPACE } from '../../data/model';
import { UsersStore } from '../../data/users.store';
import { ACTIVITY_ICON, ACTIVITY_VARIANT, IsoPipe, StampPipe } from '../../shared/format';

@Component({
  selector: 'um-audit-log',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IsoPipe, StampPipe, HlmPageHeaderImports, HlmCardImports, HlmFilterBarImports, HlmTimelineImports, HlmEmptyStateImports, HlmButtonImports, HlmSkeletonImports],
  styleUrl: './audit-log.css',
  template: `
    <hlm-page-header>
      <h1 hlmPageHeaderTitle>Audit log</h1>
      <p hlmPageHeaderDescription>Every sign-in and access change in {{ workspace }}, newest first.</p>
    </hlm-page-header>
    @if (store.state() === 'loading') {
      <div aria-busy="true" class="um-audit"><span class="ds-visually-hidden" role="status">Loading audit log</span><hlm-skeleton [lines]="6" /></div>
    } @else if (store.state() === 'error') {
      <hlm-empty-state variant="error">
        <h2 hlmEmptyStateTitle>We couldn't load the audit log</h2>
        <p hlmEmptyStateDescription>The server didn't respond. Check your connection and try again.</p>
        <hlm-empty-state-actions><button hlmBtn variant="secondary" (click)="store.retry()">Try again</button></hlm-empty-state-actions>
      </hlm-empty-state>
    } @else {
      <div class="um-audit">
        <hlm-filter-bar aria-label="Filter the audit log">
          <hlm-filter-search label="Search the audit log" placeholder="Search by person or event" [(query)]="query" />
          <hlm-filter-bar-end><span hlmFilterBarSummary>{{ events().length }} events</span></hlm-filter-bar-end>
        </hlm-filter-bar>
        <section hlmCard aria-label="Events">
          <hlm-card-content>
            @if (events().length) {
              <ol hlmTimeline aria-label="Events">
                @for (e of events(); track e.id) {
                  <li hlmTimelineItem [icon]="icon[e.kind]" [variant]="variant[e.kind] ?? 'neutral'">
                    <p hlmTimelineTitle><a class="um-link" [routerLink]="['/users', e.userId]">{{ e.name }}</a> · {{ e.title }}</p>
                    <p hlmTimelineDescription>{{ e.detail }}@if (e.actor !== e.name) { · by {{ e.actor }} }</p>
                    <time hlmTimelineTime [attr.datetime]="e.at | iso">{{ e.at | stamp }}</time>
                  </li>
                }
              </ol>
            } @else {
              <hlm-empty-state variant="no-results" size="sm">
                <h2 hlmEmptyStateTitle>No events match “{{ query() }}”</h2>
                <p hlmEmptyStateDescription>Try a person's name or an event such as "role" or "signed in".</p>
                <hlm-empty-state-actions><button hlmBtn variant="secondary" size="sm" (click)="query.set('')">Clear search</button></hlm-empty-state-actions>
              </hlm-empty-state>
            }
          </hlm-card-content>
        </section>
      </div>
    }
  `,
})
export class AuditLog {
  protected readonly store = inject(UsersStore);
  protected readonly workspace = WORKSPACE;
  protected readonly icon = ACTIVITY_ICON;
  protected readonly variant = ACTIVITY_VARIANT;
  protected readonly query = signal('');
  protected readonly events = computed(() => {
    const names = new Map(this.store.users().map((u) => [u.id, u.name]));
    const q = this.query().trim().toLowerCase();
    return this.store.activity()
      .filter((e) => names.has(e.userId))
      .map((e) => ({ ...e, name: names.get(e.userId)! }))
      .filter((e) => !q || `${e.name} ${e.title} ${e.detail} ${e.actor}`.toLowerCase().includes(q))
      .slice(0, 60);
  });
}
