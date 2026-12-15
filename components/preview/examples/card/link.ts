import { Component } from '@angular/core';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmCardImports } from '@ds/helm/card';

// A card that is one link: put hlmCard on the <a>. The whole surface is the target, it gets a hover
// and a focus ring, and screen readers read it as one link. Don't put other buttons inside.
@Component({
  selector: 'card-link-example',
  imports: [HlmCardImports, HlmBadgeImports],
  styles: `.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-inline-lg); width: 100%; }
    .metric { margin: 0; font: var(--text-heading-xl); letter-spacing: var(--text-heading-xl-letter-spacing); }`,
  template: `
    <div class="grid">
      <a hlmCard href="#card">
        <hlm-card-header><h3 hlmCardTitle>Open</h3><p hlmCardDescription>Assigned to you</p></hlm-card-header>
        <hlm-card-content><p class="metric">24</p></hlm-card-content>
      </a>
      <a hlmCard href="#card">
        <hlm-card-header><h3 hlmCardTitle>Overdue</h3><p hlmCardDescription>Past the SLA target</p></hlm-card-header>
        <hlm-card-content><p class="metric">3 <span hlmBadge variant="danger" size="sm">+2 today</span></p></hlm-card-content>
      </a>
      <a hlmCard href="#card">
        <hlm-card-header><h3 hlmCardTitle>Solved</h3><p hlmCardDescription>This week</p></hlm-card-header>
        <hlm-card-content><p class="metric">214</p></hlm-card-content>
      </a>
    </div>
  `,
})
export class CardLinkExample {}
