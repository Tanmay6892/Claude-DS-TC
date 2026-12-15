import { Component } from '@angular/core';
import { HlmAvatarImports } from '@ds/helm/avatar';

// A stacked group with max="3": the rest collapse into "+2", which is named "2 more". The group is
// role="group" and needs an aria-label that says who these people are. Next to a visible name, mark the
// avatar decorative so the name isn't read twice.
@Component({
  selector: 'avatar-group-example',
  imports: [HlmAvatarImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); } .person { display: flex; align-items: center; gap: var(--space-inline-sm); }`,
  template: `
    <div class="col">
      <hlm-avatar-group aria-label="Assignees" [max]="3" size="sm">
        <hlm-avatar name="Asha Rao" />
        <hlm-avatar name="Ravi Menon" />
        <hlm-avatar name="Mei Tan" />
        <hlm-avatar name="Tom Silva" />
        <hlm-avatar name="Lena Fischer" />
      </hlm-avatar-group>
      <span class="person"><hlm-avatar name="Asha Rao" size="sm" decorative status="online" /> Asha Rao</span>
    </div>
  `,
})
export class AvatarGroupExample {}
