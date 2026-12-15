import { Component } from '@angular/core';
import { HlmAvatarImports } from '@ds/helm/avatar';

// Five sizes from size.avatar.*: xs 24, sm 32, md 40 (default), lg 48, xl 64. xs shows one initial.
// Presence status adds a dot and is part of the accessible name ("Asha Rao, online").
@Component({
  selector: 'avatar-sizes-example',
  imports: [HlmAvatarImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); } .row { display: flex; gap: var(--space-inline-md); align-items: center; flex-wrap: wrap; }`,
  template: `
    <div class="col">
      <div class="row">
        <hlm-avatar name="Asha Rao" size="xs" />
        <hlm-avatar name="Asha Rao" size="sm" />
        <hlm-avatar name="Asha Rao" size="md" />
        <hlm-avatar name="Asha Rao" size="lg" />
        <hlm-avatar name="Asha Rao" size="xl" />
      </div>
      <div class="row">
        <hlm-avatar name="Asha Rao" status="online" />
        <hlm-avatar name="Ravi Menon" status="away" />
        <hlm-avatar name="Mei Tan" status="busy" />
        <hlm-avatar name="Tom Silva" status="offline" />
        <hlm-avatar name="Support bot" shape="square" status="online" size="lg" />
      </div>
    </div>
  `,
})
export class AvatarSizesExample {}
