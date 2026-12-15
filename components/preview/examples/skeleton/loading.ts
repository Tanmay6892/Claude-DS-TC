import { Component, signal } from '@angular/core';
import { HlmAvatarImports } from '@ds/helm/avatar';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmSkeletonImports } from '@ds/helm/skeleton';

// The loading pattern. Skeletons are aria-hidden; the region says it is busy (aria-busy="true") and a
// visually hidden status message says what is loading. When the data arrives, aria-busy goes away and
// the real content replaces the skeleton in the same layout, so nothing jumps.
@Component({
  selector: 'skeleton-loading-example',
  imports: [HlmAvatarImports, HlmButtonImports, HlmSkeletonImports],
  styles: `
    .col { display: grid; gap: var(--space-stack-md); width: 360px; justify-items: start; }
    section { display: grid; gap: var(--space-stack-sm); width: 100%; }
    .row { display: flex; gap: var(--space-inline-md); align-items: center; min-height: var(--size-avatar-md); }
    .row > :last-child { flex: 1; }
    h3 { margin: 0; font: var(--text-heading-md); }
    p { margin: 0; }`,
  template: `
    <div class="col">
      <button hlmBtn variant="secondary" size="sm" (click)="reload()">Reload</button>
      <section aria-labelledby="sk-req" [attr.aria-busy]="loading() ? 'true' : null">
        <h3 id="sk-req">Requester</h3>
        <span role="status" class="ds-visually-hidden">{{ loading() ? 'Loading requester' : '' }}</span>
        @if (loading()) {
          <div class="row"><hlm-skeleton variant="circle" /><hlm-skeleton variant="text" [lines]="2" /></div>
        } @else {
          <div class="row"><hlm-avatar name="Asha Rao" decorative /><div><p><strong>Asha Rao</strong></p><p class="text-caption-md">asha.rao&#64;acme.example · Acme Retail</p></div></div>
        }
      </section>
    </div>
  `,
})
export class SkeletonLoadingExample {
  protected readonly loading = signal(true);
  constructor() { this.reload(); }
  protected reload() {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 2000);
  }
}
