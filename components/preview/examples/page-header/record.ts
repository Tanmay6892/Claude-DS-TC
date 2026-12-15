import { Component } from '@angular/core';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmBreadcrumbImports } from '@ds/helm/breadcrumb';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon, phDotsThree, phShieldCheck } from '@ds/helm/icon';
import { HlmPageHeaderImports } from '@ds/helm/page-header';

// A record page: breadcrumb above, a leading avatar, badges and facts in meta, and actions with an
// overflow menu button.
@Component({
  selector: 'page-header-record-example',
  imports: [HlmPageHeaderImports, HlmBreadcrumbImports, HlmAvatarImports, HlmBadgeImports, HlmButtonImports, HlmIcon],
  styles: `:host { display: block; width: 100%; }`,
  template: `
    <hlm-page-header>
      <nav hlmBreadcrumb>
        <ol hlmBreadcrumbList>
          <li hlmBreadcrumbItem><a hlmBreadcrumbLink href="#page-header">Users</a></li>
          <li hlmBreadcrumbSeparator></li>
          <li hlmBreadcrumbItem><span hlmBreadcrumbPage>Ananya Iyer</span></li>
        </ol>
      </nav>
      <hlm-page-header-media><hlm-avatar name="Ananya Iyer" size="xl" decorative /></hlm-page-header-media>
      <h1 hlmPageHeaderTitle>Ananya Iyer</h1>
      <p hlmPageHeaderDescription>Product Manager · Product</p>
      <hlm-page-header-meta>
        <span hlmBadge appearance="outline">Manager</span>
        <span hlmBadge dot variant="success">Active</span>
        <span>ananya.iyer&#64;lumenlabs.io</span>
      </hlm-page-header-meta>
      <hlm-page-header-actions>
        <button hlmBtn variant="secondary"><hlm-icon [icon]="i.access" /> Edit access</button>
        <button hlmBtn variant="secondary" iconOnly aria-label="More actions"><hlm-icon [icon]="i.more" /></button>
      </hlm-page-header-actions>
    </hlm-page-header>
  `,
})
export class PageHeaderRecordExample {
  protected readonly i = { access: phShieldCheck, more: phDotsThree };
}
