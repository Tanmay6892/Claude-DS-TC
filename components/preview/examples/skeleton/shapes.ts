import { Component } from '@angular/core';
import { HlmSkeletonImports } from '@ds/helm/skeleton';

// The three shapes: text lines (the last one shorter), a circle sized like an avatar, and a rectangle
// that you size with layout CSS. Match the shape and size of the content that will replace it.
@Component({
  selector: 'skeleton-shapes-example',
  imports: [HlmSkeletonImports],
  styles: `.grid { display: grid; grid-template-columns: auto 1fr; gap: var(--space-stack-md) var(--space-inline-md); align-items: center; width: 360px; }`,
  template: `
    <div class="grid">
      <hlm-skeleton variant="circle" size="md" />
      <hlm-skeleton variant="text" [lines]="2" />
      <hlm-skeleton variant="rect" style="grid-column: 1 / -1; height: 120px" />
      <hlm-skeleton variant="text" [lines]="3" style="grid-column: 1 / -1" />
    </div>
  `,
})
export class SkeletonShapesExample {}
