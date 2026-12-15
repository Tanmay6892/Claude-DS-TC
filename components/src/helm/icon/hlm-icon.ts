// Icon: renders a Phosphor icon (https://phosphoricons.com, MIT) as inline SVG that paints with
// currentColor and scales with font-size. Decorative by default (aria-hidden); pass `label` to make it
// an image with an accessible name. Two ways to pick the glyph:
//   <hlm-icon [icon]="phHouse" />                 import the constant: tree-shakable, no registration
//   <hlm-icon name="house" weight="fill" />       by name: needs registerIcons()/provideIcons() once
import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject, input, isDevMode } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import type { IconDef, IconWeight } from './icon-def';
import { lookupIcon } from './icon-registry';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'hlm-icon',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'ds-icon',
    '[class]': '_sizeClass()',
    '[attr.aria-hidden]': 'label() ? null : "true"',
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label() || null',
    '[innerHTML]': '_svg()',
  },
  template: '',
})
export class HlmIcon {
  /** Icon constant imported from the generated set, e.g. `phHouse`. Wins over `name`. */
  readonly icon = input<IconDef | null>(null);
  /** Phosphor icon name, e.g. "house". Needs the icon registered with registerIcons()/provideIcons(). */
  readonly name = input<string | null>(null);
  /** Weight, used with `name`. Default regular. */
  readonly weight = input<IconWeight>('regular');
  /** Size from the icon-size tokens. Leave unset to inherit the surrounding font-size (parent components such as Button set it from the icon-size tokens). */
  readonly size = input<IconSize | null>(null);
  /** Accessible name. Set it only when the icon carries meaning on its own; otherwise leave it empty and name the control instead. */
  readonly label = input<string>('');

  private readonly _san = inject(DomSanitizer);
  protected readonly _sizeClass = computed(() => (this.size() ? `ds-icon--${this.size()}` : ''));
  protected readonly _def = computed(() => this.icon() ?? (this.name() ? lookupIcon(this.name()!, this.weight()) : undefined));
  protected readonly _svg = computed(() => {
    const def = this._def();
    if (!def) {
      if (isDevMode() && this.name()) console.warn(`[hlm-icon] "${this.name()}" is not registered. Use [icon] with an imported constant, or registerIcons()/provideIcons().`);
      return '';
    }
    return this._san.bypassSecurityTrustHtml(`<svg viewBox="0 0 256 256" width="1em" height="1em" fill="currentColor" focusable="false" aria-hidden="true">${def.body}</svg>`);
  });
}
