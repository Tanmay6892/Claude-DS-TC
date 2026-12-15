// Helm Page header: the top of a page. Optional breadcrumb, an optional leading avatar or icon, the
// page title (the page's h1), a description, a row of meta (badges, facts) and the page's actions.
// Helm only. On mobile (html[data-viewport="mobile"], set by the app shell) actions move under the title.
//   <hlm-page-header>
//     <nav hlmBreadcrumb>…</nav>
//     <hlm-page-header-media><hlm-avatar name="Asha Rao" size="xl" /></hlm-page-header-media>
//     <h1 hlmPageHeaderTitle>Asha Rao</h1>
//     <p hlmPageHeaderDescription>asha.rao@acme.com</p>
//     <hlm-page-header-meta><span hlmBadge>Admin</span></hlm-page-header-meta>
//     <hlm-page-header-actions><button hlmBtn>Invite users</button></hlm-page-header-actions>
//   </hlm-page-header>
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'hlm-page-header',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ds-page-header' },
  template: `
    <ng-content select="nav, hlm-breadcrumb-trail, [hlmPageHeaderNav]" />
    <div class="ds-page-header__row">
      <ng-content select="hlm-page-header-media" />
      <div class="ds-page-header__text"><ng-content /></div>
      <ng-content select="hlm-page-header-actions" />
    </div>
  `,
})
export class HlmPageHeader {}

/** The page title. Use an h1: one per page. */
@Directive({ selector: '[hlmPageHeaderTitle]', host: { class: 'ds-page-header__title' } })
export class HlmPageHeaderTitle {}

/** One sentence under the title: what this page is for, or the record's key fact. */
@Directive({ selector: '[hlmPageHeaderDescription]', host: { class: 'ds-page-header__description' } })
export class HlmPageHeaderDescription {}

/** Badges and short facts under the title. */
@Directive({ selector: 'hlm-page-header-meta', host: { class: 'ds-page-header__meta' } })
export class HlmPageHeaderMeta {}

/** Leading avatar or icon for record pages. */
@Directive({ selector: 'hlm-page-header-media', host: { class: 'ds-page-header__media' } })
export class HlmPageHeaderMedia {}

/** The page's actions: at most one primary button, the rest secondary or in a menu. */
@Directive({ selector: 'hlm-page-header-actions', host: { class: 'ds-page-header__actions' } })
export class HlmPageHeaderActions {}

/** Wrap any custom element in this to put it in the breadcrumb slot. */
@Directive({ selector: '[hlmPageHeaderNav]', host: { class: 'ds-page-header__nav' } })
export class HlmPageHeaderNav {}
