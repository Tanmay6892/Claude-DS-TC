import { Component, signal } from '@angular/core';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmIcon, phClockCounterClockwise, phGear, phShieldCheck, phUsers } from '@ds/helm/icon';
import { HlmSidebarNavImports } from '@ds/helm/sidebar-nav';

// Links in named groups. The current page carries aria-current="page" (routerLinkActive's
// ariaCurrentWhenActive="page" in an app), which is also what styles it. Meta holds a count.
@Component({
  selector: 'sidebar-nav-basic-example',
  imports: [HlmSidebarNavImports, HlmIcon, HlmAvatarImports],
  styles: `.box { width: var(--size-sidebar-width); background: var(--color-background-surface-subtle); border-radius: var(--radius-lg); }
    .brand { font: var(--text-heading-sm); } .count { color: var(--color-foreground-neutral-subtle); font: var(--text-caption-md); }`,
  template: `
    <div class="box">
      <nav hlmSidebarNav aria-label="Main">
        <hlm-sidebar-nav-header>
          <hlm-avatar name="Lumen Labs" shape="square" size="sm" decorative /><span hlmSidebarNavLabel class="brand">Lumen Labs</span>
        </hlm-sidebar-nav-header>
        <hlm-sidebar-nav-group label="People">
          @for (l of links; track l.id) {
            <a hlmSidebarNavItem href="#sidebar-nav" [attr.aria-current]="current() === l.id ? 'page' : null" (click)="$event.preventDefault(); current.set(l.id)">
              <hlm-icon [icon]="l.icon" /><span hlmSidebarNavLabel>{{ l.label }}</span>
              @if (l.count) { <span hlmSidebarNavMeta class="count">{{ l.count }}</span> }
            </a>
          }
        </hlm-sidebar-nav-group>
        <hlm-sidebar-nav-group label="Workspace">
          <a hlmSidebarNavItem href="#sidebar-nav" [attr.aria-current]="current() === 'audit' ? 'page' : null" (click)="$event.preventDefault(); current.set('audit')">
            <hlm-icon [icon]="audit" /><span hlmSidebarNavLabel>Audit log</span>
          </a>
          <a hlmSidebarNavItem href="#sidebar-nav" [attr.aria-current]="current() === 'settings' ? 'page' : null" (click)="$event.preventDefault(); current.set('settings')">
            <hlm-icon [icon]="settings" /><span hlmSidebarNavLabel>Settings</span>
          </a>
        </hlm-sidebar-nav-group>
      </nav>
    </div>
  `,
})
export class SidebarNavBasicExample {
  protected readonly current = signal('users');
  protected readonly links = [{ id: 'users', label: 'Users', icon: phUsers, count: 42 }, { id: 'roles', label: 'Roles', icon: phShieldCheck, count: 0 }];
  protected readonly audit = phClockCounterClockwise;
  protected readonly settings = phGear;
}
