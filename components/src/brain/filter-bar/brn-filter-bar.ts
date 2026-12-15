// Brain (headless) Filter bar search: behaviour for the search field of a filter bar. No styles.
//  - query is a two-way model: [(query)]
//  - Escape clears a non-empty query (and stops there, so it doesn't also close a dialog)
//  - an optional page shortcut ("/" by default) focuses the field from anywhere outside a text field
//  - type="search", role="searchbox" semantics come from the native input
import { DOCUMENT, Directive, ElementRef, inject, input, model } from '@angular/core';

@Directive({
  selector: 'input[brnFilterSearch]',
  exportAs: 'brnFilterSearch',
  host: {
    type: 'search',
    autocomplete: 'off',
    spellcheck: 'false',
    '[value]': 'query()',
    '[attr.aria-keyshortcuts]': 'shortcut() || null',
    '(input)': 'query.set($any($event.target).value)',
    '(keydown.escape)': '_onEscape($event)',
    '(document:keydown)': '_onDocumentKey($event)',
  },
})
export class BrnFilterSearch {
  /** The search text. Two-way: [(query)]. */
  readonly query = model('');
  /** Key that focuses the field from anywhere on the page. Empty string turns it off. */
  readonly shortcut = input('/');
  readonly el = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;
  private readonly _doc = inject(DOCUMENT);

  clear(focus = true) {
    this.query.set('');
    if (focus) this.el.focus();
  }

  protected _onEscape(e: Event) {
    if (!this.query()) return;
    e.preventDefault();
    e.stopPropagation();
    this.clear();
  }

  protected _onDocumentKey(e: KeyboardEvent) {
    const key = this.shortcut();
    if (!key || e.key !== key || e.metaKey || e.ctrlKey || e.altKey) return;
    const active = this._doc.activeElement as HTMLElement | null;
    if (active && (active.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName) || active.closest('[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]'))) return;
    e.preventDefault();
    this.el.focus();
    this.el.select();
  }
}
