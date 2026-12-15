import { Component } from '@angular/core';
import { HlmAppShellImports } from '@ds/helm/app-shell';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon, phChartBar, phGear, phHouse, phSidebarSimple, phUsers } from '@ds/helm/icon';
import { HlmSidebarNavImports } from '@ds/helm/sidebar-nav';

// The frame of an app page. The sidebar is expanded on desktop, an icon rail on tablet and a drawer on
// mobile (resize the window); the trigger collapses, expands or opens it. Here the shell is boxed in a
// frame so it fits the docs page; in an app it fills the viewport.
@Component({
  selector: 'app-shell-basic-example',
  imports: [HlmAppShellImports, HlmSidebarNavImports, HlmButtonImports, HlmIcon],
  styles: `
    :host { display: block; width: 100%; }
    .frame { width: calc(var(--size-search-width) * 2.5); max-width: 100%; height: calc(var(--size-search-width) * 1.25); overflow: auto; border: var(--border-width-sm) solid var(--color-border-neutral-subtle); border-radius: var(--radius-lg); }
    .frame .ds-app-shell, .frame .ds-app-shell__sidebar { min-height: 100%; height: auto; }
    .frame .ds-app-shell__main { padding: var(--space-inset-lg); }
    h1 { margin: 0 0 var(--space-stack-sm); font: var(--text-heading-lg); }
    p { margin: 0; color: var(--color-foreground-neutral-subtle); }
  `,
  template: `
    <div class="frame">
      <hlm-app-shell #app="hlmAppShell">
        <hlm-app-shell-sidebar>
          <nav hlmSidebarNav aria-label="Example">
            <hlm-sidebar-nav-group>
              <a hlmSidebarNavItem href="#app-shell" aria-current="page"><hlm-icon [icon]="i.home" /><span hlmSidebarNavLabel>Home</span></a>
              <a hlmSidebarNavItem href="#app-shell"><hlm-icon [icon]="i.users" /><span hlmSidebarNavLabel>People</span></a>
              <a hlmSidebarNavItem href="#app-shell"><hlm-icon [icon]="i.reports" /><span hlmSidebarNavLabel>Reports</span></a>
              <a hlmSidebarNavItem href="#app-shell"><hlm-icon [icon]="i.settings" /><span hlmSidebarNavLabel>Settings</span></a>
            </hlm-sidebar-nav-group>
          </nav>
        </hlm-app-shell-sidebar>
        <hlm-app-shell-header>
          <button hlmBtn variant="ghost" iconOnly hlmAppShellTrigger aria-label="Toggle navigation"><hlm-icon [icon]="i.toggle" /></button>
          <hlm-app-shell-spacer />
          <button hlmBtn variant="secondary" size="sm">Help</button>
        </hlm-app-shell-header>
        <hlm-app-shell-main>
          <h1>Home</h1>
          <p>Sidebar mode: {{ app.shell.mode() }}. Viewport: {{ app.shell.viewport() }}.</p>
        </hlm-app-shell-main>
      </hlm-app-shell>
    </div>
  `,
})
export class AppShellBasicExample {
  protected readonly i = { home: phHouse, users: phUsers, reports: phChartBar, settings: phGear, toggle: phSidebarSimple };
}
