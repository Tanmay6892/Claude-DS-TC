// Helm Empty state: what to show where a list, table or panel has nothing to display, and why. Three
// variants say why: empty (nothing yet, invite the first action), no-results (filters hide everything,
// offer to clear them) and error (it failed to load, offer to retry). Helm only.
//   <hlm-empty-state variant="no-results" [icon]="phMagnifyingGlass">
//     <h2 hlmEmptyStateTitle>No users match “zed”</h2>
//     <p hlmEmptyStateDescription>Check the spelling or clear the filters.</p>
//     <hlm-empty-state-actions><button hlmBtn variant="secondary" (click)="clear()">Clear filters</button></hlm-empty-state-actions>
//   </hlm-empty-state>
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, computed, input } from '@angular/core';
import { HlmIcon, type IconDef, phMagnifyingGlass, phTray, phWarningCircle } from '@ds/helm/icon';

export type EmptyStateVariant = 'empty' | 'no-results' | 'error';
const ICONS: Record<EmptyStateVariant, IconDef> = { empty: phTray, 'no-results': phMagnifyingGlass, error: phWarningCircle };

@Component({
  selector: 'hlm-empty-state',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmIcon],
  host: {
    '[class]': '"ds-empty-state ds-empty-state--" + variant() + " ds-empty-state--" + size()',
    '[attr.role]': '_role()',
  },
  template: `
    @if (_icon(); as i) { <span class="ds-empty-state__icon"><hlm-icon [icon]="i" /></span> }
    <ng-content />
  `,
})
export class HlmEmptyState {
  /** Why it is empty. Sets the default icon and, for error, the color. */
  readonly variant = input<EmptyStateVariant>('empty');
  /** Icon in the bubble. Pass a specific icon for the thing that is missing; false hides it. */
  readonly icon = input<IconDef | false | null>(null);
  /** md fills a page or table; sm fits a card or panel. */
  readonly size = input<'sm' | 'md'>('md');
  /** auto: status for no-results and error (announced when they appear), none for empty. */
  readonly role = input<'auto' | 'status' | 'alert' | 'none'>('auto');
  protected readonly _icon = computed(() => { const i = this.icon(); return i === false ? null : (i ?? ICONS[this.variant()]); });
  protected readonly _role = computed(() => { const r = this.role(); return r === 'auto' ? (this.variant() === 'empty' ? null : 'status') : r === 'none' ? null : r; });
}

/** Title: say what is missing, not that something is "empty". Use the heading level that fits. */
@Directive({ selector: '[hlmEmptyStateTitle]', host: { class: 'ds-empty-state__title' } })
export class HlmEmptyStateTitle {}

/** One or two sentences: why, and what to do next. */
@Directive({ selector: '[hlmEmptyStateDescription]', host: { class: 'ds-empty-state__description' } })
export class HlmEmptyStateDescription {}

/** One primary action at most, plus a secondary one. */
@Directive({ selector: 'hlm-empty-state-actions', host: { class: 'ds-empty-state__actions' } })
export class HlmEmptyStateActions {}
