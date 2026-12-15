// Minimal inline icon set for the components and docs. Icons are 1em, inherit currentColor and are
// hidden from assistive tech, so the component CSS (icon-size tokens) controls size and color.
// Swap for @ng-icons (what Spartan uses) or Garden icons without touching the components.
import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

export const ICONS = {
  check: '<path d="M3 8.5l3 3 7-7"/>',
  dot: '<circle cx="8" cy="8" r="3" fill="currentColor" stroke="none"/>',
  minus: '<path d="M4 8h8"/>',
  'chevron-right': '<path d="M6 3.5L10.5 8 6 12.5"/>',
  'chevron-left': '<path d="M10 3.5L5.5 8 10 12.5"/>',
  'chevron-down': '<path d="M3.5 6L8 10.5 12.5 6"/>',
  plus: '<path d="M8 3v10M3 8h10"/>',
  trash: '<path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4"/>',
  download: '<path d="M8 2.5v8M4.5 7L8 10.5 11.5 7M2.5 13.5h11"/>',
  more: '<circle cx="3.5" cy="8" r="1.2" fill="currentColor" stroke="none"/><circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none"/><circle cx="12.5" cy="8" r="1.2" fill="currentColor" stroke="none"/>',
  'arrow-right': '<path d="M2.5 8h11M9 3.5L13.5 8 9 12.5"/>',
  user: '<circle cx="8" cy="5.5" r="2.75"/><path d="M2.5 14c.8-2.6 3-4 5.5-4s4.7 1.4 5.5 4"/>',
  settings: '<circle cx="8" cy="8" r="2.25"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4"/>',
  copy: '<rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 3.5v-.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h.5"/>',
  'log-out': '<path d="M6 13.5H3.5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1H6M10.5 11l3-3-3-3M13.5 8H6"/>',
  'arrow-up': '<path d="M8 13V3.5M4.5 7L8 3.5 11.5 7"/>',
  'arrow-down': '<path d="M8 3v9.5M4.5 9L8 12.5 11.5 9"/>',
  sort: '<path d="M5 6l3-3 3 3M5 10l3 3 3-3"/>',
  x: '<path d="M4 4l8 8M12 4l-8 8"/>',
  info: '<circle cx="8" cy="8" r="6.25"/><path d="M8 7.25v4M8 4.75h.01"/>',
  success: '<circle cx="8" cy="8" r="6.25"/><path d="M5.25 8.25l1.9 1.9 3.6-3.9"/>',
  warning: '<path d="M8 1.9l6.4 11.35H1.6z"/><path d="M8 6.25v3.25M8 11.5h.01"/>',
  danger: '<circle cx="8" cy="8" r="6.25"/><path d="M8 4.75v3.75M8 11h.01"/>',
  bell: '<path d="M4 6.5a4 4 0 0 1 8 0c0 3.5 1.5 4.5 1.5 4.5h-11S4 10 4 6.5M6.5 13.25a1.6 1.6 0 0 0 3 0"/>',
  spinner: '<circle cx="8" cy="8" r="6" stroke-opacity=".25" stroke-width="2"/><path d="M14 8a6 6 0 0 0-6-6" stroke-width="2"/>',
} as const;
export type IconName = keyof typeof ICONS;

@Component({
  selector: 'hlm-icon',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ds-icon', 'aria-hidden': 'true', '[innerHTML]': '_svg()' },
  template: '',
})
export class HlmIcon {
  /** Icon name from the built-in set. */
  readonly name = input.required<IconName>();
  private readonly _san = inject(DomSanitizer);
  protected readonly _svg = computed(() => this._san.bypassSecurityTrustHtml(
    `<svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" focusable="false">${ICONS[this.name()]}</svg>`));
}
