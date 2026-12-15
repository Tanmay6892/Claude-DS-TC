// Helm Popover, Spartan-style:
//   <hlm-popover side="bottom" align="start">
//     <button hlmBtn variant="secondary" brnPopoverTrigger>Filters</button>
//     <hlm-popover-content *brnPopoverContent>
//       <hlm-popover-header><h3 hlmPopoverTitle>Filter tickets</h3><p hlmPopoverDescription>…</p></hlm-popover-header>
//       …
//       <hlm-popover-footer><button hlmBtn size="sm" brnPopoverClose>Apply</button></hlm-popover-footer>
//     </hlm-popover-content>
//   </hlm-popover>
// Behaviour (overlay, focus, Escape, outside click, Tab out, modal) is in @ds/brain/popover.
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, booleanAttribute, computed, inject, input } from '@angular/core';
import { BrnPopover, BrnPopoverClose, BrnPopoverDescription, BrnPopoverPanel, BrnPopoverTitle } from '@ds/brain/popover';
import { HlmButton } from '@ds/helm/button';
import { HlmIcon, phXBold } from '@ds/helm/icon';

/** Root. Holds state and the trigger; renders nothing itself. */
@Component({
  selector: 'hlm-popover',
  exportAs: 'hlmPopover',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [{
    directive: BrnPopover,
    inputs: ['open', 'side', 'align', 'modal', 'autoFocus', 'restoreFocus', 'closeOnOutsideClick'],
    outputs: ['openChange', 'opened', 'closed'],
  }],
  host: { style: 'display: contents' },
  template: '<ng-content />',
})
export class HlmPopover {
  private readonly _brn = inject(BrnPopover);
  constructor() {
    this._brn.panelClass.set(['ds-popover-pane']);
    this._brn.backdropClass.set(['ds-popover-backdrop']);
  }
  show() { this._brn.show(); }
  close() { this._brn.close(); }
}

/** The floating panel. Put *brnPopoverContent on it. */
@Component({
  selector: 'hlm-popover-content',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmButton, HlmIcon, BrnPopoverClose],
  hostDirectives: [BrnPopoverPanel],
  host: { '[class]': '_classes()' },
  template: `
    <ng-content />
    @if (showClose()) {
      <button hlmBtn variant="ghost" size="sm" iconOnly brnPopoverClose class="ds-popover__close" [attr.aria-label]="closeLabel()"><hlm-icon [icon]="_x" /></button>
    }
  `,
})
export class HlmPopoverContent {
  protected readonly _x = phXBold;
  /** auto: content width up to size.popover.width. fixed: always size.popover.width (forms). */
  readonly width = input<'auto' | 'fixed'>('auto');
  /** Shows an icon close button in the corner. Default false: Escape and outside click close it. */
  readonly showClose = input(false, { transform: booleanAttribute });
  readonly closeLabel = input('Close');
  protected readonly _classes = computed(() => `ds-popover ds-popover--${this.width()}${this.showClose() ? ' ds-popover--closable' : ''}`);
}

@Directive({ selector: 'hlm-popover-header', host: { class: 'ds-popover__header' } })
export class HlmPopoverHeader {}

@Directive({ selector: '[hlmPopoverTitle]', hostDirectives: [BrnPopoverTitle], host: { class: 'ds-popover__title' } })
export class HlmPopoverTitle {}

@Directive({ selector: '[hlmPopoverDescription]', hostDirectives: [BrnPopoverDescription], host: { class: 'ds-popover__description' } })
export class HlmPopoverDescription {}

@Directive({ selector: 'hlm-popover-footer', host: { class: 'ds-popover__footer' } })
export class HlmPopoverFooter {}
