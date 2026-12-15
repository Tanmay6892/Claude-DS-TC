import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmTooltipImports } from '@ds/helm/tooltip';

// tooltipSide picks the preferred side; the tooltip flips to the opposite side when there isn't room.
// Top is the default because it doesn't cover what comes next in the reading order.
@Component({
  selector: 'tooltip-placement-example',
  imports: [HlmButtonImports, HlmTooltipImports],
  styles: `.row { display: flex; gap: var(--space-inline-md); flex-wrap: wrap; }`,
  template: `
    <div class="row">
      <button hlmBtn variant="secondary" hlmTooltipTrigger="Opens on top" tooltipSide="top">Top</button>
      <button hlmBtn variant="secondary" hlmTooltipTrigger="Opens on the right" tooltipSide="right">Right</button>
      <button hlmBtn variant="secondary" hlmTooltipTrigger="Opens below" tooltipSide="bottom">Bottom</button>
      <button hlmBtn variant="secondary" hlmTooltipTrigger="Opens on the left" tooltipSide="left">Left</button>
    </div>
  `,
})
export class TooltipPlacementExample {}
