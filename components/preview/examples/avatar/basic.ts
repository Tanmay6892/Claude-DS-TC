import { Component } from '@angular/core';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmIcon } from '@ds/helm/icon';

// Image, initials fallback (no image, or the image failed), an icon fallback for teams, and both shapes.
// Every avatar is one image to screen readers, named by name.
@Component({
  selector: 'avatar-basic-example',
  imports: [HlmAvatarImports, HlmIcon],
  styles: `.row { display: flex; gap: var(--space-inline-md); align-items: center; flex-wrap: wrap; }`,
  template: `
    <div class="row">
      <hlm-avatar name="Asha Rao" [src]="photo" />
      <hlm-avatar name="Ravi Menon" />
      <hlm-avatar name="Mei Tan" src="data:image/gif;base64," />
      <hlm-avatar name="Billing team" shape="square"><hlm-icon name="user" /></hlm-avatar>
      <hlm-avatar name="Acme Retail" shape="square" />
    </div>
  `,
})
export class AvatarBasicExample {
  // A tiny inline picture so the example works offline. Use real photo URLs in your app.
  protected readonly photo = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#cce0f1"/><circle cx="20" cy="16" r="7" fill="#1f73b7"/><path d="M6 40c2-9 8-13 14-13s12 4 14 13z" fill="#1f73b7"/></svg>');
}
