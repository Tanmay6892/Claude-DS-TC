// The actions people can take on users, shared by the list and the profile: each opens the right
// dialog, updates the store and confirms with a toast (with Undo where it can be undone).
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { HlmDialogService } from '@ds/helm/dialog';
import { HlmToastService } from '@ds/helm/toast';
import { type RoleId, type User, WORKSPACE, roleById } from '../data/model';
import { UsersStore } from '../data/users.store';
import { DeactivateDialog, DeleteDialog, type ConfirmData } from '../dialogs/confirm-dialogs';
import { EditDetailsDialog, type DetailsPatch } from '../dialogs/edit-details-dialog';
import { InviteDialog, type InviteResult } from '../dialogs/invite-dialog';

const who = (users: User[]) => (users.length === 1 ? users[0].name : `${users.length} people`);

@Injectable({ providedIn: 'root' })
export class UserActions {
  private readonly store = inject(UsersStore);
  private readonly dialog = inject(HlmDialogService);
  private readonly toast = inject(HlmToastService);
  private readonly router = inject(Router);

  invite() {
    this.dialog.open<InviteResult>(InviteDialog).closed.subscribe((r) => {
      if (!r) return;
      this.store.invite(r.emails, r.role, r.team);
      const n = r.emails.length;
      this.toast.success(n === 1 ? `Invitation sent to ${r.emails[0]}` : `${n} invitations sent`, {
        description: `They'll join ${WORKSPACE} as ${roleById(r.role).name}${n === 1 ? '' : 's'} in ${r.team}.`,
      });
    });
  }

  editDetails(user: User) {
    this.dialog.open<DetailsPatch, User>(EditDetailsDialog, { data: user }).closed.subscribe((patch) => {
      if (!patch) return;
      this.store.update(user.id, patch);
      this.toast.success('Details updated', { description: `${patch.name}'s profile now shows the new details.` });
    });
  }

  deactivate(users: User[], done?: () => void) {
    const data: ConfirmData = { names: users.map((u) => u.name) };
    this.dialog.open<boolean, ConfirmData>(DeactivateDialog, { role: 'alertdialog', data }).closed.subscribe((ok) => {
      if (!ok) return;
      const before = this.store.setStatus(users.map((u) => u.id), 'deactivated');
      done?.();
      this.toast.show({
        title: `${who(users)} deactivated`,
        description: 'Their access is removed. Reactivate them from their profile at any time.',
        action: { label: 'Undo', onClick: () => { this.store.restore(before); this.toast.neutral('Deactivation undone'); } },
      });
    });
  }

  reactivate(users: User[], done?: () => void) {
    this.store.setStatus(users.map((u) => u.id), 'active');
    done?.();
    this.toast.success(`${who(users)} reactivated`, { description: `Access to ${WORKSPACE} is restored with the same role.` });
  }

  remove(users: User[], done?: () => void) {
    const data: ConfirmData = { names: users.map((u) => u.name) };
    this.dialog.open<boolean, ConfirmData>(DeleteDialog, { role: 'alertdialog', data, autoFocus: 'input' }).closed.subscribe((ok) => {
      if (!ok) return;
      this.store.remove(users.map((u) => u.id));
      done?.();
      this.toast.neutral(`${who(users)} deleted`, { description: 'Their projects now belong to you.' });
    });
  }

  resendInvite(user: User) {
    this.store.resendInvite(user.id);
    this.toast.success(`Invitation resent to ${user.email}`, { description: 'The new link expires in 7 days.' });
  }

  changeRole(users: User[], role: RoleId, done?: () => void) {
    const targets = users.filter((u) => u.role !== role && u.role !== 'owner');
    if (!targets.length) { this.toast.info(`Already ${roleById(role).name}`, { description: 'Nothing to change.' }); return; }
    const before = this.store.setAccess(targets.map((u) => u.id), role, null);
    done?.();
    this.toast.show({
      variant: 'success',
      title: `${who(targets)} ${targets.length === 1 ? 'is' : 'are'} now ${roleById(role).name}${targets.length === 1 ? '' : 's'}`,
      action: { label: 'Undo', onClick: () => { this.store.restore(before); this.toast.neutral('Role change undone'); } },
    });
  }

  export(count: number) {
    this.toast.info('Export started', { description: `We'll email you a CSV of ${count} ${count === 1 ? 'person' : 'people'} in a minute.` });
  }

  open(user: User) { this.router.navigate(['/users', user.id]); }
  editAccess(user: User) { this.router.navigate(['/users', user.id, 'access']); }
}
