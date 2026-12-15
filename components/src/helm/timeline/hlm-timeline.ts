// Helm Timeline: a vertical list of events in time order (activity, audit trail, history). An ordered
// list with a marker per event and a connecting line. Helm only.
//   <ol hlmTimeline aria-label="Recent activity">
//     <li hlmTimelineItem [icon]="phSignIn">
//       <p hlmTimelineTitle>Signed in from Chrome on macOS</p>
//       <p hlmTimelineDescription>Bengaluru, India</p>
//       <time hlmTimelineTime datetime="2026-12-15T09:12">Today, 09:12</time>
//     </li>
//   </ol>
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, input } from '@angular/core';
import { HlmIcon, type IconDef } from '@ds/helm/icon';

export type TimelineVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

@Directive({ selector: 'ol[hlmTimeline], ul[hlmTimeline]', host: { class: 'ds-timeline' } })
export class HlmTimeline {}

@Component({
  selector: 'li[hlmTimelineItem]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmIcon],
  host: { '[class]': '"ds-timeline__item ds-timeline__item--" + variant()' },
  template: `
    <span class="ds-timeline__marker">@if (icon(); as i) { <hlm-icon [icon]="i" /> }</span>
    <div class="ds-timeline__content"><ng-content /></div>
  `,
})
export class HlmTimelineItem {
  /** Icon in the marker; a dot when unset. Decorative: the title carries the meaning. */
  readonly icon = input<IconDef | null>(null);
  /** Tints the marker. Pair it with words in the title. */
  readonly variant = input<TimelineVariant>('neutral');
}

@Directive({ selector: '[hlmTimelineTitle]', host: { class: 'ds-timeline__title' } })
export class HlmTimelineTitle {}

@Directive({ selector: '[hlmTimelineDescription]', host: { class: 'ds-timeline__description' } })
export class HlmTimelineDescription {}

/** Always a <time> with a machine-readable datetime. */
@Directive({ selector: 'time[hlmTimelineTime]', host: { class: 'ds-timeline__time' } })
export class HlmTimelineTime {}
