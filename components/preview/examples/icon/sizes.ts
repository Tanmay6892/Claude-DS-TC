import { Component } from '@angular/core';
import { HlmIcon, phStar } from '@ds/helm/icon';

// size maps to the icon-size tokens: xs 10px, sm 12px, md 16px, lg 26px, xl 32px. With no size the icon
// takes the surrounding font-size (1em), so it stays in step with the text next to it.
@Component({
  selector: 'icon-sizes-example',
  imports: [HlmIcon],
  styles: `.row { display: flex; gap: var(--space-inline-lg); align-items: center; flex-wrap: wrap; } p { margin: 0; font: var(--text-body-md); display: inline-flex; gap: var(--space-inline-xs); align-items: center; }`,
  template: `
    <div class="row">
      <hlm-icon size="xs" [icon]="star" />
      <hlm-icon size="sm" [icon]="star" />
      <hlm-icon size="md" [icon]="star" />
      <hlm-icon size="lg" [icon]="star" />
      <hlm-icon size="xl" [icon]="star" />
      <p><hlm-icon [icon]="star" /> Inherits the 16px body text</p>
    </div>
  `,
})
export class IconSizesExample {
  protected readonly star = phStar;
}
