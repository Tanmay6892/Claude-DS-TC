import type { CanDeactivateFn, Routes } from '@angular/router';
import { UsersList } from './pages/users/users-list';
import { UserProfile } from './pages/profile/user-profile';
import { UserAccess } from './pages/access/user-access';
import { Roles } from './pages/roles/roles';
import { AuditLog } from './pages/audit/audit-log';

const unsavedChanges: CanDeactivateFn<UserAccess> = (page) => page.canLeave();

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'users' },
  { path: 'users', component: UsersList, title: 'Users · Lumen Labs' },
  { path: 'users/:id', component: UserProfile, title: 'Profile · Lumen Labs' },
  { path: 'users/:id/access', component: UserAccess, canDeactivate: [unsavedChanges], title: 'Role and permissions · Lumen Labs' },
  { path: 'roles', component: Roles, title: 'Roles · Lumen Labs' },
  { path: 'audit-log', component: AuditLog, title: 'Audit log · Lumen Labs' },
  { path: '**', redirectTo: 'users' },
];
