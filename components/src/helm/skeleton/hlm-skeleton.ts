// Helm Skeleton: placeholder shapes that hold the layout while content loads. Helm-only, like Spartan.
//   <hlm-skeleton variant="text" [lines]="3" />
//   <hlm-skeleton variant="circle" size="md" />
//   <hlm-skeleton variant="rect" style="height: 160px" />
// Skeletons are always aria-hidden. Tell assistive tech about loading on the region instead:
//   <section aria-busy="true" aria-labelledby="h"> … <span role="status" class="ds-visually-hidden">Loading tickets</span>
// The pulse respects prefers-reduced-motion.
import { ChangeDetectionStrategy, Component, ViewEncapsulation, booleanAttribute, computed, input, numberAttribute } from '@angular/core';

export type SkeletonVariant = 'text' | 'circle' | 'rect';

@Component({
  selector: 'hlm-skeleton, [hlmSkeleton]',
  exportAs: 'hlmSkeleton',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[class]': '_classes()' },
  template: `
    @if (variant() === 'text') {
      @for (l of _lines(); track $index) { <span class="ds-skeleton__line"></span> }
    }
  `,
})
export class HlmSkeleton {
  /** text: one or more lines of body text. circle: avatars and icons. rect: images, cards, charts. */
  readonly variant = input<SkeletonVariant>('text');
  /** text only: number of lines. The last line is shorter when there are two or more. */
  readonly lines = input(1, { transform: numberAttribute });
  /** circle only: matches the avatar sizes (size.avatar.*). */
  readonly size = input<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md');
  /** Turn the pulse off, for example in a long list of skeletons. */
  readonly static = input(false, { transform: booleanAttribute });
  readonly userClass = input('', { alias: 'class' });
  protected readonly _lines = computed(() => Array.from({ length: Math.max(1, Math.floor(this.lines())) }));
  protected readonly _classes = computed(() =>
    ['ds-skeleton', `ds-skeleton--${this.variant()}`, this.variant() === 'circle' && `ds-skeleton--${this.size()}`, this.static() && 'ds-skeleton--static', this.userClass()]
      .filter(Boolean).join(' '));
}
