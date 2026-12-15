// Helm Avatar: a person or team as an image, with initials (or projected content) as the fallback,
// five sizes, circle or square, an optional presence status and a stacked group.
//   <hlm-avatar name="Asha Rao" src="/asha.jpg" status="online" />
//   <hlm-avatar name="Billing team" shape="square"><hlm-icon name="user" /></hlm-avatar>
//   <hlm-avatar-group aria-label="Assignees" [max]="3"> …avatars… </hlm-avatar-group>
// The avatar is one image to assistive tech (role="img", named "Asha Rao, online"). Set decorative
// when the name is already shown next to it, so it isn't read twice.
import {
  ChangeDetectionStrategy, Component, ViewEncapsulation, booleanAttribute, computed, contentChildren, forwardRef,
  inject, input, numberAttribute,
} from '@angular/core';
import { BrnAvatar, BrnAvatarImage } from '@ds/brain/avatar';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';
export const AVATAR_STATUS_LABELS: Record<AvatarStatus, string> = { online: 'Online', away: 'Away', busy: 'Busy', offline: 'Offline' };

/** Up to two initials from a name: "Asha Rao" → "AR", "ravi" → "R". */
export function initialsOf(name: string, max = 2): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return picked.map((w) => [...w][0] ?? '').join('').toUpperCase().slice(0, max);
}

@Component({
  selector: 'hlm-avatar',
  exportAs: 'hlmAvatar',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrnAvatarImage],
  hostDirectives: [BrnAvatar],
  host: {
    '[class]': '_classes()',
    '[attr.role]': 'decorative() ? null : "img"',
    '[attr.aria-label]': 'decorative() ? null : _label()',
    '[attr.aria-hidden]': 'decorative() ? "true" : null',
    '[hidden]': '_hiddenByGroup()',
  },
  template: `
    @if (src() && _brn.status() !== 'error') {
      <img class="ds-avatar__image" brnAvatarImage [src]="src()" alt="" [attr.data-ready]="_brn.status() === 'loaded' ? '' : null" />
    }
    @if (_brn.status() !== 'loaded') {
      <span class="ds-avatar__fallback" aria-hidden="true"><ng-content>{{ _initials() }}</ng-content></span>
    }
    @if (status(); as s) {
      <span class="ds-avatar__status ds-avatar__status--{{ s }}" aria-hidden="true"></span>
    }
  `,
})
export class HlmAvatar {
  /** Person or team name. Gives the accessible name and the initials. */
  readonly name = input.required<string>();
  /** Image URL. Falls back to initials (or projected content) while loading and if it fails. */
  readonly src = input<string | null | undefined>(undefined);
  /** xs 24, sm 32, md 40, lg 48, xl 64 (size.avatar.*). Inside a group, the group's size wins. */
  readonly size = input<AvatarSize>('md');
  /** circle for people, square for teams, organizations and bots. */
  readonly shape = input<'circle' | 'square'>('circle');
  /** Presence dot. Added to the accessible name ("Asha Rao, online"). */
  readonly status = input<AvatarStatus | null | undefined>(undefined);
  /** Overrides the status word in the accessible name, for other languages. */
  readonly statusLabel = input<string | null>(null);
  /** Hide from assistive tech because the name is already visible next to the avatar. */
  readonly decorative = input(false, { transform: booleanAttribute });
  readonly userClass = input('', { alias: 'class' });

  protected readonly _brn = inject(BrnAvatar);
  private readonly _group = inject(forwardRef(() => HlmAvatarGroup), { optional: true });
  protected readonly _size = computed(() => this._group?.size() ?? this.size());
  protected readonly _initials = computed(() => initialsOf(this.name(), this._size() === 'xs' ? 1 : 2));
  protected readonly _label = computed(() => {
    const s = this.status();
    return s ? `${this.name()}, ${(this.statusLabel() ?? AVATAR_STATUS_LABELS[s]).toLowerCase()}` : this.name();
  });
  protected readonly _hiddenByGroup = computed(() => {
    const g = this._group;
    const max = g?.max();
    return !!g && !!max && g.avatars().indexOf(this) >= max;
  });
  protected readonly _classes = computed(() => `ds-avatar ds-avatar--${this._size()} ds-avatar--${this.shape()} ${this.userClass()}`.trim());
}

/** A stacked row of avatars, with "+N" when there are more than max. */
@Component({
  selector: 'hlm-avatar-group',
  exportAs: 'hlmAvatarGroup',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'group', '[class]': '"ds-avatar-group ds-avatar-group--" + (size() ?? "md")' },
  template: `
    <ng-content />
    @if (_overflow() > 0) {
      <span class="ds-avatar ds-avatar--overflow ds-avatar--circle ds-avatar--{{ size() ?? 'md' }}" role="img" [attr.aria-label]="overflowLabel().replace('{n}', '' + _overflow())">
        <span class="ds-avatar__fallback" aria-hidden="true">+{{ _overflow() }}</span>
      </span>
    }
  `,
})
export class HlmAvatarGroup {
  /** Show at most this many avatars, then "+N". 0 shows all. */
  readonly max = input(0, { transform: numberAttribute });
  /** Size for every avatar in the group. */
  readonly size = input<AvatarSize | undefined>(undefined);
  /** Accessible name of the "+N" chip. {n} is replaced by the count. */
  readonly overflowLabel = input('{n} more');
  readonly avatars = contentChildren(HlmAvatar);
  protected readonly _overflow = computed(() => (this.max() > 0 ? Math.max(0, this.avatars().length - this.max()) : 0));
}
