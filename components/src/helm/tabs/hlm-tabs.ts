// Helm Tabs, Spartan-style parts over @ds/brain/tabs:
//   <hlm-tabs [(value)]="tab">
//     <hlm-tabs-list aria-label="Ticket">
//       <button hlmTabsTrigger="details">Details</button>
//       <button hlmTabsTrigger="activity">Activity <span hlmBadge size="sm">3</span></button>
//     </hlm-tabs-list>
//     <div hlmTabsContent="details">…</div>
//     <div hlmTabsContent="activity">…</div>
//   </hlm-tabs>
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, input } from '@angular/core';
import { BrnTabs, BrnTabsContent, BrnTabsList, BrnTabsTrigger } from '@ds/brain/tabs';

export type TabsVariant = 'line' | 'contained';

@Component({
  selector: 'hlm-tabs',
  exportAs: 'hlmTabs',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [{ directive: BrnTabs, inputs: ['value', 'orientation', 'activation'], outputs: ['valueChange'] }],
  host: { '[class]': '"ds-tabs ds-tabs--" + variant()' },
  template: '<ng-content />',
})
export class HlmTabs {
  /** line: underline indicator (page and card sections). contained: segmented look (small toggles of views). */
  readonly variant = input<TabsVariant>('line');
}

/** The row (or column) of tabs. Give it an aria-label when there is no visible heading for the set. */
@Directive({ selector: 'hlm-tabs-list', hostDirectives: [BrnTabsList], host: { class: 'ds-tabs__list' } })
export class HlmTabsList {}

@Directive({
  selector: 'button[hlmTabsTrigger]',
  hostDirectives: [{ directive: BrnTabsTrigger, inputs: ['brnTabsTrigger: hlmTabsTrigger', 'disabled'] }],
  host: { class: 'ds-tabs__trigger', type: 'button' },
})
export class HlmTabsTrigger {}

@Directive({
  selector: '[hlmTabsContent]',
  hostDirectives: [{ directive: BrnTabsContent, inputs: ['brnTabsContent: hlmTabsContent', 'focusable'] }],
  host: { class: 'ds-tabs__content' },
})
export class HlmTabsContent {}
