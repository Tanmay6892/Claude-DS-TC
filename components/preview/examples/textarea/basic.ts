import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmFieldImports } from '@ds/helm/field';
import { HlmTextareaImports } from '@ds/helm/textarea';

@Component({
  selector: 'textarea-basic-example',
  imports: [FormsModule, HlmFieldImports, HlmTextareaImports],
  styles: `.col { display: grid; gap: var(--space-stack-lg); width: 100%; max-width: 480px; }`,
  template: `
    <div class="col">
      <hlm-field>
        <label hlmLabel>Describe the issue</label>
        <textarea hlmTextarea rows="4" maxlength="500" [(ngModel)]="text"></textarea>
        <hlm-hint>Include what you expected and what happened. {{ text().length }} of 500 characters.</hlm-hint>
      </hlm-field>
      <hlm-field>
        <label hlmLabel>Internal note (fixed height)</label>
        <textarea hlmTextarea rows="2" [resizable]="false" placeholder="Only agents can see this"></textarea>
      </hlm-field>
    </div>
  `,
})
export class TextareaBasicExample {
  protected readonly text = signal('');
}
