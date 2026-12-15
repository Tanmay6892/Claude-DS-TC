// Helm Tooltip, Spartan-style: one directive on the trigger.
//   <button hlmBtn variant="ghost" iconOnly aria-label="Copy link" hlmTooltipTrigger="Copy link">…</button>
//   <span hlmTooltipTrigger="Updated 14 Dec, 10:42" tooltipSide="bottom" tabindex="0">2 h ago</span>
// Behaviour (delays, hover and focus, Escape, aria-describedby, overlay placement) is in @ds/brain/tooltip.
// Visuals are .ds-tooltip in tooltip.css.
import { Directive, inject } from '@angular/core';
import { BrnTooltipTrigger } from '@ds/brain/tooltip';

@Directive({
  selector: '[hlmTooltipTrigger]',
  exportAs: 'hlmTooltipTrigger',
  hostDirectives: [{
    directive: BrnTooltipTrigger,
    inputs: ['brnTooltipTrigger: hlmTooltipTrigger', 'tooltipSide', 'tooltipAlign', 'showDelay', 'hideDelay', 'tooltipDisabled'],
    outputs: ['tooltipOpenChange'],
  }],
  host: { 'data-slot': 'tooltip-trigger' },
})
export class HlmTooltipTrigger {
  private readonly _brn = inject(BrnTooltipTrigger);
  constructor() { this._brn.panelClass.set('ds-tooltip'); }
  /** Show now (for demos and tests). */
  show() { this._brn.show(0); }
  /** Hide now. */
  hide() { this._brn.hide(true); }
}
