import { Component } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmTooltipImports } from '@ds/helm/tooltip';

// A tooltip can add detail to text that is already named: the exact time behind "2 h ago", or the full
// text of a truncated label. Non-button triggers need tabindex="0" so keyboard users can reach them.
// A template gives richer layout; it must stay non-interactive (no links or buttons inside).
@Component({
  selector: 'tooltip-description-example',
  imports: [HlmBadgeImports, HlmTooltipImports],
  styles: `
    .col { display: grid; gap: var(--space-stack-md); }
    .meta { color: var(--color-foreground-neutral-subtle); }
    .trigger { border-radius: var(--radius-sm); text-decoration: underline dotted; text-underline-offset: 3px; cursor: help; outline: none; }
    .trigger:focus-visible { box-shadow: 0 0 0 var(--focus-ring-width) var(--color-border-primary-emphasis); }
    .tip { display: grid; gap: var(--space-stack-xs); }`,
  template: `
    <div class="col">
      <p class="meta" style="margin: 0">Updated <span class="trigger" tabindex="0" hlmTooltipTrigger="Monday, 14 December 2026, 10:42">2 h ago</span> by Ravi</p>
      <p style="margin: 0">
        SLA: <span hlmBadge variant="warning" class="trigger" tabindex="0" [hlmTooltipTrigger]="sla" tooltipSide="bottom">Due soon</span>
      </p>
      <ng-template #sla>
        <span class="tip"><strong>First reply due in 45 min</strong><span>Policy: Enterprise, urgent priority</span></span>
      </ng-template>
    </div>
  `,
})
export class TooltipDescriptionExample {}
