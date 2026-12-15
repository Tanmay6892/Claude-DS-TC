import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCardImports } from '@ds/helm/card';
import { HlmEmptyStateImports } from '@ds/helm/empty-state';
import { HlmIcon, phArrowRight } from '@ds/helm/icon';
import { HlmPageHeaderImports } from '@ds/helm/page-header';
import { HlmProgressImports } from '@ds/helm/progress';
import { HlmSkeletonImports } from '@ds/helm/skeleton';
import { ALL_PERMISSIONS, ROLES, WORKSPACE } from '../../data/model';
import { UsersStore } from '../../data/users.store';

@Component({
  selector: 'um-roles',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, HlmPageHeaderImports, HlmCardImports, HlmAvatarImports, HlmButtonImports, HlmIcon, HlmProgressImports, HlmSkeletonImports, HlmEmptyStateImports],
  styleUrl: './roles.css',
  template: `
    <hlm-page-header>
      <h1 hlmPageHeaderTitle>Roles</h1>
      <p hlmPageHeaderDescription>Each role is a set of default permissions. Fine-tune them for one person from their profile.</p>
    </hlm-page-header>
    @if (store.state() === 'loading') {
      <div class="um-roles" aria-busy="true">
        <span class="ds-visually-hidden" role="status">Loading roles</span>
        @for (r of roles; track r.id) { <hlm-skeleton variant="rect" class="um-skel-role" /> }
      </div>
    } @else if (store.state() === 'error') {
      <hlm-empty-state variant="error">
        <h2 hlmEmptyStateTitle>We couldn't load roles</h2>
        <p hlmEmptyStateDescription>The server didn't respond. Check your connection and try again.</p>
        <hlm-empty-state-actions><button hlmBtn variant="secondary" (click)="store.retry()">Try again</button></hlm-empty-state-actions>
      </hlm-empty-state>
    } @else {
      <div class="um-roles">
        @for (r of cards(); track r.id) {
          <section hlmCard [attr.aria-labelledby]="'um-role-' + r.id">
            <hlm-card-header>
              <h2 hlmCardTitle [id]="'um-role-' + r.id">{{ r.name }}</h2>
              <p hlmCardDescription>{{ r.description }}</p>
            </hlm-card-header>
            <hlm-card-content class="um-role-card__body">
              <hlm-progress size="sm" [value]="r.permissions.length" [max]="total" [label]="r.permissions.length + ' of ' + total + ' permissions'" />
              <div class="um-role-card__members">
                @if (r.members.length) {
                  <hlm-avatar-group size="xs" [max]="5" [attr.aria-label]="r.name + ' members'">
                    @for (m of r.members; track m.id) { <hlm-avatar [name]="m.name" /> }
                  </hlm-avatar-group>
                }
                <span class="um-subtle">{{ r.members.length }} {{ r.members.length === 1 ? 'person' : 'people' }}</span>
              </div>
            </hlm-card-content>
            <hlm-card-footer>
              <a hlmBtn variant="link" size="sm" routerLink="/users" [queryParams]="{ role: r.id }">View people <hlm-icon [icon]="arrow" /></a>
            </hlm-card-footer>
          </section>
        }
      </div>
    }
  `,
})
export class Roles {
  protected readonly store = inject(UsersStore);
  protected readonly roles = ROLES;
  protected readonly total = ALL_PERMISSIONS.length;
  protected readonly workspace = WORKSPACE;
  protected readonly arrow = phArrowRight;
  protected readonly cards = computed(() => ROLES.map((r) => ({ ...r, members: this.store.users().filter((u) => u.role === r.id && u.status !== 'deactivated') })));
}
