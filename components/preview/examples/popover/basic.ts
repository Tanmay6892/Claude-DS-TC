import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';
import { HlmPopoverImports } from '@ds/helm/popover';

// Extra detail on demand, anchored to its trigger. Focus moves into the popover; Escape closes it and
// returns focus to the trigger; a click outside closes it. Tab past the end continues on the page.
@Component({
  selector: 'popover-basic-example',
  imports: [HlmButtonImports, HlmIcon, HlmPopoverImports],
  styles: `dl { display: grid; grid-template-columns: auto 1fr; gap: var(--space-stack-xs) var(--space-inline-md); margin: 0; } dt { color: var(--color-foreground-neutral-subtle); } dd { margin: 0; }`,
  template: `
    <hlm-popover>
      <button hlmBtn variant="secondary" brnPopoverTrigger><hlm-icon name="info" /> SLA details</button>
      <hlm-popover-content *brnPopoverContent showClose>
        <hlm-popover-header>
          <h3 hlmPopoverTitle>Enterprise SLA</h3>
          <p hlmPopoverDescription>Applies to every ticket from Acme Retail.</p>
        </hlm-popover-header>
        <dl>
          <dt>First reply</dt><dd>1 hour</dd>
          <dt>Next reply</dt><dd>4 hours</dd>
          <dt>Resolution</dt><dd>2 business days</dd>
        </dl>
        <a href="#sla-policies">View all SLA policies</a>
      </hlm-popover-content>
    </hlm-popover>
  `,
})
export class PopoverBasicExample {}
