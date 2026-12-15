import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';
import { HlmTooltipImports } from '@ds/helm/tooltip';

// Icon-only buttons in a toolbar. Each has an aria-label (its name) and a tooltip with the same words,
// so sighted mouse users learn what it does. Hover waits 500ms; Tab shows it at once; Escape hides it.
@Component({
  selector: 'tooltip-basic-example',
  imports: [HlmButtonImports, HlmIcon, HlmTooltipImports],
  styles: `.bar { display: flex; gap: var(--space-inline-xs); padding: var(--space-inset-xs); border: var(--border-width-sm) solid var(--color-border-neutral-subtle); border-radius: var(--radius-md); }`,
  template: `
    <div class="bar" role="toolbar" aria-label="Ticket actions">
      <button hlmBtn variant="ghost" size="sm" iconOnly aria-label="Copy ticket link" hlmTooltipTrigger="Copy ticket link"><hlm-icon name="copy" /></button>
      <button hlmBtn variant="ghost" size="sm" iconOnly aria-label="Download as PDF" hlmTooltipTrigger="Download as PDF"><hlm-icon name="download-simple" /></button>
      <button hlmBtn variant="ghost" size="sm" iconOnly aria-label="Notification settings" hlmTooltipTrigger="Notification settings"><hlm-icon name="bell" /></button>
      <button hlmBtn variant="ghost" size="sm" iconOnly aria-label="Delete ticket" hlmTooltipTrigger="Delete ticket"><hlm-icon name="trash" /></button>
    </div>
  `,
})
export class TooltipBasicExample {}
