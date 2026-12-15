import { Component, signal } from '@angular/core';
import { HlmAlertImports } from '@ds/helm/alert';
import { HlmButtonImports } from '@ds/helm/button';

// Actions sit under the text; dismiss is the X. After a dismiss, focus moves to the heading of the
// section so keyboard users aren't dropped at the top of the page.
@Component({
  selector: 'alert-actions-example',
  imports: [HlmAlertImports, HlmButtonImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); width: 100%; max-width: 640px; } h3:focus { outline: none; }`,
  template: `
    <div class="col">
      <h3 class="text-label-md" tabindex="-1" #heading>Billing</h3>
      <hlm-alert #trial="hlmAlert" variant="warning" role="none" dismissible dismissLabel="Dismiss trial reminder" (dismissed)="heading.focus(); hidden.set(true)">
        <h3 hlmAlertTitle>Your trial ends in 3 days</h3>
        <p hlmAlertDescription>Add a payment method to keep your tickets, macros and settings.</p>
        <div hlmAlertActions>
          <button hlmBtn size="sm" variant="secondary">Add payment method</button>
          <button hlmBtn size="sm" variant="link">Compare plans</button>
        </div>
      </hlm-alert>
      @if (hidden()) { <button hlmBtn size="sm" variant="ghost" (click)="hidden.set(false); trial.reset()">Show the alert again</button> }
      <hlm-alert variant="info" role="none" [icon]="false">
        <p hlmAlertDescription>Without an icon, keep the title or text explicit: color alone doesn't carry the meaning.</p>
      </hlm-alert>
    </div>
  `,
})
export class AlertActionsExample {
  protected readonly hidden = signal(false);
}
