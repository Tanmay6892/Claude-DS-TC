import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HlmAlertImports } from '@ds/helm/alert';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmBreadcrumbImports } from '@ds/helm/breadcrumb';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCardImports } from '@ds/helm/card';
import { HlmDescriptionListImports } from '@ds/helm/description-list';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmEmptyStateImports } from '@ds/helm/empty-state';
import {
  HlmIcon, phArrowLeft, phCheck, phDotsThreeBold, phEnvelopeSimple, phMinus, phPencilSimple, phProhibit, phShieldCheck, phTrash,
  phUserCheck, phUserMinus,
} from '@ds/helm/icon';
import { HlmPageHeaderImports } from '@ds/helm/page-header';
import { HlmSkeletonImports } from '@ds/helm/skeleton';
import { HlmTabsImports } from '@ds/helm/tabs';
import { HlmTimelineImports } from '@ds/helm/timeline';
import { PERMISSION_GROUPS, STATUS_BADGE, STATUS_LABEL, WORKSPACE, effectivePermissions, isCustomised, roleById } from '../../data/model';
import { UsersStore } from '../../data/users.store';
import { ACTIVITY_ICON, ACTIVITY_VARIANT, AgoPipe, DayPipe, IsoPipe, StampPipe } from '../../shared/format';
import { UserActions } from '../../shared/user-actions';

@Component({
  selector: 'um-user-profile',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, AgoPipe, DayPipe, IsoPipe, StampPipe, HlmPageHeaderImports, HlmBreadcrumbImports, HlmAvatarImports, HlmBadgeImports,
    HlmButtonImports, HlmIcon, HlmDropdownMenuImports, HlmTabsImports, HlmCardImports, HlmDescriptionListImports, HlmTimelineImports,
    HlmAlertImports, HlmSkeletonImports, HlmEmptyStateImports],
  styleUrl: './user-profile.css',
  templateUrl: './user-profile.html',
})
export class UserProfile {
  /** Route param, bound by withComponentInputBinding(). */
  readonly id = input.required<string>();
  protected readonly store = inject(UsersStore);
  protected readonly actions = inject(UserActions);
  private readonly router = inject(Router);
  protected readonly i = {
    more: phDotsThreeBold, edit: phPencilSimple, access: phShieldCheck, resend: phEnvelopeSimple, deactivate: phProhibit,
    reactivate: phUserCheck, trash: phTrash, back: phArrowLeft, yes: phCheck, no: phMinus, missing: phUserMinus,
  };
  protected readonly workspace = WORKSPACE;
  protected readonly statusLabel = STATUS_LABEL;
  protected readonly statusBadge = STATUS_BADGE;
  protected readonly tab = signal('overview');

  protected readonly user = computed(() => this.store.byId(this.id()));
  protected readonly isMe = computed(() => this.id() === this.store.currentUserId);
  protected readonly role = computed(() => { const u = this.user(); return u ? roleById(u.role) : null; });
  protected readonly custom = computed(() => { const u = this.user(); return !!u && isCustomised(u); });
  protected readonly granted = computed(() => { const u = this.user(); return new Set(u ? effectivePermissions(u) : []); });
  protected readonly groups = PERMISSION_GROUPS;
  protected readonly grantedIn = (g: (typeof PERMISSION_GROUPS)[number]) => g.permissions.filter((p) => this.granted().has(p.id)).length;
  protected readonly activity = computed(() => this.store.activityFor(this.id()));
  protected readonly recent = computed(() => this.activity().slice(0, 4));
  protected readonly icon = ACTIVITY_ICON;
  protected readonly variant = ACTIVITY_VARIANT;
  protected readonly firstName = computed(() => this.user()?.name.split(' ')[0] ?? '');

  protected remove() {
    const u = this.user();
    if (u) this.actions.remove([u], () => this.router.navigate(['/users']));
  }
}
