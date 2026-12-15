import { Component } from '@angular/core';
import { HlmIcon, registerIcons, phHouse, phHouseFill, phGear } from '@ds/helm/icon';

// By name: register what you use once (or provideIcons(...) in app config), then use name and weight.
// Only the registered constants are bundled. Icons that aren't registered render nothing and warn in dev mode.
registerIcons(phHouse, phHouseFill, phGear);

@Component({
  selector: 'icon-by-name-example',
  imports: [HlmIcon],
  styles: `.row { display: flex; gap: var(--space-inline-lg); align-items: center; font-size: var(--icon-size-lg); }`,
  template: `
    <div class="row">
      <hlm-icon name="house" />
      <hlm-icon name="house" weight="fill" />
      <hlm-icon name="gear" />
    </div>
  `,
})
export class IconByNameExample {}
