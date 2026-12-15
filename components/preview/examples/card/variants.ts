import { Component } from '@angular/core';
import { HlmCardImports, type CardVariant } from '@ds/helm/card';

// outline on page backgrounds, elevated when the card floats over busy content, filled inside
// another surface (a card in a dialog or a sidebar).
@Component({
  selector: 'card-variants-example',
  imports: [HlmCardImports],
  styles: `.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-inline-lg); width: 100%; } p { margin: 0; }`,
  template: `
    <div class="grid">
      @for (v of variants; track v) {
        <section hlmCard [variant]="v">
          <hlm-card-header><h3 hlmCardTitle>{{ v }}</h3></hlm-card-header>
          <hlm-card-content><p>Same content, different separation from the background.</p></hlm-card-content>
        </section>
      }
    </div>
  `,
})
export class CardVariantsExample {
  protected readonly variants: CardVariant[] = ['outline', 'elevated', 'filled'];
}
