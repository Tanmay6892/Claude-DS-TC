import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCheckboxImports } from '@ds/helm/checkbox';
import { HlmDialogImports } from '@ds/helm/dialog';
import { HlmFieldImports } from '@ds/helm/field';

// Long content: the header and footer stay put and only the body scrolls. The page behind can't
// scroll while the dialog is open.
@Component({
  selector: 'dialog-scrolling-example',
  imports: [HlmButtonImports, HlmCheckboxImports, HlmDialogImports, HlmFieldImports],
  template: `
    <hlm-dialog>
      <button hlmBtn variant="secondary" brnDialogTrigger>Review data policy</button>
      <hlm-dialog-content *brnDialogContent size="lg">
        <hlm-dialog-header>
          <h2 hlmDialogTitle>Data processing policy</h2>
          <p hlmDialogDescription>Updated 1 December 2026. Read it before you turn on AI summaries.</p>
        </hlm-dialog-header>
        <hlm-dialog-body tabindex="0" aria-label="Policy text">
          @for (s of sections; track s; let i = $index) {
            <h3 class="text-label-md">{{ i + 1 }}. {{ s }}</h3>
            <p>Ticket content is processed in the region you chose during setup. Summaries are generated on demand and stored with the ticket for as long as the ticket exists. You can turn the feature off at any time; existing summaries are deleted within 30 days.</p>
          }
        </hlm-dialog-body>
        <hlm-dialog-footer>
          <hlm-field orientation="horizontal" style="margin-inline-end: auto">
            <input type="checkbox" hlmCheckbox #agree (change)="agreed.set(agree.checked)" />
            <label hlmLabel>I've read the policy</label>
          </hlm-field>
          <button hlmBtn variant="secondary" brnDialogClose>Not now</button>
          <button hlmBtn brnDialogClose [disabled]="!agreed()">Turn on</button>
        </hlm-dialog-footer>
      </hlm-dialog-content>
    </hlm-dialog>
  `,
})
export class DialogScrollingExample {
  protected readonly agreed = signal(false);
  protected readonly sections = ['What we process', 'Where it is stored', 'Who can see it', 'Retention', 'Sub-processors', 'Your controls', 'Security', 'Changes to this policy'];
}
