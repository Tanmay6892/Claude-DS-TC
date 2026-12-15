// Helm Breadcrumb. Helm-only parts like Spartan's, plus a convenience trail that collapses the middle.
// Parts:
//   <nav hlmBreadcrumb>                         nav landmark, aria-label "Breadcrumb"
//     <ol hlmBreadcrumbList>
//       <li hlmBreadcrumbItem><a hlmBreadcrumbLink href="/">Home</a></li>
//       <li hlmBreadcrumbSeparator></li>
//       <li hlmBreadcrumbItem><span hlmBreadcrumbPage>Ticket #4521</span></li>   aria-current="page"
// Or let the trail render and collapse a list of items:
//   <hlm-breadcrumb-trail [items]="[{ label: 'Home', href: '/' }, …, { label: 'Ticket #4521' }]" [maxVisible]="4" />
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, computed, input, output } from '@angular/core';
import { HlmButton } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmIcon, phCaretRightBold, phDotsThreeBold } from '@ds/helm/icon';

@Directive({ selector: 'nav[hlmBreadcrumb]', host: { class: 'ds-breadcrumb', '[attr.aria-label]': 'ariaLabel()' } })
export class HlmBreadcrumb {
  /** Name of the nav landmark. Keep "Breadcrumb" unless the page has two trails. */
  readonly ariaLabel = input('Breadcrumb', { alias: 'aria-label' });
}

@Directive({ selector: 'ol[hlmBreadcrumbList]', host: { class: 'ds-breadcrumb__list' } })
export class HlmBreadcrumbList {}

@Directive({ selector: 'li[hlmBreadcrumbItem]', host: { class: 'ds-breadcrumb__item' } })
export class HlmBreadcrumbItem {}

/** A link to an ancestor page. Works on <a href> and <a routerLink>. */
@Directive({ selector: 'a[hlmBreadcrumbLink]', host: { class: 'ds-breadcrumb__link' } })
export class HlmBreadcrumbLink {}

/** The current page: not a link, aria-current="page". */
@Directive({ selector: '[hlmBreadcrumbPage]', host: { class: 'ds-breadcrumb__page', 'aria-current': 'page' } })
export class HlmBreadcrumbPage {}

/** Chevron between items. Decorative: hidden from assistive tech, since the list already gives the order. */
@Component({
  selector: 'li[hlmBreadcrumbSeparator]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmIcon],
  host: { class: 'ds-breadcrumb__separator', role: 'presentation', 'aria-hidden': 'true' },
  template: `<ng-content><hlm-icon [icon]="_chevron" /></ng-content>`,
})
export class HlmBreadcrumbSeparator { protected readonly _chevron = phCaretRightBold; }

export interface BreadcrumbItem { label: string; href?: string; }

/** Renders items as a trail. Past maxVisible, the middle collapses into a "Show more" menu. */
@Component({
  selector: 'hlm-breadcrumb-trail',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmBreadcrumb, HlmBreadcrumbList, HlmBreadcrumbItem, HlmBreadcrumbLink, HlmBreadcrumbPage, HlmBreadcrumbSeparator, HlmButton, HlmIcon, HlmDropdownMenuImports],
  host: { style: 'display: block; min-width: 0' },
  template: `
    <nav hlmBreadcrumb [aria-label]="ariaLabel()">
      <ol hlmBreadcrumbList>
        @for (part of _parts(); track $index; let last = $last) {
          <li hlmBreadcrumbItem>
            @if (part.kind === 'more') {
              <button hlmBtn variant="ghost" size="sm" iconOnly class="ds-breadcrumb__more" [attr.aria-label]="moreLabel() + ' (' + part.hidden.length + ')'" [hlmDropdownMenuTrigger]="more">
                <hlm-icon [icon]="_more" />
              </button>
              <ng-template #more>
                <hlm-dropdown-menu>
                  @for (h of part.hidden; track $index) {
                    <a hlmDropdownMenuItem [attr.href]="h.href ?? null" (triggered)="_menuGo(h)">{{ h.label }}</a>
                  }
                </hlm-dropdown-menu>
              </ng-template>
            } @else if (last) {
              <span hlmBreadcrumbPage>{{ part.item.label }}</span>
            } @else {
              <a hlmBreadcrumbLink [attr.href]="part.item.href ?? null" (click)="navigate.emit({ item: part.item, event: $event })">{{ part.item.label }}</a>
            }
          </li>
          @if (!last) { <li hlmBreadcrumbSeparator></li> }
        }
      </ol>
    </nav>
  `,
})
export class HlmBreadcrumbTrail {
  protected readonly _more = phDotsThreeBold;
  /** Ancestors first, current page last (its href is ignored). */
  readonly items = input.required<BreadcrumbItem[]>();
  /** Items shown before collapsing: the first, a "more" menu, then the last ones. Minimum 3. */
  readonly maxVisible = input(4);
  readonly ariaLabel = input('Breadcrumb');
  /** Accessible name of the collapse button; the count is added. */
  readonly moreLabel = input('Show more pages');
  /** Fires when a link is chosen. In an SPA, call event.preventDefault() and route yourself. */
  readonly navigate = output<{ item: BreadcrumbItem; event: Event }>();

  // Menu items are links, but the menu handles Enter itself, so follow the link unless an SPA cancels.
  protected _menuGo(item: BreadcrumbItem) {
    const event = new Event('navigate', { cancelable: true });
    this.navigate.emit({ item, event });
    if (!event.defaultPrevented && item.href) window.location.assign(item.href);
  }

  protected readonly _parts = computed(() => {
    const items = this.items();
    const max = Math.max(3, this.maxVisible());
    type Part = { kind: 'item'; item: BreadcrumbItem } | { kind: 'more'; hidden: BreadcrumbItem[] };
    if (items.length <= max) return items.map((item): Part => ({ kind: 'item', item }));
    const tail = max - 2; // first + more + tail
    return [
      { kind: 'item', item: items[0] } as Part,
      { kind: 'more', hidden: items.slice(1, items.length - tail) } as Part,
      ...items.slice(items.length - tail).map((item): Part => ({ kind: 'item', item })),
    ];
  });
}
