import { Component, signal } from '@angular/core';
import { HlmAccordionImports } from '@ds/helm/accordion';

// type="single": opening one closes the others; collapsible (default) lets the open one close too.
// Each header is a button inside a heading. ArrowUp/ArrowDown move between headers, Home/End jump.
@Component({
  selector: 'accordion-basic-example',
  imports: [HlmAccordionImports],
  styles: `:host { display: block; width: 100%; max-width: 560px; } p { margin: 0; }`,
  template: `
    <hlm-accordion [(value)]="open">
      <hlm-accordion-item value="sla">
        <h3 hlmAccordionHeading><button hlmAccordionTrigger>How are SLA targets calculated?</button></h3>
        <hlm-accordion-content><p>From the time a ticket is created to the first public reply, in business hours for the ticket's schedule.</p></hlm-accordion-content>
      </hlm-accordion-item>
      <hlm-accordion-item value="merge">
        <h3 hlmAccordionHeading><button hlmAccordionTrigger>What happens when I merge two tickets?</button></h3>
        <hlm-accordion-content><p>The source ticket is closed and its comments are copied to the target as a private note.</p></hlm-accordion-content>
      </hlm-accordion-item>
      <hlm-accordion-item value="export">
        <h3 hlmAccordionHeading><button hlmAccordionTrigger>Can I export tickets to CSV?</button></h3>
        <hlm-accordion-content><p>Yes. Admins can export any view from its menu. Exports over 10,000 rows are emailed.</p></hlm-accordion-content>
      </hlm-accordion-item>
    </hlm-accordion>
    <p class="text-caption-md" style="margin-top: var(--space-stack-sm)">Open: {{ open().join(', ') || 'none' }}</p>
  `,
})
export class AccordionBasicExample {
  protected readonly open = signal<string[]>(['sla']);
}
