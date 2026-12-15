// Domain model and sample data for the User Management prototype. Everything here is fictional.
import type { BadgeVariant } from '@ds/helm/badge';

export type RoleId = 'owner' | 'admin' | 'manager' | 'member' | 'viewer';
export type UserStatus = 'active' | 'invited' | 'deactivated';
export type PermissionId =
  | 'users.view' | 'users.invite' | 'users.edit' | 'users.deactivate' | 'roles.manage'
  | 'projects.view' | 'projects.create' | 'projects.edit' | 'projects.delete'
  | 'billing.view' | 'billing.manage'
  | 'settings.view' | 'settings.manage' | 'integrations.manage' | 'audit.view';

export interface Role { id: RoleId; name: string; description: string; permissions: PermissionId[] }
export interface Permission { id: PermissionId; name: string; description: string }
export interface PermissionGroup { id: string; name: string; permissions: Permission[] }

export interface User {
  id: string;
  name: string;
  email: string;
  title: string;
  team: string;
  location: string;
  phone: string;
  role: RoleId;
  status: UserStatus;
  /** Extra or removed permissions on top of the role. null = role defaults. */
  permissions: PermissionId[] | null;
  joinedAt: number;
  lastActiveAt: number | null;
  invitedAt: number | null;
  invitedBy: string | null;
  mfa: boolean;
}

export type ActivityKind = 'sign-in' | 'invited' | 'joined' | 'role' | 'permissions' | 'profile' | 'deactivated' | 'reactivated' | 'mfa' | 'password' | 'invite-resent';
export interface ActivityEvent { id: string; userId: string; kind: ActivityKind; title: string; detail: string; at: number; actor: string }

export const WORKSPACE = 'Lumen Labs';
export const CURRENT_USER_ID = 'u1';
export const TEAMS = ['Design', 'Engineering', 'Product', 'Marketing', 'Sales', 'Customer success', 'Finance', 'Operations'] as const;

export const PERMISSION_GROUPS: PermissionGroup[] = [
  { id: 'people', name: 'People and access', permissions: [
    { id: 'users.view', name: 'View people', description: 'See everyone in the workspace and their roles.' },
    { id: 'users.invite', name: 'Invite people', description: 'Send invitations to new members.' },
    { id: 'users.edit', name: 'Edit profiles', description: 'Change names, job titles and teams.' },
    { id: 'users.deactivate', name: 'Deactivate and delete people', description: 'Remove access for other members.' },
    { id: 'roles.manage', name: 'Manage roles and permissions', description: 'Change what each person can do.' },
  ] },
  { id: 'projects', name: 'Projects', permissions: [
    { id: 'projects.view', name: 'View projects', description: 'Open every project shared with their teams.' },
    { id: 'projects.create', name: 'Create projects', description: 'Start new projects and invite collaborators.' },
    { id: 'projects.edit', name: 'Edit projects', description: 'Change project content, members and settings.' },
    { id: 'projects.delete', name: 'Delete projects', description: 'Permanently remove projects and their files.' },
  ] },
  { id: 'billing', name: 'Billing', permissions: [
    { id: 'billing.view', name: 'View billing', description: 'See the plan, invoices and usage.' },
    { id: 'billing.manage', name: 'Manage billing', description: 'Change the plan and payment method.' },
  ] },
  { id: 'workspace', name: 'Workspace', permissions: [
    { id: 'settings.view', name: 'View settings', description: 'See workspace settings and security policies.' },
    { id: 'settings.manage', name: 'Change settings', description: 'Edit the workspace name, domain and security policies.' },
    { id: 'integrations.manage', name: 'Manage integrations', description: 'Connect and remove apps such as Slack and Jira.' },
    { id: 'audit.view', name: 'View audit log', description: 'See a record of every change in the workspace.' },
  ] },
];
export const ALL_PERMISSIONS: PermissionId[] = PERMISSION_GROUPS.flatMap((g) => g.permissions.map((p) => p.id));

export const ROLES: Role[] = [
  { id: 'owner', name: 'Owner', description: 'Full control, including billing and deleting the workspace.', permissions: [...ALL_PERMISSIONS] },
  { id: 'admin', name: 'Admin', description: 'Manages people, roles and workspace settings.', permissions: ALL_PERMISSIONS.filter((p) => p !== 'billing.manage') },
  { id: 'manager', name: 'Manager', description: 'Runs projects and invites people to their teams.', permissions: ['users.view', 'users.invite', 'users.edit', 'projects.view', 'projects.create', 'projects.edit', 'projects.delete', 'settings.view'] },
  { id: 'member', name: 'Member', description: 'Works on projects they are part of.', permissions: ['users.view', 'projects.view', 'projects.create', 'projects.edit'] },
  { id: 'viewer', name: 'Viewer', description: 'Can look at projects but not change them.', permissions: ['users.view', 'projects.view'] },
];
export const roleById = (id: RoleId) => ROLES.find((r) => r.id === id)!;
export const ASSIGNABLE_ROLES = ROLES.filter((r) => r.id !== 'owner');

export const STATUS_LABEL: Record<UserStatus, string> = { active: 'Active', invited: 'Invited', deactivated: 'Deactivated' };
export const STATUS_BADGE: Record<UserStatus, BadgeVariant> = { active: 'success', invited: 'info', deactivated: 'neutral' };

export const effectivePermissions = (u: User): PermissionId[] => u.permissions ?? roleById(u.role).permissions;
export const isCustomised = (u: User) => {
  if (!u.permissions) return false;
  const base = new Set(roleById(u.role).permissions);
  return u.permissions.length !== base.size || u.permissions.some((p) => !base.has(p));
};

// ---------- sample data ----------
const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const NOW = Date.now();

const PEOPLE: [string, string, string, string, RoleId, UserStatus][] = [
  ['Riya Kapoor', 'Head of Operations', 'Operations', 'Bengaluru, India', 'owner', 'active'],
  ['Arjun Mehta', 'Engineering Manager', 'Engineering', 'Pune, India', 'admin', 'active'],
  ['Sara Lindqvist', 'Product Designer', 'Design', 'Stockholm, Sweden', 'member', 'active'],
  ['Kabir Shah', 'Senior Engineer', 'Engineering', 'Mumbai, India', 'member', 'active'],
  ['Ananya Iyer', 'Product Manager', 'Product', 'Chennai, India', 'manager', 'active'],
  ['Daniel Okafor', 'Account Executive', 'Sales', 'Lagos, Nigeria', 'member', 'active'],
  ['Meera Nair', 'Design Lead', 'Design', 'Kochi, India', 'manager', 'active'],
  ['Lucas Moreau', 'Frontend Engineer', 'Engineering', 'Lyon, France', 'member', 'invited'],
  ['Priya Sharma', 'Finance Lead', 'Finance', 'Delhi, India', 'admin', 'active'],
  ['Hannah Weber', 'Content Strategist', 'Marketing', 'Berlin, Germany', 'member', 'active'],
  ['Rohan Gupta', 'Support Specialist', 'Customer success', 'Jaipur, India', 'member', 'deactivated'],
  ['Aisha Rahman', 'Data Analyst', 'Product', 'Dubai, UAE', 'viewer', 'active'],
  ['Vikram Rao', 'Backend Engineer', 'Engineering', 'Hyderabad, India', 'member', 'active'],
  ['Emily Carter', 'Marketing Manager', 'Marketing', 'London, UK', 'manager', 'active'],
  ['Nikhil Joshi', 'QA Engineer', 'Engineering', 'Indore, India', 'member', 'invited'],
  ['Sofia Rossi', 'UX Researcher', 'Design', 'Milan, Italy', 'member', 'active'],
  ['Aditya Verma', 'Sales Manager', 'Sales', 'Gurugram, India', 'manager', 'active'],
  ['Grace Kim', 'Customer Success Lead', 'Customer success', 'Seoul, South Korea', 'manager', 'active'],
  ['Ishaan Malhotra', 'DevOps Engineer', 'Engineering', 'Noida, India', 'admin', 'active'],
  ['Neha Kulkarni', 'Visual Designer', 'Design', 'Pune, India', 'member', 'active'],
  ['Omar Haddad', 'Solutions Engineer', 'Sales', 'Amman, Jordan', 'member', 'deactivated'],
  ['Tara Singh', 'Product Marketing Manager', 'Marketing', 'Chandigarh, India', 'member', 'active'],
  ['Yuki Tanaka', 'Mobile Engineer', 'Engineering', 'Osaka, Japan', 'member', 'active'],
  ['Farhan Ali', 'Support Specialist', 'Customer success', 'Lucknow, India', 'member', 'invited'],
  ['Chloe Martin', 'Recruiter', 'Operations', 'Paris, France', 'viewer', 'active'],
  ['Siddharth Bose', 'Engineering Intern', 'Engineering', 'Kolkata, India', 'viewer', 'active'],
  ['Lina Petrova', 'Accountant', 'Finance', 'Sofia, Bulgaria', 'member', 'active'],
  ['Manav Desai', 'Growth Marketer', 'Marketing', 'Ahmedabad, India', 'member', 'active'],
  ['Zara Thompson', 'Office Manager', 'Operations', 'Toronto, Canada', 'member', 'deactivated'],
  ['Karthik Subramanian', 'Staff Engineer', 'Engineering', 'Bengaluru, India', 'member', 'active'],
  ['Pooja Reddy', 'Product Designer', 'Design', 'Hyderabad, India', 'member', 'active'],
  ['Mateo García', 'Sales Development Rep', 'Sales', 'Madrid, Spain', 'member', 'invited'],
  ['Divya Menon', 'Technical Writer', 'Product', 'Thiruvananthapuram, India', 'member', 'active'],
  ['Ben Foster', 'Security Engineer', 'Engineering', 'Austin, USA', 'admin', 'active'],
  ['Kavya Pillai', 'Customer Success Manager', 'Customer success', 'Mysuru, India', 'member', 'active'],
  ['Rahul Saxena', 'Payroll Specialist', 'Finance', 'Bhopal, India', 'viewer', 'active'],
  ['Noor Siddiqui', 'Brand Designer', 'Design', 'Karachi, Pakistan', 'member', 'active'],
  ['Elena Popescu', 'Partnerships Manager', 'Sales', 'Bucharest, Romania', 'manager', 'active'],
  ['Aman Chawla', 'Platform Engineer', 'Engineering', 'Delhi, India', 'member', 'active'],
  ['Shreya Ghosh', 'Operations Analyst', 'Operations', 'Kolkata, India', 'member', 'active'],
  ['Jonas Berg', 'Product Manager', 'Product', 'Oslo, Norway', 'manager', 'invited'],
  ['Tanvi Patil', 'Support Lead', 'Customer success', 'Nagpur, India', 'manager', 'active'],
];

const slug = (name: string) => name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z ]/g, '').split(' ');
// Deterministic pseudo-random numbers, so the prototype looks the same on every load.
const rand = (seed: number) => { const x = Math.sin(seed * 9301 + 49297) * 233280; return x - Math.floor(x); };

export function seedUsers(): User[] {
  return PEOPLE.map(([name, title, team, location, role, status], i) => {
    const [first, last] = slug(name);
    const joined = NOW - Math.round((30 + rand(i + 1) * 700) * DAY);
    const invited = status === 'invited' ? NOW - Math.round((1 + rand(i + 7) * 6) * DAY) : null;
    return {
      id: `u${i + 1}`,
      name,
      email: `${first}.${last}@lumenlabs.io`,
      title, team, location,
      phone: i % 4 === 3 ? '' : `+91 9${String(Math.floor(rand(i + 3) * 1e9)).padStart(9, '0')}`,
      role, status,
      permissions: i === 4 ? [...roleById('manager').permissions, 'audit.view'] : null,
      joinedAt: status === 'invited' ? invited! : joined,
      lastActiveAt: status === 'invited' ? null : i === 0 ? NOW - 2 * 60_000 : NOW - Math.round(rand(i + 11) * (status === 'deactivated' ? 90 : 14) * DAY + HOUR),
      invitedAt: invited,
      invitedBy: status === 'invited' ? 'Riya Kapoor' : null,
      mfa: status !== 'invited' && rand(i + 5) > 0.3,
    };
  });
}

const DEVICES = ['Chrome on macOS', 'Safari on iPhone', 'Edge on Windows', 'Firefox on Ubuntu', 'Chrome on Android'];

export function seedActivity(users: User[]): ActivityEvent[] {
  const out: ActivityEvent[] = [];
  let n = 0;
  const push = (u: User, kind: ActivityKind, title: string, detail: string, at: number, actor = 'Riya Kapoor') =>
    out.push({ id: `e${n++}`, userId: u.id, kind, title, detail, at: Math.min(at, NOW - 30 * 60_000), actor });
  users.forEach((u, i) => {
    if (u.status === 'invited') {
      push(u, 'invited', `Invited as ${roleById(u.role).name}`, `By ${u.invitedBy} to ${u.team}`, u.invitedAt!);
      return;
    }
    push(u, 'joined', `Joined ${WORKSPACE}`, `Accepted an invitation from Riya Kapoor`, u.joinedAt, u.name);
    if (u.mfa) push(u, 'mfa', 'Turned on two-factor authentication', 'Authenticator app', u.joinedAt + 2 * HOUR, u.name);
    if (u.role !== 'member' && u.role !== 'owner') push(u, 'role', `Role changed to ${roleById(u.role).name}`, 'From Member', u.joinedAt + Math.round(rand(i + 2) * 20 + 5) * DAY);
    if (u.permissions) push(u, 'permissions', 'Permissions customised', 'Added: View audit log', NOW - 6 * DAY);
    if (i % 3 === 0) push(u, 'profile', 'Profile updated', `Job title set to ${u.title}`, u.joinedAt + 40 * DAY, u.name);
    if (i % 5 === 1) push(u, 'password', 'Password reset', 'Requested from the sign-in page', NOW - Math.round(rand(i + 9) * 25 + 3) * DAY, u.name);
    if (u.status === 'deactivated') push(u, 'deactivated', 'Account deactivated', 'Signed out of all devices', (u.lastActiveAt ?? NOW) + HOUR);
    const signIns = u.status === 'deactivated' ? 1 : 3;
    for (let k = 0; k < signIns; k++) {
      const at = (u.lastActiveAt ?? NOW) - k * Math.round(1 + rand(i + k) * 3) * DAY;
      push(u, 'sign-in', `Signed in from ${DEVICES[(i + k) % DEVICES.length]}`, u.location, at, u.name);
    }
  });
  return out.sort((a, b) => b.at - a.at);
}
