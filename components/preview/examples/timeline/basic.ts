import { Component } from '@angular/core';
import { phKey, phSignIn, phUserGear, phUserPlus } from '@ds/helm/icon';
import { HlmTimelineImports } from '@ds/helm/timeline';

// An activity history. Each event has a marker (icon or dot, tinted by variant), a title, an optional
// description and a <time> with a machine-readable datetime.
@Component({
  selector: 'timeline-basic-example',
  imports: [HlmTimelineImports],
  styles: `:host { display: block; width: 100%; max-width: calc(var(--size-search-width) * 1.5); }`,
  template: `
    <ol hlmTimeline aria-label="Recent activity">
      <li hlmTimelineItem [icon]="i.signIn">
        <p hlmTimelineTitle>Signed in from Chrome on macOS</p>
        <p hlmTimelineDescription>Bengaluru, India</p>
        <time hlmTimelineTime datetime="2026-12-15T09:12">Today, 09:12</time>
      </li>
      <li hlmTimelineItem [icon]="i.role" variant="info">
        <p hlmTimelineTitle>Role changed to Manager</p>
        <p hlmTimelineDescription>From Member · by Riya Kapoor</p>
        <time hlmTimelineTime datetime="2026-12-10T16:40">10 Dec 2026, 16:40</time>
      </li>
      <li hlmTimelineItem [icon]="i.mfa" variant="success">
        <p hlmTimelineTitle>Turned on two-factor authentication</p>
        <time hlmTimelineTime datetime="2026-11-02T11:05">2 Nov 2026, 11:05</time>
      </li>
      <li hlmTimelineItem [icon]="i.joined" variant="success">
        <p hlmTimelineTitle>Joined Lumen Labs</p>
        <time hlmTimelineTime datetime="2026-11-02T10:58">2 Nov 2026, 10:58</time>
      </li>
      <li hlmTimelineItem>
        <p hlmTimelineTitle>Invitation sent</p>
        <time hlmTimelineTime datetime="2026-11-01T18:20">1 Nov 2026, 18:20</time>
      </li>
    </ol>
  `,
})
export class TimelineBasicExample {
  protected readonly i = { signIn: phSignIn, role: phUserGear, mfa: phKey, joined: phUserPlus };
}
