import { Component } from '@angular/core';
import { HlmBreadcrumbImports, type BreadcrumbItem } from '@ds/helm/breadcrumb';

// Deep trails collapse the middle into a menu: the first item, "…", then the last ones. The menu is a
// Dropdown Menu, so it has the same keyboard support. Long labels truncate with an ellipsis.
@Component({
  selector: 'breadcrumb-collapsed-example',
  imports: [HlmBreadcrumbImports],
  template: `<hlm-breadcrumb-trail [items]="items" [maxVisible]="4" />`,
})
export class BreadcrumbCollapsedExample {
  protected readonly items: BreadcrumbItem[] = [
    { label: 'Admin center', href: '#breadcrumb' },
    { label: 'Objects and rules', href: '#breadcrumb' },
    { label: 'Business rules', href: '#breadcrumb' },
    { label: 'Triggers', href: '#breadcrumb' },
    { label: 'Notify requester and CCs of comment update', href: '#breadcrumb' },
    { label: 'Edit trigger' },
  ];
}
