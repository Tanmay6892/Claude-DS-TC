// Helm Description list: label and value pairs for a record's details (name, email, team, joined). Native
// <dl> semantics, so screen readers announce terms and their values. Helm only.
//   <dl hlmDescriptionList layout="inline" [columns]="2">
//     <hlm-description-item><dt hlmDescriptionTerm>Email</dt><dd hlmDescriptionDetails>asha.rao@acme.com</dd></hlm-description-item>
//   </dl>
import { Directive, booleanAttribute, computed, input, numberAttribute } from '@angular/core';

export type DescriptionListLayout = 'stacked' | 'inline';

@Directive({
  selector: 'dl[hlmDescriptionList]',
  host: { '[class]': '_classes()', '[style.--_cols]': 'columns()' },
})
export class HlmDescriptionList {
  /** stacked: label above value (cards, narrow columns). inline: label beside value (wide panels). */
  readonly layout = input<DescriptionListLayout>('stacked');
  /** Number of columns of items on wide screens. One column on mobile. */
  readonly columns = input(1, { transform: numberAttribute });
  /** Hairlines between items. */
  readonly divided = input(false, { transform: booleanAttribute });
  protected readonly _classes = computed(() => `ds-description-list ds-description-list--${this.layout()}${this.divided() ? ' ds-description-list--divided' : ''}`);
}

/** Groups one term with its details. A <div> inside <dl> is valid HTML. */
@Directive({ selector: 'hlm-description-item', host: { class: 'ds-description-list__item', role: 'none' } })
export class HlmDescriptionItem {}

@Directive({ selector: 'dt[hlmDescriptionTerm]', host: { class: 'ds-description-list__term' } })
export class HlmDescriptionTerm {}

/** The value. Show "Not set" in subtle text rather than leaving it blank. */
@Directive({ selector: 'dd[hlmDescriptionDetails]', host: { class: 'ds-description-list__details' } })
export class HlmDescriptionDetails {}
