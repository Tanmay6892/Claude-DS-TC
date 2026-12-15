import { Component, signal } from '@angular/core';
import { HlmAccordionImports } from '@ds/helm/accordion';
import { HlmBadgeImports } from '@ds/helm/badge';

// type="multiple" in the contained look: settings sections that people compare side by side.
// A disabled item stays focusable (aria-disabled) so its existence is still announced.
@Component({
  selector: 'accordion-multiple-example',
  imports: [HlmAccordionImports, HlmBadgeImports],
  styles: `:host { display: block; width: 100%; max-width: 560px; } p { margin: 0; }`,
  template: `
    <hlm-accordion type="multiple" variant="contained" [(value)]="open">
      <hlm-accordion-item value="notifications">
        <h3 hlmAccordionHeading><button hlmAccordionTrigger>Notifications</button></h3>
        <hlm-accordion-content><p>Email me when a ticket is assigned to me or a requester replies.</p></hlm-accordion-content>
      </hlm-accordion-item>
      <hlm-accordion-item value="signature">
        <h3 hlmAccordionHeading><button hlmAccordionTrigger>Signature</button></h3>
        <hlm-accordion-content><p>Asha Rao · Support lead, Acme Retail</p></hlm-accordion-content>
      </hlm-accordion-item>
      <hlm-accordion-item value="sso" disabled>
        <h3 hlmAccordionHeading><button hlmAccordionTrigger>Single sign-on <span hlmBadge size="sm">Enterprise</span></button></h3>
        <hlm-accordion-content><p>Available on the Enterprise plan.</p></hlm-accordion-content>
      </hlm-accordion-item>
    </hlm-accordion>
  `,
})
export class AccordionMultipleExample {
  protected readonly open = signal<string[]>(['notifications', 'signature']);
}
