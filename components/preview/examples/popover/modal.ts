import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmInputImports } from '@ds/helm/input';
import { HlmPopoverImports } from '@ds/helm/popover';

// modal: focus is trapped inside and the page behind ignores clicks until it closes. Use it when a
// stray click outside would lose typed input. For anything bigger than a few fields, use a Dialog.
@Component({
  selector: 'popover-modal-example',
  imports: [HlmButtonImports, HlmFieldImports, HlmInputImports, HlmPopoverImports],
  styles: `.col { display: grid; gap: var(--space-stack-sm); justify-items: start; }`,
  template: `
    <div class="col">
      <hlm-popover modal side="bottom" align="start" (closed)="saved.set(name())">
        <button hlmBtn variant="secondary" brnPopoverTrigger>Rename view</button>
        <hlm-popover-content *brnPopoverContent width="fixed">
          <hlm-popover-header><h3 hlmPopoverTitle>Rename view</h3></hlm-popover-header>
          <hlm-field>
            <label hlmLabel>View name</label>
            <input hlmInput [value]="name()" (input)="name.set($any($event.target).value)" />
          </hlm-field>
          <hlm-popover-footer>
            <button hlmBtn variant="secondary" size="sm" brnPopoverClose>Cancel</button>
            <button hlmBtn size="sm" brnPopoverClose>Save</button>
          </hlm-popover-footer>
        </hlm-popover-content>
      </hlm-popover>
      <span class="text-caption-md">Current name: {{ saved() }}</span>
    </div>
  `,
})
export class PopoverModalExample {
  protected readonly name = signal('Urgent – unassigned');
  protected readonly saved = signal('Urgent – unassigned');
}
