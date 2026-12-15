import { Component } from '@angular/core';
import { HlmIcon, phHouseThin, phHouseLight, phHouse, phHouseBold, phHouseFill, phHouseDuotone } from '@ds/helm/icon';

// Import the constants you use: bundlers drop every icon you don't import, so the bundle stays small.
// Regular is the default. Use fill for the selected or active state, bold for small sizes that need weight.
@Component({
  selector: 'icon-weights-example',
  imports: [HlmIcon],
  styles: `.row { display: flex; gap: var(--space-inline-xl); align-items: flex-end; flex-wrap: wrap; } figure { margin: 0; display: grid; justify-items: center; gap: var(--space-stack-xs); } figcaption { font: var(--text-caption-md); color: var(--color-foreground-neutral-subtle); }`,
  template: `
    <div class="row">
      <figure><hlm-icon size="xl" [icon]="thin" /><figcaption>thin</figcaption></figure>
      <figure><hlm-icon size="xl" [icon]="light" /><figcaption>light</figcaption></figure>
      <figure><hlm-icon size="xl" [icon]="regular" /><figcaption>regular</figcaption></figure>
      <figure><hlm-icon size="xl" [icon]="bold" /><figcaption>bold</figcaption></figure>
      <figure><hlm-icon size="xl" [icon]="fill" /><figcaption>fill</figcaption></figure>
      <figure><hlm-icon size="xl" [icon]="duotone" /><figcaption>duotone</figcaption></figure>
    </div>
  `,
})
export class IconWeightsExample {
  protected readonly thin = phHouseThin;
  protected readonly light = phHouseLight;
  protected readonly regular = phHouse;
  protected readonly bold = phHouseBold;
  protected readonly fill = phHouseFill;
  protected readonly duotone = phHouseDuotone;
}
