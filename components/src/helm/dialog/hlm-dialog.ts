// Helm (styled) Dialog, Spartan-style:
//   <hlm-dialog>
//     <button hlmBtn brnDialogTrigger>Edit profile</button>
//     <hlm-dialog-content *brnDialogContent="let ctx" size="md">
//       <hlm-dialog-header><h2 hlmDialogTitle>Edit profile</h2><p hlmDialogDescription>…</p></hlm-dialog-header>
//       <hlm-dialog-body>…</hlm-dialog-body>
//       <hlm-dialog-footer><button hlmBtn variant="secondary" brnDialogClose>Cancel</button>…</hlm-dialog-footer>
//     </hlm-dialog-content>
//   </hlm-dialog>
// Behaviour (focus trap, return, Escape, backdrop, scroll lock, labelling) is in @ds/brain/dialog.
import { ChangeDetectionStrategy, Component, Directive, Injectable, TemplateRef, Type, ViewEncapsulation, booleanAttribute, computed, inject, input } from '@angular/core';
import { DialogRef } from '@angular/cdk/dialog';
import { BrnDialog, BrnDialogClose, BrnDialogDescription, BrnDialogService, BrnDialogTitle, type BrnDialogOptions } from '@ds/brain/dialog';
import { HlmButton } from '@ds/helm/button';
import { HlmIcon, phXBold } from '@ds/helm/icon';

export type DialogSize = 'sm' | 'md' | 'lg';
const PANE = 'ds-dialog-pane';
const BACKDROP = 'ds-dialog-backdrop';

/** Root of a declarative dialog. Holds state; renders nothing itself. */
@Component({
  selector: 'hlm-dialog',
  exportAs: 'hlmDialog',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [{
    directive: BrnDialog,
    inputs: ['open', 'role', 'closeOnBackdrop', 'closeOnEscape', 'autoFocus', 'restoreFocus', 'data'],
    outputs: ['openChange', 'closed', 'opened'],
  }],
  host: { style: 'display: contents' },
  template: '<ng-content />',
})
export class HlmDialog {
  private readonly _brn = inject(BrnDialog);
  constructor() {
    this._brn.panelClass.set([PANE]);
    this._brn.backdropClass.set([BACKDROP]);
  }
  /** Open the dialog. */
  show() { this._brn.show(); }
  /** Close it; (closed) emits the result. */
  close(result?: unknown) { this._brn.close(result); }
}

/** The dialog card. Put *brnDialogContent on it. */
@Component({
  selector: 'hlm-dialog-content',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmButton, HlmIcon, BrnDialogClose],
  host: { '[class]': '"ds-dialog ds-dialog--" + size()' },
  template: `
    <ng-content />
    @if (_showClose()) {
      <button hlmBtn variant="ghost" size="sm" iconOnly brnDialogClose class="ds-dialog__close" [attr.aria-label]="closeLabel()"><hlm-icon [icon]="_x" /></button>
    }
  `,
})
export class HlmDialogContent {
  protected readonly _x = phXBold;
  /** Width: sm 400px, md 544px, lg 800px (size.dialog.*). Never wider than the viewport. */
  readonly size = input<DialogSize>('md');
  /** Show the close (X) button. Default: true for dialogs, false for alert dialogs. */
  readonly showClose = input<boolean | undefined, unknown>(undefined, { transform: (v: unknown) => (v === undefined ? undefined : booleanAttribute(v)) });
  /** Accessible name of the close button. */
  readonly closeLabel = input('Close');
  private readonly _role = inject(DialogRef, { optional: true })?.config.role;
  protected readonly _showClose = computed(() => this.showClose() ?? this._role !== 'alertdialog');
}

@Directive({ selector: 'hlm-dialog-header', host: { class: 'ds-dialog__header' } })
export class HlmDialogHeader {}

/** Scrolls when the content is taller than the viewport; header and footer stay put. */
@Directive({ selector: 'hlm-dialog-body', host: { class: 'ds-dialog__body' } })
export class HlmDialogBody {}

@Directive({ selector: 'hlm-dialog-footer', host: { class: 'ds-dialog__footer' } })
export class HlmDialogFooter {}

/** Dialog title. Use a heading (h2). Labels the dialog. */
@Directive({ selector: '[hlmDialogTitle]', hostDirectives: [BrnDialogTitle], host: { class: 'ds-dialog__title' } })
export class HlmDialogTitle {}

/** One or two sentences under the title. Describes the dialog. */
@Directive({ selector: '[hlmDialogDescription]', hostDirectives: [BrnDialogDescription], host: { class: 'ds-dialog__description' } })
export class HlmDialogDescription {}

/** Open a dialog from code with the helm look. The content should render <hlm-dialog-content>. */
@Injectable({ providedIn: 'root' })
export class HlmDialogService {
  private readonly _brn = inject(BrnDialogService);
  open<R = unknown, D = unknown, C = unknown>(content: Type<C> | TemplateRef<C>, options: BrnDialogOptions<D> = {}): DialogRef<R, C> {
    const extra = (v?: string | string[]) => (v ? (Array.isArray(v) ? v : [v]) : []);
    return this._brn.open<R, D, C>(content, { ...options, panelClass: [PANE, ...extra(options.panelClass)], backdropClass: [BACKDROP, ...extra(options.backdropClass)] });
  }
}
