import { Component } from '@angular/core';
import { HlmTabsImports } from '@ds/helm/tabs';

// Contained tabs switch between views of the same data. Manual activation: arrows only move focus,
// Enter or Space selects. Use it when a panel is slow to load, so browsing tabs doesn't trigger work.
@Component({
  selector: 'tabs-contained-example',
  imports: [HlmTabsImports],
  styles: `:host { display: block; width: 100%; max-width: 640px; } p { margin: 0; }`,
  template: `
    <hlm-tabs variant="contained" activation="manual" value="week">
      <hlm-tabs-list aria-label="Report period">
        <button hlmTabsTrigger="day">Today</button>
        <button hlmTabsTrigger="week">This week</button>
        <button hlmTabsTrigger="month">This month</button>
      </hlm-tabs-list>
      <div hlmTabsContent="day"><p>38 tickets solved today.</p></div>
      <div hlmTabsContent="week"><p>214 tickets solved this week, 9% more than last week.</p></div>
      <div hlmTabsContent="month"><p>872 tickets solved this month.</p></div>
    </hlm-tabs>
  `,
})
export class TabsContainedExample {}
