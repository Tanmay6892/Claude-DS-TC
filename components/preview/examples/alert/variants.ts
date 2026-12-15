import { Component } from '@angular/core';
import { HlmAlertImports } from '@ds/helm/alert';

// Static alerts that are part of the page. role="none" so screen readers don't treat them as news;
// they are read in order like any other content.
@Component({
  selector: 'alert-variants-example',
  imports: [HlmAlertImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); width: 100%; max-width: 640px; }`,
  template: `
    <div class="col">
      <hlm-alert variant="info" role="none">
        <h3 hlmAlertTitle>Scheduled maintenance on Sunday</h3>
        <p hlmAlertDescription>Reporting will be read-only from 02:00 to 03:00 IST. Tickets are not affected.</p>
      </hlm-alert>
      <hlm-alert variant="success" role="none">
        <h3 hlmAlertTitle>Email channel connected</h3>
        <p hlmAlertDescription>New emails to support&#64;acme.com now create tickets.</p>
      </hlm-alert>
      <hlm-alert variant="warning" role="none">
        <h3 hlmAlertTitle>Your trial ends in 3 days</h3>
        <p hlmAlertDescription>Add a payment method to keep your tickets, macros and settings.</p>
      </hlm-alert>
      <hlm-alert variant="danger" role="none">
        <h3 hlmAlertTitle>Twitter channel disconnected</h3>
        <p hlmAlertDescription>We can't fetch new mentions. Reconnect the account to start again.</p>
      </hlm-alert>
      <hlm-alert variant="neutral" role="none">
        <h3 hlmAlertTitle>You're viewing an archived view</h3>
        <p hlmAlertDescription>Changes won't be saved. Duplicate it to make your own copy.</p>
      </hlm-alert>
    </div>
  `,
})
export class AlertVariantsExample {}
