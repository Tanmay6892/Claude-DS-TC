// Helm App shell: the frame of an app page. A sidebar, an app bar and the main region, laid out by
// semantic tokens, with expanded / rail / drawer modes from @ds/brain/app-shell.
//   <hlm-app-shell>
//     <hlm-app-shell-sidebar aria-label="Main">…<nav hlmSidebarNav>…</nav></hlm-app-shell-sidebar>
//     <hlm-app-shell-header>
//       <button hlmBtn variant="ghost" iconOnly hlmAppShellTrigger aria-label="Toggle navigation"><hlm-icon [icon]="phSidebarSimple" /></button>
//       …
//     </hlm-app-shell-header>
//     <hlm-app-shell-main>…page…</hlm-app-shell-main>
//   </hlm-app-shell>
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, booleanAttribute, inject, input } from '@angular/core';
import { BrnAppShell, BrnAppShellInert, BrnAppShellSidebar, BrnAppShellTrigger } from '@ds/brain/app-shell';

@Component({
  selector: 'hlm-app-shell',
  exportAs: 'hlmAppShell',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [{ directive: BrnAppShell, inputs: ['collapsed'], outputs: ['collapsedChange'] }],
  host: { class: 'ds-app-shell' },
  template: `
    <ng-content select="hlm-app-shell-sidebar" />
    <div class="ds-app-shell__frame" brnAppShellInert>
      <ng-content select="hlm-app-shell-header" />
      <ng-content />
    </div>
    @if (shell.drawerOpen()) {
      <div class="ds-app-shell__backdrop" aria-hidden="true" (click)="shell.closeDrawer()"></div>
    }
  `,
  imports: [BrnAppShellInert],
})
export class HlmAppShell {
  readonly shell = inject(BrnAppShell);
}

/** The sidebar. Name it with aria-label when it holds more than one nav. */
@Component({
  selector: 'hlm-app-shell-sidebar',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [BrnAppShellSidebar],
  host: { class: 'ds-app-shell__sidebar' },
  template: '<ng-content />',
})
export class HlmAppShellSidebar {}

/** The app bar: a banner landmark at the top of the frame. Stays put while the page scrolls. */
@Directive({
  selector: 'hlm-app-shell-header',
  host: { class: 'ds-app-shell__header', role: 'banner' },
})
export class HlmAppShellHeader {}

/** Pushes the controls after it to the end of the app bar. */
@Directive({ selector: 'hlm-app-shell-spacer', host: { class: 'ds-app-shell__spacer', 'aria-hidden': 'true' } })
export class HlmAppShellSpacer {}

/** The main landmark. Content is centred up to size.page.max-width unless fluid. */
@Directive({
  selector: 'hlm-app-shell-main',
  host: { class: 'ds-app-shell__main', role: 'main', '[attr.data-fluid]': 'fluid() ? "" : null', tabindex: '-1' },
})
export class HlmAppShellMain {
  /** Let the content use the full width (boards, maps). */
  readonly fluid = input(false, { transform: booleanAttribute });
}

/** Put it on the button that opens, collapses or expands the sidebar. Needs aria-label. */
@Directive({ selector: 'button[hlmAppShellTrigger]', hostDirectives: [BrnAppShellTrigger] })
export class HlmAppShellTrigger {}
