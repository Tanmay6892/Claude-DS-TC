import { Component } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';

// hlmBtn also works on <a>: button looks, link semantics (works with routerLink too).
// It stays a real link for screen readers and opens in a new tab with Cmd/Ctrl-click.
@Component({
  selector: 'button-as-link-example',
  imports: [HlmButtonImports, HlmIcon],
  template: `
    <a hlmBtn variant="outline" href="#button-usage">Read the guidelines <hlm-icon name="arrow-right" /></a>
    <a hlmBtn variant="link" href="#dropdown-menu">Dropdown menu docs</a>
    <a hlmBtn variant="secondary" href="#button" disabled>Disabled link</a>
  `,
})
export class ButtonAsLinkExample {}
