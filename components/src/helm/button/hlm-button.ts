// Helm (styled) Button. Behaviour comes from BrnButton (brain); this file only maps inputs to class
// names. All visuals live in button.css and use semantic tokens. Selector follows Spartan: an attribute
// on a native <button> or <a>, so you keep full control of the element and its attributes.
import { ChangeDetectionStrategy, Component, HOST_TAG_NAME, ViewEncapsulation, booleanAttribute, computed, inject, input, isDevMode, afterNextRender, ElementRef } from '@angular/core';
import { BrnButton } from '@ds/brain/button';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';

/** Class string for anything that should look like a button (Spartan's buttonVariants). */
export function buttonVariants(o: { variant?: ButtonVariant; size?: ButtonSize; iconOnly?: boolean; fullWidth?: boolean } = {}): string {
  const { variant = 'primary', size = 'md', iconOnly = false, fullWidth = false } = o;
  return ['ds-button', `ds-button--${variant}`, `ds-button--${size}`, iconOnly && 'ds-button--icon-only', fullWidth && 'ds-button--full-width'].filter(Boolean).join(' ');
}

@Component({
  selector: 'button[hlmBtn], a[hlmBtn]',
  exportAs: 'hlmBtn',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [{ directive: BrnButton, inputs: ['disabled', 'loading'] }],
  host: {
    'data-slot': 'button',
    '[class]': '_classes()',
    '[attr.type]': '_isButton ? type() : null',
  },
  template: `
    @if (_brn.loading()) {
      <span class="ds-button__spinner" aria-hidden="true"><svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" focusable="false"><circle cx="8" cy="8" r="6" stroke-opacity=".25" stroke-width="2"/><path d="M14 8a6 6 0 0 0-6-6" stroke-width="2"/></svg></span>
    }
    <ng-content />
    @if (_brn.loading()) { <span class="ds-visually-hidden">{{ loadingLabel() }}</span> }
  `,
})
export class HlmButton {
  /** Visual emphasis. One primary per view. */
  readonly variant = input<ButtonVariant>('primary');
  /** Height and type scale: sm 32px, md 40px, lg 48px (size.control.*). */
  readonly size = input<ButtonSize>('md');
  /** Square button that shows only an icon. Needs aria-label. */
  readonly iconOnly = input(false, { transform: booleanAttribute });
  /** Stretch to the container width. */
  readonly fullWidth = input(false, { transform: booleanAttribute });
  /** Native button type. Defaults to "button" so it never submits a form by accident. */
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  /** Text announced to screen readers while loading. */
  readonly loadingLabel = input('Loading');
  /** Extra classes (layout only, such as margins). */
  readonly userClass = input<string>('', { alias: 'class' });

  protected readonly _brn = inject(BrnButton);
  protected readonly _isButton = inject(HOST_TAG_NAME) === 'button';
  protected readonly _classes = computed(() => `${buttonVariants({ variant: this.variant(), size: this.size(), iconOnly: this.iconOnly(), fullWidth: this.fullWidth() })} ${this.userClass()}`.trim());

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    if (isDevMode()) afterNextRender(() => {
      if (this.iconOnly() && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby') && !el.title)
        console.warn('[hlmBtn] iconOnly buttons need an aria-label so screen readers can name them.', el);
    });
  }
}
