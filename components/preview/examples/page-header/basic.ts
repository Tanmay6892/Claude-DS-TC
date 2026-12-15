import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon, phDownloadSimple, phUserPlus } from '@ds/helm/icon';
import { HlmPageHeaderImports } from '@ds/helm/page-header';

// A list page: title (the page's h1), one sentence on what the page is for, and the page actions:
// one primary, the rest secondary.
@Component({
  selector: 'page-header-basic-example',
  imports: [HlmPageHeaderImports, HlmButtonImports, HlmIcon],
  styles: `:host { display: block; width: 100%; }`,
  template: `
    <hlm-page-header>
      <h1 hlmPageHeaderTitle>Users</h1>
      <p hlmPageHeaderDescription>Manage who can access Lumen Labs and what they can do.</p>
      <hlm-page-header-actions>
        <button hlmBtn variant="secondary"><hlm-icon [icon]="i.export" /> Export</button>
        <button hlmBtn><hlm-icon [icon]="i.invite" /> Invite people</button>
      </hlm-page-header-actions>
    </hlm-page-header>
  `,
})
export class PageHeaderBasicExample {
  protected readonly i = { export: phDownloadSimple, invite: phUserPlus };
}
