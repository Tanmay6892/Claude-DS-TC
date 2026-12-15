// Brain (headless) Accordion, following the WAI-ARIA APG accordion pattern. No styles.
//   - Each header is a <button> inside a heading, with aria-expanded and aria-controls.
//   - Each panel is role="region" labelled by its header (turn off with region=false when there are
//     many panels, as APG advises), and is inert while collapsed.
//   - type 'single': one panel open at a time (collapsible lets it close too). 'multiple': any number.
//   - Keys: Enter/Space toggle (native button). ArrowDown/ArrowUp move between headers (wrapping),
//     Home/End jump to the first/last. Disabled items are skipped. Tab moves through the page as usual.
import {
  Directive, ElementRef, booleanAttribute, computed, contentChildren, forwardRef, inject, input, model,
} from '@angular/core';

let nextId = 0;

@Directive({ selector: '[brnAccordion]', exportAs: 'brnAccordion', host: { '(keydown)': '_onKeydown($event)', '[attr.data-type]': 'type()' } })
export class BrnAccordion {
  /** single: opening one closes the others. multiple: each item opens on its own. */
  readonly type = input<'single' | 'multiple'>('single');
  /** single only: the open item can be closed so that none is open. Default true. */
  readonly collapsible = input(true, { transform: booleanAttribute });
  /** Open item values. Two-way: [(value)]. An array in both modes. */
  readonly value = model<string[]>([]);
  readonly triggers = contentChildren(forwardRef(() => BrnAccordionTrigger), { descendants: true });

  isOpen(v: string) { return this.value().includes(v); }
  toggle(v: string) {
    const open = this.isOpen(v);
    if (this.type() === 'multiple') this.value.set(open ? this.value().filter((x) => x !== v) : [...this.value(), v]);
    else if (open) { if (this.collapsible()) this.value.set([]); }
    else this.value.set([v]);
  }

  protected _onKeydown(e: KeyboardEvent) {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
    const enabled = this.triggers().filter((t) => !t.item.disabled());
    const i = enabled.findIndex((t) => t.el === document.activeElement);
    if (i < 0 || !enabled.length) return;
    e.preventDefault();
    const n = enabled.length;
    const to = e.key === 'ArrowDown' ? (i + 1) % n : e.key === 'ArrowUp' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : n - 1;
    enabled[to].el.focus();
  }
}

@Directive({
  selector: '[brnAccordionItem]',
  exportAs: 'brnAccordionItem',
  host: { '[attr.data-state]': 'isOpen() ? "open" : "closed"', '[attr.data-disabled]': 'disabled() ? "" : null' },
})
export class BrnAccordionItem {
  /** Identifies the item in the accordion's value. */
  readonly value = input.required<string>({ alias: 'brnAccordionItem' });
  /** Can't be toggled; skipped by arrow keys. Its open state is kept. */
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly accordion = inject(BrnAccordion);
  readonly id = `brn-accordion-${nextId++}`;
  readonly isOpen = computed(() => this.accordion.isOpen(this.value()));
  toggle() { if (!this.disabled()) this.accordion.toggle(this.value()); }
}

@Directive({
  selector: 'button[brnAccordionTrigger]',
  exportAs: 'brnAccordionTrigger',
  host: {
    type: 'button',
    '[id]': 'item.id + "-trigger"',
    '[attr.aria-expanded]': 'item.isOpen()',
    '[attr.aria-controls]': 'item.id + "-panel"',
    // aria-disabled keeps the header focusable so people can still find it; native disabled would not
    '[attr.aria-disabled]': 'item.disabled() || null',
    '[attr.data-state]': 'item.isOpen() ? "open" : "closed"',
    '(click)': 'item.toggle()',
  },
})
export class BrnAccordionTrigger {
  readonly item = inject(BrnAccordionItem);
  readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}

@Directive({
  selector: '[brnAccordionContent]',
  exportAs: 'brnAccordionContent',
  host: {
    '[id]': 'item.id + "-panel"',
    '[attr.role]': 'region() ? "region" : null',
    '[attr.aria-labelledby]': 'region() ? item.id + "-trigger" : null',
    '[attr.data-state]': 'item.isOpen() ? "open" : "closed"',
    // inert: closed content is out of the tab order and the accessibility tree, but stays in the DOM so
    // the open/close height can animate
    '[attr.inert]': 'item.isOpen() ? null : ""',
  },
})
export class BrnAccordionContent {
  /** role="region" labelled by the header. Turn off for long lists (more than about six panels). */
  readonly region = input(true, { transform: booleanAttribute });
  readonly item = inject(BrnAccordionItem);
}
