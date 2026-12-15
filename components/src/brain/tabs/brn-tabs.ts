// Brain (headless) Tabs, following the WAI-ARIA APG tabs pattern. No styles.
//   tablist: role=tablist, aria-orientation; one tab stop (roving tabindex)
//   tab: role=tab, aria-selected, aria-controls, tabindex 0 on the selected tab only
//   panel: role=tabpanel, aria-labelledby, hidden unless selected
// Arrow keys follow the orientation (and flip in RTL), Home/End jump, disabled tabs are skipped.
// activation 'automatic' selects on focus; 'manual' waits for Enter or Space.
import { Directive, ElementRef, booleanAttribute, computed, contentChildren, forwardRef, inject, input, model } from '@angular/core';

let nextId = 0;

@Directive({ selector: '[brnTabs]', exportAs: 'brnTabs', host: { '[attr.data-orientation]': 'orientation()' } })
export class BrnTabs<T = string> {
  /** Selected tab value. Two-way: [(value)]. */
  readonly value = model<T | undefined>(undefined);
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  /** automatic: arrow keys select as they move. manual: arrows move focus, Enter/Space selects. */
  readonly activation = input<'automatic' | 'manual'>('automatic');
  readonly id = `brn-tabs-${nextId++}`;

  readonly triggers = contentChildren(forwardRef(() => BrnTabsTrigger), { descendants: true });
  /** The selected value, or the first enabled tab when none is set. */
  readonly selected = computed(() => {
    const v = this.value();
    const ts = this.triggers();
    if (v !== undefined && ts.some((t) => Object.is(t.value(), v))) return v;
    return ts.find((t) => !t.disabled())?.value();
  });
  select(v: T) { this.value.set(v); }
  tabId(v: T) { return `${this.id}-tab-${String(v)}`; }
  panelId(v: T) { return `${this.id}-panel-${String(v)}`; }
}

@Directive({
  selector: '[brnTabsList]',
  exportAs: 'brnTabsList',
  host: { role: 'tablist', '[attr.aria-orientation]': '_tabs.orientation()', '(keydown)': '_onKeydown($event)' },
})
export class BrnTabsList {
  protected readonly _tabs = inject(BrnTabs);
  private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected _onKeydown(e: KeyboardEvent) {
    const all = this._tabs.triggers();
    const enabled = all.filter((t) => !t.disabled());
    const current = enabled.findIndex((t) => t.el === document.activeElement);
    if (current < 0 || !enabled.length) return;
    const vertical = this._tabs.orientation() === 'vertical';
    const rtl = getComputedStyle(this._el).direction === 'rtl';
    const next = vertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight';
    const prev = vertical ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft';
    let to = -1;
    if (e.key === next) to = (current + 1) % enabled.length;
    else if (e.key === prev) to = (current - 1 + enabled.length) % enabled.length;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = enabled.length - 1;
    if (to < 0) return;
    e.preventDefault();
    const t = enabled[to];
    t.el.focus();
    if (this._tabs.activation() === 'automatic') this._tabs.select(t.value());
  }
}

@Directive({
  selector: '[brnTabsTrigger]',
  exportAs: 'brnTabsTrigger',
  host: {
    role: 'tab',
    '[id]': '_tabs.tabId(value())',
    '[attr.aria-selected]': 'isSelected()',
    '[attr.aria-controls]': '_tabs.panelId(value())',
    '[attr.tabindex]': 'isSelected() ? 0 : -1',
    '[attr.disabled]': 'null',
    '[attr.aria-disabled]': 'disabled() || null',
    '[attr.data-state]': 'isSelected() ? "active" : "inactive"',
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '(click)': '_activate()',
  },
})
export class BrnTabsTrigger<T = string> {
  readonly value = input.required<T>({ alias: 'brnTabsTrigger' });
  /** aria-disabled: skipped by arrow keys and not selectable. */
  readonly disabled = input(false, { transform: booleanAttribute });
  protected readonly _tabs = inject<BrnTabs<T>>(BrnTabs);
  readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  readonly isSelected = computed(() => Object.is(this._tabs.selected(), this.value()));
  protected _activate() { if (!this.disabled()) this._tabs.select(this.value()); }
}

@Directive({
  selector: '[brnTabsContent]',
  exportAs: 'brnTabsContent',
  host: {
    role: 'tabpanel',
    '[id]': '_tabs.panelId(value())',
    '[attr.aria-labelledby]': '_tabs.tabId(value())',
    '[attr.tabindex]': 'focusable() ? 0 : null',
    '[hidden]': '!isSelected()',
    '[attr.data-state]': 'isSelected() ? "active" : "inactive"',
  },
})
export class BrnTabsContent<T = string> {
  readonly value = input.required<T>({ alias: 'brnTabsContent' });
  /** Keep the panel in the tab order (APG). Turn off when it starts with a focusable element. */
  readonly focusable = input(true, { transform: booleanAttribute });
  protected readonly _tabs = inject<BrnTabs<T>>(BrnTabs);
  readonly isSelected = computed(() => Object.is(this._tabs.selected(), this.value()));
}
