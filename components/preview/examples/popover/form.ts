import { Component, signal } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCheckboxImports } from '@ds/helm/checkbox';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmPopoverImports } from '@ds/helm/popover';

// A short form in a popover: quick filters that apply in place. width="fixed" keeps the panel steady
// as the content changes. Apply closes it and focus returns to the trigger.
@Component({
  selector: 'popover-form-example',
  imports: [HlmBadgeImports, HlmButtonImports, HlmCheckboxImports, HlmFieldImports, HlmPopoverImports],
  styles: `fieldset { display: grid; gap: var(--space-stack-sm); margin: 0; padding: 0; border: 0; } legend { padding: 0; margin-bottom: var(--space-stack-sm); font: var(--text-label-md); }`,
  template: `
    <hlm-popover align="start">
      <button hlmBtn variant="secondary" brnPopoverTrigger>
        Filters @if (count()) { <span hlmBadge size="sm" variant="info" appearance="solid">{{ count() }}<span class="ds-visually-hidden"> active</span></span> }
      </button>
      <hlm-popover-content *brnPopoverContent width="fixed">
        <hlm-popover-header><h3 hlmPopoverTitle>Filter tickets</h3></hlm-popover-header>
        <fieldset>
          <legend>Status</legend>
          @for (s of statuses; track s) {
            <hlm-field orientation="horizontal">
              <input type="checkbox" hlmCheckbox [checked]="draft().includes(s)" (change)="toggle(s, $any($event.target).checked)" />
              <label hlmLabel>{{ s }}</label>
            </hlm-field>
          }
        </fieldset>
        <hlm-popover-footer>
          <button hlmBtn variant="ghost" size="sm" (click)="draft.set([])">Clear</button>
          <button hlmBtn size="sm" brnPopoverClose (click)="applied.set(draft())">Apply</button>
        </hlm-popover-footer>
      </hlm-popover-content>
    </hlm-popover>
  `,
})
export class PopoverFormExample {
  protected readonly statuses = ['New', 'Open', 'Pending', 'Solved'];
  protected readonly draft = signal<string[]>(['Open']);
  protected readonly applied = signal<string[]>(['Open']);
  protected readonly count = () => this.applied().length;
  protected toggle(s: string, on: boolean) { this.draft.update((d) => (on ? [...d, s] : d.filter((x) => x !== s))); }
}
