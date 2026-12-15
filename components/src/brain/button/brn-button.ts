// Brain (headless) Button: behaviour and semantics only, no styles. Same idea as Spartan's BrnButton,
// extended with a loading state.
//  - On <button>: native `disabled` (out of the tab order). `type` defaults to "button" via the helm.
//  - On <a>: aria-disabled + tabindex -1, and clicks are swallowed while disabled.
//  - loading: stays focusable (focus isn't lost mid-action), sets aria-busy + aria-disabled, swallows clicks.
import { Directive, ElementRef, HOST_TAG_NAME, booleanAttribute, inject, input } from '@angular/core';

@Directive({
  selector: 'button[brnButton], a[brnButton]',
  exportAs: 'brnButton',
  host: {
    '[attr.disabled]': '!_isAnchor && disabled() && !loading() ? "" : null',
    '[attr.aria-disabled]': '(_isAnchor && disabled()) || loading() ? "true" : null',
    '[attr.aria-busy]': 'loading() ? "true" : null',
    '[attr.tabindex]': '_isAnchor && disabled() ? -1 : null',
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '[attr.data-loading]': 'loading() ? "" : null',
    '(click)': '_guard($event)',
    '(keydown.enter)': '_guard($event)',
    '(keydown.space)': '_guard($event)',
  },
})
export class BrnButton {
  /** Disables the button. Native on <button>, aria-disabled on <a>. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Busy state: keeps focus, blocks activation, announces aria-busy. */
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly _isAnchor = inject(HOST_TAG_NAME) === 'a';
  readonly elementRef = inject<ElementRef<HTMLButtonElement | HTMLAnchorElement>>(ElementRef);

  protected _guard(event: Event) {
    if (this.loading() || (this._isAnchor && this.disabled())) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
