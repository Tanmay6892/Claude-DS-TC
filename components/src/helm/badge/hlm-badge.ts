// Helm Badge: a short, non-interactive label for status, category or a count. Helm-only, like Spartan.
//   <span hlmBadge variant="success">Solved</span>
//   <span hlmBadge variant="danger" appearance="solid" size="sm" aria-label="3 unread">3</span>
import { Directive, booleanAttribute, computed, input } from '@angular/core';

export type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger';
export type BadgeAppearance = 'subtle' | 'solid' | 'outline';

/** Class string for anything that should look like a badge (Spartan's badgeVariants). */
export function badgeVariants(o: { variant?: BadgeVariant; appearance?: BadgeAppearance; size?: 'sm' | 'md'; dot?: boolean } = {}) {
  const { variant = 'neutral', appearance = 'subtle', size = 'md', dot = false } = o;
  return ['ds-badge', `ds-badge--${variant}`, `ds-badge--${appearance}`, `ds-badge--${size}`, dot && 'ds-badge--dot'].filter(Boolean).join(' ');
}

@Directive({ selector: '[hlmBadge]', host: { '[class]': '_classes()' } })
export class HlmBadge {
  /** Intent. Pair it with a word: the color is a hint, the text is the meaning. */
  readonly variant = input<BadgeVariant>('neutral');
  /** subtle (default, tinted), solid (high emphasis: counts, new), outline (low emphasis: categories). */
  readonly appearance = input<BadgeAppearance>('subtle');
  /** Height 20px (sm) or 24px (md), from size.badge.*. */
  readonly size = input<'sm' | 'md'>('md');
  /** Leading status dot. */
  readonly dot = input(false, { transform: booleanAttribute });
  readonly userClass = input('', { alias: 'class' });
  protected readonly _classes = computed(() => `${badgeVariants({ variant: this.variant(), appearance: this.appearance(), size: this.size(), dot: this.dot() })} ${this.userClass()}`.trim());
}
