import { Component } from '@angular/core';
import { HlmBreadcrumbImports } from '@ds/helm/breadcrumb';

// The parts: a nav landmark, an ordered list, links for ancestors, and the current page as plain
// text with aria-current="page". Separators are hidden from screen readers.
@Component({
  selector: 'breadcrumb-basic-example',
  imports: [HlmBreadcrumbImports],
  template: `
    <nav hlmBreadcrumb>
      <ol hlmBreadcrumbList>
        <li hlmBreadcrumbItem><a hlmBreadcrumbLink href="#breadcrumb">Support</a></li>
        <li hlmBreadcrumbSeparator></li>
        <li hlmBreadcrumbItem><a hlmBreadcrumbLink href="#breadcrumb">Views</a></li>
        <li hlmBreadcrumbSeparator></li>
        <li hlmBreadcrumbItem><span hlmBreadcrumbPage>Urgent – unassigned</span></li>
      </ol>
    </nav>
  `,
})
export class BreadcrumbBasicExample {}
