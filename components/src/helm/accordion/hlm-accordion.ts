// Helm Accordion, Spartan-style parts over @ds/brain/accordion:
//   <hlm-accordion type="single" [(value)]="open">
//     <hlm-accordion-item value="billing">
//       <h3 hlmAccordionHeading><button hlmAccordionTrigger>Billing</button></h3>
//       <hlm-accordion-content>…</hlm-accordion-content>
//     </hlm-accordion-item>
//   </hlm-accordion>
// Use the heading level that fits the page outline (h2–h6).
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, input } from '@angular/core';
import { BrnAccordion, BrnAccordionContent, BrnAccordionItem, BrnAccordionTrigger } from '@ds/brain/accordion';
import { HlmIcon, phCaretDownBold } from '@ds/helm/icon';

@Directive({
  selector: 'hlm-accordion',
  exportAs: 'hlmAccordion',
  hostDirectives: [{ directive: BrnAccordion, inputs: ['type', 'collapsible', 'value'], outputs: ['valueChange'] }],
  host: { '[class]': '"ds-accordion ds-accordion--" + variant()' },
})
export class HlmAccordion {
  /** divided: hairlines between items (page sections, FAQs). contained: one bordered box (settings panels, side bars). */
  readonly variant = input<'divided' | 'contained'>('divided');
}

@Directive({
  selector: 'hlm-accordion-item',
  hostDirectives: [{ directive: BrnAccordionItem, inputs: ['brnAccordionItem: value', 'disabled'] }],
  host: { class: 'ds-accordion__item' },
})
export class HlmAccordionItem {}

/** Resets the heading's own spacing and type so the trigger controls the look. */
@Directive({ selector: '[hlmAccordionHeading]', host: { class: 'ds-accordion__heading' } })
export class HlmAccordionHeading {}

@Component({
  selector: 'button[hlmAccordionTrigger]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmIcon],
  hostDirectives: [BrnAccordionTrigger],
  host: { class: 'ds-accordion__trigger' },
  template: `
    <span class="ds-accordion__label"><ng-content /></span>
    <hlm-icon class="ds-accordion__chevron" [icon]="_chevron" />
  `,
})
export class HlmAccordionTrigger { protected readonly _chevron = phCaretDownBold; }

@Component({
  selector: 'hlm-accordion-content',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [{ directive: BrnAccordionContent, inputs: ['region'] }],
  host: { class: 'ds-accordion__content' },
  template: `<div class="ds-accordion__clip"><div class="ds-accordion__body"><ng-content /></div></div>`,
})
export class HlmAccordionContent {}
