import { Component } from '@angular/core';
import { HlmIcon, phClockCounterClockwise, phShieldCheck, phUsers } from '@ds/helm/icon';
import { HlmSidebarNavImports } from '@ds/helm/sidebar-nav';
import { HlmTooltipImports } from '@ds/helm/tooltip';

// Rail mode: any ancestor with data-sidebar="rail" (the app shell sets it on tablet widths) hides labels
// visually, keeps them for screen readers, and centres the icons. Add a tooltip with the same label.
@Component({
  selector: 'sidebar-nav-rail-example',
  imports: [HlmSidebarNavImports, HlmIcon, HlmTooltipImports],
  styles: `.box { width: var(--size-sidebar-rail); background: var(--color-background-surface-subtle); border-radius: var(--radius-lg); }`,
  template: `
    <div class="box" data-sidebar="rail">
      <nav hlmSidebarNav aria-label="Main (rail)">
        <hlm-sidebar-nav-group label="People">
          <a hlmSidebarNavItem href="#sidebar-nav" aria-current="page" hlmTooltipTrigger="Users" tooltipSide="right"><hlm-icon [icon]="i.users" /><span hlmSidebarNavLabel>Users</span></a>
          <a hlmSidebarNavItem href="#sidebar-nav" hlmTooltipTrigger="Roles" tooltipSide="right"><hlm-icon [icon]="i.roles" /><span hlmSidebarNavLabel>Roles</span></a>
          <a hlmSidebarNavItem href="#sidebar-nav" hlmTooltipTrigger="Audit log" tooltipSide="right"><hlm-icon [icon]="i.audit" /><span hlmSidebarNavLabel>Audit log</span></a>
        </hlm-sidebar-nav-group>
      </nav>
    </div>
  `,
})
export class SidebarNavRailExample {
  protected readonly i = { users: phUsers, roles: phShieldCheck, audit: phClockCounterClockwise };
}
