import { Component, signal } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmTabsImports } from '@ds/helm/tabs';

// Automatic activation (default): arrow keys move and select at once. Use it when panels render instantly.
@Component({
  selector: 'tabs-basic-example',
  imports: [HlmTabsImports, HlmBadgeImports],
  styles: `:host { display: block; width: 100%; max-width: 640px; } p { margin: 0; }`,
  template: `
    <hlm-tabs [(value)]="tab">
      <hlm-tabs-list aria-label="Ticket #4521">
        <button hlmTabsTrigger="conversation">Conversation</button>
        <button hlmTabsTrigger="details">Details</button>
        <button hlmTabsTrigger="activity">Activity <span hlmBadge size="sm">12<span class="ds-visually-hidden"> events</span></span></button>
        <button hlmTabsTrigger="related">Related tickets</button>
      </hlm-tabs-list>
      <div hlmTabsContent="conversation"><p>Asha: The export button does nothing on Safari 18. Chrome works.</p></div>
      <div hlmTabsContent="details"><p>Priority High · Group Billing · Created 14 Dec, 10:42</p></div>
      <div hlmTabsContent="activity"><p>12 events, newest first. Status changed to Open by Ravi.</p></div>
      <div hlmTabsContent="related"><p>2 tickets mention Safari export.</p></div>
    </hlm-tabs>
    <p class="text-caption-md" style="margin-top: var(--space-stack-sm)">Selected: {{ tab() }}</p>
  `,
})
export class TabsBasicExample {
  protected readonly tab = signal('conversation');
}
