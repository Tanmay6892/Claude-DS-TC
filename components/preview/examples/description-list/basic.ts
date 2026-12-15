import { Component } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmDescriptionListImports } from '@ds/helm/description-list';

// Stacked in two columns for a record's details, and inline (label beside value) for a short settings
// summary. Missing values say "Not set" in subtle text instead of leaving a gap.
@Component({
  selector: 'description-list-basic-example',
  imports: [HlmDescriptionListImports, HlmBadgeImports],
  styles: `:host { display: grid; gap: var(--space-stack-xl); width: 100%; max-width: calc(var(--size-search-width) * 2); } .subtle { color: var(--color-foreground-neutral-subtle); }`,
  template: `
    <dl hlmDescriptionList [columns]="2">
      <hlm-description-item><dt hlmDescriptionTerm>Full name</dt><dd hlmDescriptionDetails>Ananya Iyer</dd></hlm-description-item>
      <hlm-description-item><dt hlmDescriptionTerm>Email</dt><dd hlmDescriptionDetails>ananya.iyer&#64;lumenlabs.io</dd></hlm-description-item>
      <hlm-description-item><dt hlmDescriptionTerm>Team</dt><dd hlmDescriptionDetails>Product</dd></hlm-description-item>
      <hlm-description-item><dt hlmDescriptionTerm>Phone</dt><dd hlmDescriptionDetails class="subtle">Not set</dd></hlm-description-item>
    </dl>
    <dl hlmDescriptionList layout="inline" divided>
      <hlm-description-item><dt hlmDescriptionTerm>Two-factor</dt><dd hlmDescriptionDetails><span hlmBadge size="sm" variant="success">On</span></dd></hlm-description-item>
      <hlm-description-item><dt hlmDescriptionTerm>Sign-in</dt><dd hlmDescriptionDetails>Email and password</dd></hlm-description-item>
      <hlm-description-item><dt hlmDescriptionTerm>Last active</dt><dd hlmDescriptionDetails>2 hours ago</dd></hlm-description-item>
    </dl>
  `,
})
export class DescriptionListBasicExample {}
