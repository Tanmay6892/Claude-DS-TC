// Brain (headless) App shell: layout state for a page with a sidebar, an app bar and a main region.
// No styles. Three sidebar modes follow the viewport, read from the breakpoint tokens at runtime:
//   desktop (>= breakpoint.xl)  'expanded'  full sidebar; the trigger collapses it to a rail
//   tablet  (md to xl)          'rail'      icons only; the trigger expands it
//   mobile  (< breakpoint.md)   'drawer'    off-canvas; the trigger opens a modal drawer
// Drawer: the rest of the shell is inert while it is open, Escape or a link click closes it, focus
// moves into it on open and back to the trigger on close.
// BrnViewport also writes data-viewport="mobile|tablet|desktop" on <html>, so any component CSS can
// adapt to the same breakpoints without raw lengths in @media queries.
import {
  DOCUMENT, Directive, ElementRef, Injectable, Injector, afterNextRender, computed, contentChild, effect, forwardRef,
  inject, model, signal, untracked,
} from '@angular/core';

export type Viewport = 'mobile' | 'tablet' | 'desktop';
export type SidebarMode = 'expanded' | 'rail' | 'drawer';

/** The current viewport class, from the breakpoint.md and breakpoint.xl tokens. Provided in root. */
@Injectable({ providedIn: 'root' })
export class BrnViewport {
  private readonly _doc = inject(DOCUMENT);
  private readonly _value = signal<Viewport>('desktop');
  readonly current = this._value.asReadonly();

  constructor() {
    const win = this._doc.defaultView;
    if (!win?.matchMedia) return;
    const css = win.getComputedStyle(this._doc.documentElement);
    const md = css.getPropertyValue('--breakpoint-md').trim();
    const xl = css.getPropertyValue('--breakpoint-xl').trim();
    if (!md || !xl) return; // tokens.css not loaded: stay on desktop
    const atLeastMd = win.matchMedia(`(min-width: ${md})`);
    const atLeastXl = win.matchMedia(`(min-width: ${xl})`);
    const update = () => {
      const v: Viewport = !atLeastMd.matches ? 'mobile' : atLeastXl.matches ? 'desktop' : 'tablet';
      this._value.set(v);
      this._doc.documentElement.dataset['viewport'] = v;
    };
    update();
    atLeastMd.addEventListener('change', update);
    atLeastXl.addEventListener('change', update);
  }
}

let nextId = 0;

@Directive({
  selector: '[brnAppShell]',
  exportAs: 'brnAppShell',
  host: {
    '[attr.data-viewport]': 'viewport()',
    '[attr.data-sidebar]': 'mode()',
    '[attr.data-drawer-open]': 'drawerOpen() ? "" : null',
  },
})
export class BrnAppShell {
  readonly viewport = inject(BrnViewport).current;
  /** Desktop and tablet: the person's choice. undefined = follow the viewport (rail on tablet). */
  readonly collapsed = model<boolean | undefined>(undefined);
  /** Mobile only: the drawer is open. */
  readonly drawerOpen = signal(false);
  readonly sidebarId = `brn-app-shell-sidebar-${nextId++}`;

  readonly mode = computed<SidebarMode>(() => {
    const vp = this.viewport();
    if (vp === 'mobile') return 'drawer';
    return (this.collapsed() ?? vp === 'tablet') ? 'rail' : 'expanded';
  });
  /** What the trigger reports in aria-expanded. */
  readonly expanded = computed(() => (this.mode() === 'drawer' ? this.drawerOpen() : this.mode() === 'expanded'));

  private _returnFocus: HTMLElement | null = null;
  private readonly _sidebar = contentChild(forwardRef(() => BrnAppShellSidebar), { descendants: true });

  constructor() {
    // Leaving mobile closes the drawer; changing viewport class resets the person's collapse choice.
    effect(() => {
      this.viewport();
      untracked(() => { this.drawerOpen.set(false); this.collapsed.set(undefined); });
    });
  }

  toggle(from?: HTMLElement) {
    if (this.mode() === 'drawer') return this.drawerOpen() ? this.closeDrawer() : this.openDrawer(from);
    this.collapsed.set(this.mode() === 'expanded');
  }

  openDrawer(from?: HTMLElement) {
    this._returnFocus = from ?? (document.activeElement as HTMLElement | null);
    this.drawerOpen.set(true);
    this._sidebar()?.focusFirst();
  }

  closeDrawer(restoreFocus = true) {
    if (!this.drawerOpen()) return;
    this.drawerOpen.set(false);
    if (restoreFocus) this._returnFocus?.focus();
    this._returnFocus = null;
  }
}

/** The sidebar region. Inert while it is a closed drawer. */
@Directive({
  selector: '[brnAppShellSidebar]',
  host: {
    '[id]': '_shell.sidebarId',
    '[attr.inert]': '_shell.mode() === "drawer" && !_shell.drawerOpen() ? "" : null',
    '[attr.role]': '_shell.mode() === "drawer" && _shell.drawerOpen() ? "dialog" : null',
    '[attr.aria-modal]': '_shell.mode() === "drawer" && _shell.drawerOpen() ? "true" : null',
    '(keydown.escape)': '_onEscape($event)',
    '(click)': '_onClick($event)',
  },
})
export class BrnAppShellSidebar {
  protected readonly _shell = inject(BrnAppShell);
  private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly _injector = inject(Injector);

  /** After the drawer renders open, focus the current page link (or the first link or button). */
  focusFirst() {
    afterNextRender(() => {
      this._el.querySelector<HTMLElement>('[aria-current="page"], a[href], button:not([disabled])')?.focus();
    }, { injector: this._injector });
  }

  protected _onEscape(e: Event) {
    if (!this._shell.drawerOpen()) return;
    e.stopPropagation();
    this._shell.closeDrawer();
  }

  /** Following a link in the drawer closes it (the page changes under it). */
  protected _onClick(e: MouseEvent) {
    if (this._shell.drawerOpen() && (e.target as HTMLElement).closest('a[href]')) this._shell.closeDrawer(false);
  }
}

/** The main region (and app bar): inert while the drawer is open, so focus and reading stay in it. */
@Directive({
  selector: '[brnAppShellInert]',
  host: { '[attr.inert]': '_shell.drawerOpen() ? "" : null' },
})
export class BrnAppShellInert {
  protected readonly _shell = inject(BrnAppShell);
}

/** Opens the drawer on mobile and collapses or expands the sidebar elsewhere. Needs aria-label. */
@Directive({
  selector: 'button[brnAppShellTrigger]',
  host: {
    '[attr.aria-controls]': '_shell.sidebarId',
    '[attr.aria-expanded]': '_shell.expanded()',
    '(click)': '_shell.toggle(_el)',
  },
})
export class BrnAppShellTrigger {
  protected readonly _shell = inject(BrnAppShell);
  protected readonly _el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
