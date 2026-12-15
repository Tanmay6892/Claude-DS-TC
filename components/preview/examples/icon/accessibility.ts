import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon, phCheckCircleFill, phTrash, phWarningFill } from '@ds/helm/icon';

// Decorative icons (the default) are hidden from screen readers: the text or aria-label next to them is the name.
// An icon that carries meaning on its own gets label, which turns it into role="img" with that name.
// Color: icons paint with currentColor, so set color from a semantic token on the icon or its parent.
@Component({
  selector: 'icon-accessibility-example',
  imports: [HlmIcon, HlmButtonImports],
  styles: `.row { display: flex; gap: var(--space-inline-lg); align-items: center; flex-wrap: wrap; } .ok { color: var(--color-foreground-success-default); } .warn { color: var(--color-foreground-warning-default); }`,
  template: `
    <div class="row">
      <button hlmBtn iconOnly variant="secondary" aria-label="Delete ticket"><hlm-icon [icon]="trash" /></button>
      <button hlmBtn variant="secondary"><hlm-icon [icon]="trash" /> Delete ticket</button>
      <hlm-icon class="ok" size="lg" [icon]="ok" label="Solved" />
      <hlm-icon class="warn" size="lg" [icon]="warn" label="Needs attention" />
    </div>
  `,
})
export class IconAccessibilityExample {
  protected readonly trash = phTrash;
  protected readonly ok = phCheckCircleFill;
  protected readonly warn = phWarningFill;
}
