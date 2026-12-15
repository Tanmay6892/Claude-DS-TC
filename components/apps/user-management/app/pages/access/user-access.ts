import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { type Observable, map, of } from 'rxjs';
import { HlmAccordionImports } from '@ds/helm/accordion';
import { HlmAlertImports } from '@ds/helm/alert';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmBreadcrumbImports } from '@ds/helm/breadcrumb';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCardImports } from '@ds/helm/card';
import { HlmDialogService } from '@ds/helm/dialog';
import { HlmEmptyStateImports } from '@ds/helm/empty-state';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmIcon, phArrowCounterClockwise } from '@ds/helm/icon';
import { HlmPageHeaderImports } from '@ds/helm/page-header';
import { HlmRadioGroupImports } from '@ds/helm/radio-group';
import { HlmSkeletonImports } from '@ds/helm/skeleton';
import { HlmSwitchImports } from '@ds/helm/switch';
import { HlmToastService } from '@ds/helm/toast';
import { ASSIGNABLE_ROLES, PERMISSION_GROUPS, type PermissionId, type RoleId, WORKSPACE, effectivePermissions, roleById } from '../../data/model';
import { UsersStore } from '../../data/users.store';
import { type ConfirmData, DiscardDialog } from '../../dialogs/confirm-dialogs';

@Component({
  selector: 'um-user-access',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, RouterLink, HlmPageHeaderImports, HlmBreadcrumbImports, HlmButtonImports, HlmIcon, HlmCardImports, HlmFieldImports,
    HlmRadioGroupImports, HlmAccordionImports, HlmSwitchImports, HlmBadgeImports, HlmAlertImports, HlmEmptyStateImports, HlmSkeletonImports],
  styleUrl: './user-access.css',
  templateUrl: './user-access.html',
})
export class UserAccess {
  readonly id = input.required<string>();
  protected readonly store = inject(UsersStore);
  private readonly router = inject(Router);
  private readonly toast = inject(HlmToastService);
  private readonly dialog = inject(HlmDialogService);
  protected readonly roles = ASSIGNABLE_ROLES;
  protected readonly groups = PERMISSION_GROUPS;
  protected readonly workspace = WORKSPACE;
  protected readonly resetIcon = phArrowCounterClockwise;

  protected readonly user = computed(() => this.store.byId(this.id()));
  protected readonly role = signal<RoleId>('member');
  protected readonly granted = signal<Set<PermissionId>>(new Set());
  protected readonly open = signal<string[]>(PERMISSION_GROUPS.map((g) => g.id));
  protected readonly saving = signal(false);
  private saved = false;

  private readonly defaults = computed(() => new Set(roleById(this.role()).permissions));
  protected readonly custom = computed(() => {
    const d = this.defaults(), g = this.granted();
    return d.size !== g.size || [...g].some((p) => !d.has(p));
  });
  protected readonly dirty = computed(() => {
    const u = this.user();
    if (!u) return false;
    const before = new Set(effectivePermissions(u)), now = this.granted();
    return u.role !== this.role() || before.size !== now.size || [...now].some((p) => !before.has(p));
  });
  protected readonly countIn = (g: (typeof PERMISSION_GROUPS)[number]) => g.permissions.filter((p) => this.granted().has(p.id)).length;
  protected readonly isDefault = (p: PermissionId) => this.defaults().has(p) === this.granted().has(p);
  protected readonly firstName = computed(() => this.user()?.name.split(' ')[0] ?? '');

  constructor() {
    // Load the user's current access once it is available.
    let loadedFor = '';
    effect(() => {
      const u = this.user();
      if (!u || loadedFor === u.id) return;
      loadedFor = u.id;
      untracked(() => { this.role.set(u.role); this.granted.set(new Set(effectivePermissions(u))); });
    });
  }

  protected pickRole(r: RoleId) {
    this.role.set(r);
    this.granted.set(new Set(roleById(r).permissions));
  }
  protected toggle(p: PermissionId, on: boolean) {
    this.granted.update((s) => { const n = new Set(s); on ? n.add(p) : n.delete(p); return n; });
  }
  protected resetToRole() { this.granted.set(new Set(this.defaults())); }

  protected save() {
    const u = this.user();
    if (!u || !this.dirty() || this.saving()) return;
    this.saving.set(true);
    setTimeout(() => {
      this.store.setAccess([u.id], this.role(), this.custom() ? [...this.granted()] : null);
      this.saved = true;
      this.toast.success(`Access updated for ${u.name}`, {
        description: `${roleById(this.role()).name}${this.custom() ? ' with custom permissions' : ''}. Changes apply the next time they load a page.`,
      });
      this.router.navigate(['/users', u.id]);
    }, 500);
  }

  /** Used by the route's canDeactivate guard. */
  canLeave(): Observable<boolean> {
    if (this.saved || !this.dirty()) return of(true);
    const ref = this.dialog.open<boolean, ConfirmData>(DiscardDialog, { role: 'alertdialog', data: { names: [this.user()!.name] } });
    return ref.closed.pipe(map((r) => r === true));
  }
}
