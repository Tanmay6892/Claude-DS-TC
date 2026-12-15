import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { HlmAppShellImports } from '@ds/helm/app-shell';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon, phClockCounterClockwise, phMoon, phShieldCheck, phSidebarSimple, phSun, phUser, phUsers } from '@ds/helm/icon';
import { HlmSidebarNavImports } from '@ds/helm/sidebar-nav';
import { HlmToastImports } from '@ds/helm/toast';
import { HlmTooltipImports } from '@ds/helm/tooltip';
import { WORKSPACE } from './data/model';
import { type Scenario, UsersStore } from './data/users.store';
import { ThemeService } from './shared/theme';

@Component({
  selector: 'um-root',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, HlmAppShellImports, HlmSidebarNavImports, HlmButtonImports, HlmIcon,
    HlmAvatarImports, HlmDropdownMenuImports, HlmTooltipImports, HlmToastImports],
  styleUrl: './app.css',
  template: `
    <a class="um-skip-link" href="#main" (click)="focusMain($event)">Skip to content</a>
    <hlm-app-shell #app="hlmAppShell">
      <hlm-app-shell-sidebar>
        <nav hlmSidebarNav aria-label="Main">
          <hlm-sidebar-nav-header>
            <hlm-avatar [name]="workspace" shape="square" size="sm" decorative />
            <span hlmSidebarNavLabel class="um-brand">{{ workspace }}</span>
          </hlm-sidebar-nav-header>
          <hlm-sidebar-nav-group label="People">
            <a hlmSidebarNavItem routerLink="/users" routerLinkActive ariaCurrentWhenActive="page"
              hlmTooltipTrigger="Users" tooltipSide="right" [tooltipDisabled]="app.shell.mode() !== 'rail'">
              <hlm-icon [icon]="icons.users" /><span hlmSidebarNavLabel>Users</span>
              @if (store.state() === 'ready') { <span hlmSidebarNavMeta class="um-nav-count">{{ store.counts().total }}</span> }
            </a>
            <a hlmSidebarNavItem routerLink="/roles" routerLinkActive ariaCurrentWhenActive="page"
              hlmTooltipTrigger="Roles" tooltipSide="right" [tooltipDisabled]="app.shell.mode() !== 'rail'">
              <hlm-icon [icon]="icons.roles" /><span hlmSidebarNavLabel>Roles</span>
            </a>
          </hlm-sidebar-nav-group>
          <hlm-sidebar-nav-group label="Workspace">
            <a hlmSidebarNavItem routerLink="/audit-log" routerLinkActive ariaCurrentWhenActive="page"
              hlmTooltipTrigger="Audit log" tooltipSide="right" [tooltipDisabled]="app.shell.mode() !== 'rail'">
              <hlm-icon [icon]="icons.audit" /><span hlmSidebarNavLabel>Audit log</span>
            </a>
          </hlm-sidebar-nav-group>
        </nav>
      </hlm-app-shell-sidebar>

      <hlm-app-shell-header>
        <button hlmBtn variant="ghost" iconOnly hlmAppShellTrigger [attr.aria-label]="app.shell.mode() === 'drawer' ? 'Open navigation' : app.shell.mode() === 'rail' ? 'Expand navigation' : 'Collapse navigation'"
          [hlmTooltipTrigger]="app.shell.mode() === 'drawer' ? 'Open navigation' : app.shell.mode() === 'rail' ? 'Expand navigation' : 'Collapse navigation'" tooltipSide="bottom">
          <hlm-icon [icon]="icons.sidebar" />
        </button>
        <span class="um-appbar-title">{{ workspace }}</span>
        <hlm-app-shell-spacer />
        <button hlmBtn variant="ghost" iconOnly [attr.aria-label]="themeLabel()" [hlmTooltipTrigger]="themeLabel()" tooltipSide="bottom" (click)="theme.toggle()">
          <hlm-icon [icon]="theme.theme() === 'dark' ? icons.sun : icons.moon" />
        </button>
        <button hlmBtn variant="ghost" iconOnly class="um-account" [hlmDropdownMenuTrigger]="account" align="end" aria-label="Account and prototype settings">
          <hlm-avatar [name]="store.currentUser().name" size="sm" decorative />
        </button>
        <ng-template #account>
          <hlm-dropdown-menu>
            <hlm-dropdown-menu-group>
              <hlm-dropdown-menu-label>
                <span class="um-account__name">{{ store.currentUser().name }}</span>
                <span class="um-account__email">{{ store.currentUser().email }}</span>
              </hlm-dropdown-menu-label>
              <button hlmDropdownMenuItem (triggered)="router.navigate(['/users', store.currentUserId])"><hlm-icon [icon]="icons.user" /> Your profile</button>
              <button hlmDropdownMenuItem (triggered)="theme.toggle()"><hlm-icon [icon]="theme.theme() === 'dark' ? icons.sun : icons.moon" /> {{ themeLabel() }}</button>
            </hlm-dropdown-menu-group>
            <hlm-dropdown-menu-separator />
            <hlm-dropdown-menu-group>
              <hlm-dropdown-menu-label inset>Prototype data</hlm-dropdown-menu-label>
              @for (s of scenarios; track s.id) {
                <button hlmDropdownMenuRadio [checked]="store.scenario() === s.id" (triggered)="store.setScenario(s.id)">
                  <hlm-dropdown-menu-radio-indicator /> {{ s.label }}
                </button>
              }
            </hlm-dropdown-menu-group>
          </hlm-dropdown-menu>
        </ng-template>
      </hlm-app-shell-header>

      <hlm-app-shell-main id="main">
        <router-outlet />
      </hlm-app-shell-main>
    </hlm-app-shell>
    <hlm-toaster />
  `,
})
export class App {
  protected readonly store = inject(UsersStore);
  protected readonly theme = inject(ThemeService);
  protected readonly router = inject(Router);
  protected readonly workspace = WORKSPACE;
  protected readonly icons = { users: phUsers, roles: phShieldCheck, audit: phClockCounterClockwise, sidebar: phSidebarSimple, sun: phSun, moon: phMoon, user: phUser };
  protected readonly themeLabel = computed(() => (this.theme.theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'));
  protected readonly scenarios: { id: Scenario; label: string }[] = [
    { id: 'sample', label: 'Sample data' },
    { id: 'empty', label: 'New workspace' },
    { id: 'loading', label: 'Slow connection' },
    { id: 'error', label: 'Server error' },
  ];
  constructor() {
    // New page (not the first load): move focus to the main region so keyboard and screen reader users
    // start at the top of it.
    let first = true;
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      if (first) { first = false; return; }
      document.getElementById('main')?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    });
  }

  protected focusMain(e: Event) { e.preventDefault(); document.getElementById('main')?.focus(); }
}
