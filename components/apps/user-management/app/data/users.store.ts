// In-memory store for the prototype: signals, a simulated network and a scenario switch so every
// state (loading, empty, error) can be reached from the app itself.
import { Injectable, computed, signal } from '@angular/core';
import {
  CURRENT_USER_ID, type ActivityEvent, type ActivityKind, type PermissionId, type RoleId, type User,
  roleById, seedActivity, seedUsers,
} from './model';

export type Scenario = 'sample' | 'empty' | 'loading' | 'error';
export type LoadState = 'loading' | 'ready' | 'error';

const LATENCY = 700;

@Injectable({ providedIn: 'root' })
export class UsersStore {
  private readonly _seed = seedUsers();
  private readonly _users = signal<User[]>(this._seed);
  private readonly _activity = signal<ActivityEvent[]>(seedActivity(this._seed));
  private readonly _state = signal<LoadState>('loading');
  private _timer: ReturnType<typeof setTimeout> | undefined;
  private _eventId = 0;

  readonly scenario = signal<Scenario>('sample');
  readonly state = this._state.asReadonly();
  readonly currentUserId = CURRENT_USER_ID;

  /** Users as the server would return them for the current scenario. */
  readonly users = computed(() => (this.scenario() === 'empty' ? this._users().filter((u) => u.id === CURRENT_USER_ID) : this._users()));
  readonly activity = this._activity.asReadonly();
  readonly currentUser = computed(() => this._users().find((u) => u.id === CURRENT_USER_ID)!);
  readonly counts = computed(() => {
    const list = this.users();
    return { total: list.length, active: list.filter((u) => u.status === 'active').length, invited: list.filter((u) => u.status === 'invited').length };
  });

  constructor() { this.load(); }

  load() {
    clearTimeout(this._timer);
    this._state.set('loading');
    if (this.scenario() === 'loading') return;
    this._timer = setTimeout(() => this._state.set(this.scenario() === 'error' ? 'error' : 'ready'), LATENCY);
  }

  setScenario(s: Scenario) { this.scenario.set(s); this.load(); }

  /** Retry after an error: the second attempt succeeds, as a recovered connection would. */
  retry() { if (this.scenario() === 'error') this.scenario.set('sample'); this.load(); }

  byId(id: string) { return this._users().find((u) => u.id === id); }
  activityFor(id: string) { return this._activity().filter((e) => e.userId === id); }
  emailTaken(email: string) { return this._users().some((u) => u.email.toLowerCase() === email.toLowerCase()); }

  invite(emails: string[], role: RoleId, team: string): User[] {
    const now = Date.now();
    const me = this.currentUser().name;
    const added = emails.map((email, i): User => {
      const local = email.split('@')[0].replace(/[._-]+/g, ' ').trim();
      return {
        id: `n${now}-${i}`, email, name: local.replace(/\b\w/g, (c) => c.toUpperCase()) || email,
        title: '', team, location: '', phone: '', role, status: 'invited', permissions: null,
        joinedAt: now, lastActiveAt: null, invitedAt: now, invitedBy: me, mfa: false,
      };
    });
    this._users.update((list) => [...added, ...list]);
    added.forEach((u) => this._log(u.id, 'invited', `Invited as ${roleById(role).name}`, `By ${me} to ${team}`));
    if (this.scenario() === 'empty') this.scenario.set('sample');
    return added;
  }

  update(id: string, patch: Partial<Pick<User, 'name' | 'title' | 'team' | 'phone' | 'location'>>) {
    this._patch([id], () => patch);
    this._log(id, 'profile', 'Profile updated', Object.keys(patch).length === 1 ? `Changed ${Object.keys(patch)[0]}` : 'Changed details');
  }

  setAccess(ids: string[], role: RoleId, permissions: PermissionId[] | null) {
    const before = this._snapshot(ids);
    this._patch(ids, (u) => ({ role, permissions }));
    for (const u of before) {
      if (u.role !== role) this._log(u.id, 'role', `Role changed to ${roleById(role).name}`, `From ${roleById(u.role).name}`);
      else if (permissions) this._log(u.id, 'permissions', 'Permissions customised', `${permissions.length} permissions`);
      else if (u.permissions) this._log(u.id, 'permissions', 'Permissions reset to role defaults', roleById(role).name);
    }
    return before;
  }

  setStatus(ids: string[], status: 'active' | 'deactivated') {
    const before = this._snapshot(ids);
    this._patch(ids, () => ({ status }));
    ids.forEach((id) => this._log(id, status === 'active' ? 'reactivated' : 'deactivated',
      status === 'active' ? 'Account reactivated' : 'Account deactivated', status === 'active' ? 'Access restored' : 'Signed out of all devices'));
    return before;
  }

  resendInvite(id: string) {
    this._patch([id], () => ({ invitedAt: Date.now() }));
    this._log(id, 'invite-resent', 'Invitation resent', 'Expires in 7 days');
  }

  remove(ids: string[]) {
    const removed = this._snapshot(ids);
    this._users.update((list) => list.filter((u) => !ids.includes(u.id)));
    return removed;
  }

  /** Put users back exactly as they were (undo). */
  restore(users: User[]) {
    this._users.update((list) => {
      const byId = new Map(users.map((u) => [u.id, u]));
      const kept = list.map((u) => byId.get(u.id) ?? u);
      const missing = users.filter((u) => !list.some((x) => x.id === u.id));
      return [...missing, ...kept];
    });
  }

  private _snapshot(ids: string[]) { return this._users().filter((u) => ids.includes(u.id)).map((u) => ({ ...u })); }
  private _patch(ids: string[], fn: (u: User) => Partial<User>) {
    this._users.update((list) => list.map((u) => (ids.includes(u.id) ? { ...u, ...fn(u) } : u)));
  }
  private _log(userId: string, kind: ActivityKind, title: string, detail: string) {
    const e: ActivityEvent = { id: `x${this._eventId++}`, userId, kind, title, detail, at: Date.now(), actor: this.currentUser().name };
    this._activity.update((list) => [e, ...list]);
  }
}
