// Brain (headless) Avatar: tracks whether the image loaded, so the helm layer can show initials or an
// icon instead of a broken image. No styles.
//   <span brnAvatar><img brnAvatarImage [src]="url" alt="" /></span>
//   brnAvatar.status(): 'idle' (no image) | 'loading' | 'loaded' | 'error'
import { Directive, ElementRef, OnDestroy, effect, inject, input, signal, untracked } from '@angular/core';

export type AvatarImageStatus = 'idle' | 'loading' | 'loaded' | 'error';

@Directive({ selector: '[brnAvatar]', exportAs: 'brnAvatar', host: { '[attr.data-image]': 'status()' } })
export class BrnAvatar {
  readonly status = signal<AvatarImageStatus>('idle');
}

@Directive({
  selector: 'img[brnAvatarImage]',
  host: { '(load)': '_set("loaded")', '(error)': '_set("error")', '[attr.data-status]': '_avatar.status()' },
})
export class BrnAvatarImage implements OnDestroy {
  readonly src = input<string | null | undefined>(undefined);
  protected readonly _avatar = inject(BrnAvatar);
  private readonly _img = inject<ElementRef<HTMLImageElement>>(ElementRef).nativeElement;

  constructor() {
    effect(() => {
      const src = this.src();
      untracked(() => {
        if (!src) { this._avatar.status.set('idle'); return; }
        this._avatar.status.set('loading');
        this._img.src = src;
        // Cached images can finish before the listeners run.
        if (this._img.complete) this._set(this._img.naturalWidth > 0 ? 'loaded' : 'error');
      });
    });
  }
  protected _set(s: AvatarImageStatus) { if (this.src()) this._avatar.status.set(s); }
  ngOnDestroy() { this._avatar.status.set('idle'); }
}
