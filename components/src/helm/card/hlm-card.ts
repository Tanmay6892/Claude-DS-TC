// Helm Card: a surface that groups related content and actions. Helm-only parts, like Spartan.
//   <section hlmCard>                  or <a hlmCard href> for a card that is one big link
//     <hlm-card-header>
//       <h3 hlmCardTitle>Open tickets</h3>
//       <p hlmCardDescription>Assigned to you</p>
//       <hlm-card-action><button hlmBtn variant="ghost" size="sm" iconOnly aria-label="More">…</button></hlm-card-action>
//     </hlm-card-header>
//     <hlm-card-content>…</hlm-card-content>
//     <hlm-card-footer>…</hlm-card-footer>
//   </section>
import { Directive, booleanAttribute, computed, input } from '@angular/core';

export type CardVariant = 'outline' | 'elevated' | 'filled';

@Directive({
  selector: '[hlmCard], hlm-card',
  host: { '[class]': '_classes()' },
})
export class HlmCard {
  /** outline (default, on page backgrounds), elevated (floats over busy content), filled (inside another surface). */
  readonly variant = input<CardVariant>('outline');
  /** Remove the inner padding (for media or a full-bleed table). Header, content and footer keep theirs. */
  readonly flush = input(false, { transform: booleanAttribute });
  protected readonly _classes = computed(() => `ds-card ds-card--${this.variant()}${this.flush() ? ' ds-card--flush' : ''}`);
}

@Directive({ selector: 'hlm-card-header', host: { class: 'ds-card__header' } })
export class HlmCardHeader {}

/** Card title. Use the heading level that fits the page outline. */
@Directive({ selector: '[hlmCardTitle]', host: { class: 'ds-card__title' } })
export class HlmCardTitle {}

@Directive({ selector: '[hlmCardDescription]', host: { class: 'ds-card__description' } })
export class HlmCardDescription {}

/** Top-end slot in the header for one small action (menu, link). */
@Directive({ selector: 'hlm-card-action', host: { class: 'ds-card__action' } })
export class HlmCardAction {}

@Directive({ selector: 'hlm-card-content', host: { class: 'ds-card__content' } })
export class HlmCardContent {}

@Directive({ selector: 'hlm-card-footer', host: { class: 'ds-card__footer' } })
export class HlmCardFooter {}
