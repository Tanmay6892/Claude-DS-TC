import { Component } from '@angular/core';
import { HlmTabsImports } from '@ds/helm/tabs';

// Vertical: Up and Down arrows move. A disabled tab stays visible (so people know it exists) but is
// skipped by the keyboard and can't be selected.
@Component({
  selector: 'tabs-vertical-example',
  imports: [HlmTabsImports],
  styles: `:host { display: block; width: 100%; max-width: 640px; } p { margin: 0; } hlm-tabs-list { width: 180px; }`,
  template: `
    <hlm-tabs orientation="vertical" value="profile">
      <hlm-tabs-list aria-label="Settings">
        <button hlmTabsTrigger="profile">Profile</button>
        <button hlmTabsTrigger="notifications">Notifications</button>
        <button hlmTabsTrigger="security">Security</button>
        <button hlmTabsTrigger="billing" disabled>Billing (admins)</button>
      </hlm-tabs-list>
      <div hlmTabsContent="profile"><p>Name, photo and signature.</p></div>
      <div hlmTabsContent="notifications"><p>Email and desktop alerts.</p></div>
      <div hlmTabsContent="security"><p>Password and two-factor authentication.</p></div>
      <div hlmTabsContent="billing"><p>Plan and invoices.</p></div>
    </hlm-tabs>
  `,
})
export class TabsVerticalExample {}
