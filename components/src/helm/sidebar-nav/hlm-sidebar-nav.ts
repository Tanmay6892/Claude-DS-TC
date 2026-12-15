// Helm Sidebar nav: the app's primary navigation, a list of links in labelled groups. Helm only: the
// links are native <a> elements (routerLink works), and the current page is marked with
// aria-current="page", which is also what styles it. Inside hlm-app-shell the labels hide in rail mode.
//   <nav hlmSidebarNav aria-label="Main">
//     <hlm-sidebar-nav-header>…brand or workspace switcher…</hlm-sidebar-nav-header>
//     <hlm-sidebar-nav-group label="People">
//       <a hlmSidebarNavItem routerLink="/users" routerLinkActive ariaCurrentWhenActive="page">
//         <hlm-icon [icon]="phUsers" /><span hlmSidebarNavLabel>Users</span>
//       </a>
//     </hlm-sidebar-nav-group>
//     <hlm-sidebar-nav-footer>…</hlm-sidebar-nav-footer>
//   </nav>
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, input } from '@angular/core';

let nextId = 0;

@Directive({ selector: 'nav[hlmSidebarNav]', host: { class: 'ds-sidebar-nav' } })
export class HlmSidebarNav {}

/** Top slot: product mark, workspace name or switcher. */
@Directive({ selector: 'hlm-sidebar-nav-header', host: { class: 'ds-sidebar-nav__header' } })
export class HlmSidebarNavHeader {}

/** Bottom slot, pinned to the end of the sidebar: help, account, collapse. */
@Directive({ selector: 'hlm-sidebar-nav-footer', host: { class: 'ds-sidebar-nav__footer' } })
export class HlmSidebarNavFooter {}

/** A group of links with an optional visible label, exposed as a named group. */
@Component({
  selector: 'hlm-sidebar-nav-group',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ds-sidebar-nav__group', role: 'group', '[attr.aria-labelledby]': 'label() ? _id : null' },
  template: `
    @if (label()) { <span class="ds-sidebar-nav__group-label" [id]="_id">{{ label() }}</span> }
    <ng-content />
  `,
})
export class HlmSidebarNavGroup {
  /** Group heading, short: People, Workspace. Leave empty for the first, unnamed group. */
  readonly label = input('');
  protected readonly _id = `ds-sidebar-nav-group-${nextId++}`;
}

/** A link. Mark the current page with aria-current="page" (routerLinkActive's ariaCurrentWhenActive). */
@Directive({ selector: 'a[hlmSidebarNavItem], button[hlmSidebarNavItem]', host: { class: 'ds-sidebar-nav__item' } })
export class HlmSidebarNavItem {}

/** The link text. Hidden visually (but still read) when the sidebar is a rail. */
@Directive({ selector: '[hlmSidebarNavLabel]', host: { class: 'ds-sidebar-nav__label' } })
export class HlmSidebarNavLabel {}

/** Trailing slot in an item: a count badge or a shortcut. Hidden in rail mode. */
@Directive({ selector: '[hlmSidebarNavMeta]', host: { class: 'ds-sidebar-nav__meta' } })
export class HlmSidebarNavMeta {}
