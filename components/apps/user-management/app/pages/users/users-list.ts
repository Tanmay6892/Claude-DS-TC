import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, effect, inject, signal, untracked } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCheckboxImports } from '@ds/helm/checkbox';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmEmptyStateImports } from '@ds/helm/empty-state';
import { HlmFilterBarImports } from '@ds/helm/filter-bar';
import {
  HlmIcon, phArrowClockwise, phCaretDownBold, phDotsThreeBold, phDownloadSimple, phEnvelopeSimple, phEye, phPencilSimple, phProhibit, phShieldCheck,
  phTrash, phUserCheck, phUserPlus, phUsersThree,
} from '@ds/helm/icon';
import { HlmPageHeaderImports } from '@ds/helm/page-header';
import { HlmPaginationImports } from '@ds/helm/pagination';
import { HlmSkeletonImports } from '@ds/helm/skeleton';
import { HlmTableImports, sortRows, type TableSort } from '@ds/helm/table';
import { HlmTooltipImports } from '@ds/helm/tooltip';
import { ASSIGNABLE_ROLES, ROLES, type RoleId, STATUS_BADGE, STATUS_LABEL, TEAMS, type User, type UserStatus, WORKSPACE, roleById } from '../../data/model';
import { UsersStore } from '../../data/users.store';
import { AgoPipe } from '../../shared/format';
import { UserActions } from '../../shared/user-actions';

const STATUSES: UserStatus[] = ['active', 'invited', 'deactivated'];
const ROLE_RANK: Record<RoleId, number> = { owner: 0, admin: 1, manager: 2, member: 3, viewer: 4 };

@Component({
  selector: 'um-users-list',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, AgoPipe, HlmPageHeaderImports, HlmButtonImports, HlmIcon, HlmFilterBarImports, HlmDropdownMenuImports,
    HlmTableImports, HlmCheckboxImports, HlmAvatarImports, HlmBadgeImports, HlmPaginationImports, HlmSkeletonImports,
    HlmEmptyStateImports, HlmTooltipImports],
  styleUrl: './users-list.css',
  templateUrl: './users-list.html',
})
export class UsersList {
  protected readonly store = inject(UsersStore);
  protected readonly actions = inject(UserActions);
  private readonly route = inject(ActivatedRoute);

  protected readonly i = {
    invite: phUserPlus, export: phDownloadSimple, more: phDotsThreeBold, view: phEye, edit: phPencilSimple, access: phShieldCheck,
    resend: phEnvelopeSimple, deactivate: phProhibit, reactivate: phUserCheck, trash: phTrash, retry: phArrowClockwise, team: phUsersThree, caret: phCaretDownBold,
  };
  protected readonly workspace = WORKSPACE;
  protected readonly roles = ROLES;
  protected readonly assignable = ASSIGNABLE_ROLES;
  protected readonly statuses = STATUSES;
  protected readonly teams = TEAMS;
  protected readonly statusLabel = STATUS_LABEL;
  protected readonly statusBadge = STATUS_BADGE;
  protected readonly roleName = (id: RoleId) => roleById(id).name;
  protected readonly skeletonRows = Array.from({ length: 8 });

  // ---------- filters ----------
  protected readonly query = signal('');
  protected readonly roleFilter = signal<Set<RoleId>>(new Set());
  protected readonly statusFilter = signal<Set<UserStatus>>(new Set());
  protected readonly teamFilter = signal<Set<string>>(new Set());
  protected readonly filterCount = computed(() => this.roleFilter().size + this.statusFilter().size + this.teamFilter().size);
  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const roles = this.roleFilter(), statuses = this.statusFilter(), teams = this.teamFilter();
    return this.store.users().filter((u) =>
      (!q || u.name.toLowerCase().includes(q) || u.email.includes(q) || u.title.toLowerCase().includes(q)) &&
      (!roles.size || roles.has(u.role)) && (!statuses.size || statuses.has(u.status)) && (!teams.size || teams.has(u.team)));
  });

  // ---------- sort + pagination ----------
  protected readonly sort = signal<TableSort | null>({ key: 'name', direction: 'ascending' });
  protected readonly sorted = computed(() => sortRows(this.filtered(), this.sort(), (u, k) =>
    k === 'role' ? ROLE_RANK[u.role] : k === 'lastActive' ? (u.lastActiveAt ?? 0) : (u[k as keyof User] as string)));
  protected readonly page = signal(1);
  protected readonly pageSize = signal(10);
  protected readonly rows = computed(() => {
    const start = (this.page() - 1) * this.pageSize();
    return this.sorted().slice(start, start + this.pageSize());
  });

  // ---------- selection ----------
  protected readonly selected = signal<Set<string>>(new Set());
  protected readonly selectedUsers = computed(() => this.store.users().filter((u) => this.selected().has(u.id) ));
  private readonly selectable = computed(() => this.rows().filter((u) => u.id !== this.store.currentUserId));
  protected readonly allOnPage = computed(() => this.selectable().length > 0 && this.selectable().every((u) => this.selected().has(u.id)));
  protected readonly someOnPage = computed(() => !this.allOnPage() && this.selectable().some((u) => this.selected().has(u.id)));
  protected readonly canReactivate = computed(() => this.selectedUsers().some((u) => u.status === 'deactivated'));
  protected readonly canDeactivate = computed(() => this.selectedUsers().some((u) => u.status !== 'deactivated'));

  protected readonly summary = computed(() => {
    const n = this.filtered().length, total = this.store.users().length;
    return n === total ? `${total} ${total === 1 ? 'person' : 'people'}` : `${n} of ${total} people`;
  });

  constructor() {
    // Deep links from the Roles page: /users?role=admin
    const role = this.route.snapshot.queryParamMap.get('role') as RoleId | null;
    if (role && ROLES.some((r) => r.id === role)) this.roleFilter.set(new Set([role]));
    const status = this.route.snapshot.queryParamMap.get('status') as UserStatus | null;
    if (status && STATUSES.includes(status)) this.statusFilter.set(new Set([status]));
    // Back to page 1 whenever the result set changes shape.
    effect(() => { this.query(); this.roleFilter(); this.statusFilter(); this.teamFilter(); this.pageSize(); untracked(() => this.page.set(1)); });
    // Drop selections that no longer exist (deleted users).
    effect(() => {
      const ids = new Set(this.store.users().map((u) => u.id));
      untracked(() => { const s = this.selected(); if ([...s].some((id) => !ids.has(id))) this.selected.set(new Set([...s].filter((id) => ids.has(id)))); });
    });
  }

  protected toggleIn<T>(sig: { update(fn: (s: Set<T>) => Set<T>): void }, v: T) {
    sig.update((s) => { const n = new Set(s); n.has(v) ? n.delete(v) : n.add(v); return n; });
  }
  protected clearRoles() { this.roleFilter.set(new Set()); }
  protected clearFilters() { this.query.set(''); this.roleFilter.set(new Set()); this.statusFilter.set(new Set()); this.teamFilter.set(new Set()); }

  protected toggle(id: string) { this.toggleIn(this.selected, id); }
  protected toggleAll() {
    const ids = this.selectable().map((u) => u.id);
    this.selected.update((s) => { const n = new Set(s); const all = this.allOnPage(); ids.forEach((id) => (all ? n.delete(id) : n.add(id))); return n; });
  }
  protected clearSelection() { this.selected.set(new Set()); }

  protected bulkRole(role: RoleId) { this.actions.changeRole(this.selectedUsers(), role, () => this.clearSelection()); }
  protected bulkDeactivate() { this.actions.deactivate(this.selectedUsers().filter((u) => u.status !== 'deactivated'), () => this.clearSelection()); }
  protected bulkReactivate() { this.actions.reactivate(this.selectedUsers().filter((u) => u.status === 'deactivated'), () => this.clearSelection()); }
  protected bulkDelete() { this.actions.remove(this.selectedUsers(), () => this.clearSelection()); }
}
