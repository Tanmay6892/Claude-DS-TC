import { Component } from '@angular/core';
import { HlmBadgeImports, type BadgeAppearance, type BadgeVariant } from '@ds/helm/badge';

// Five intents × three appearances. Subtle is the default; solid is for the one thing that must pop.
@Component({
  selector: 'badge-variants-example',
  imports: [HlmBadgeImports],
  styles: `.grid { display: grid; grid-template-columns: auto repeat(5, max-content); gap: var(--space-stack-sm) var(--space-inline-md); align-items: center; } .h { color: var(--color-foreground-neutral-subtle); font: var(--text-caption-md); }`,
  template: `
    <div class="grid">
      <span></span>@for (v of variants; track v) { <span class="h">{{ v }}</span> }
      @for (a of appearances; track a) {
        <span class="h">{{ a }}</span>
        @for (v of variants; track v) { <span hlmBadge [variant]="v" [appearance]="a">{{ labels[v] }}</span> }
      }
    </div>
  `,
})
export class BadgeVariantsExample {
  protected readonly variants: BadgeVariant[] = ['neutral', 'info', 'success', 'warning', 'danger'];
  protected readonly appearances: BadgeAppearance[] = ['subtle', 'solid', 'outline'];
  protected readonly labels: Record<BadgeVariant, string> = { neutral: 'Closed', info: 'New', success: 'Solved', warning: 'Pending', danger: 'Urgent' };
}
