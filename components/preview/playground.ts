// Storybook-style controls for the Button. Generates the matching template snippet live.
import { Component, computed, signal } from '@angular/core';
import { HlmButtonImports, type ButtonSize, type ButtonVariant } from '@ds/helm/button';
import { HlmIcon } from '@ds/helm/icon';

@Component({
  selector: 'button-playground',
  imports: [HlmButtonImports, HlmIcon],
  template: `
    <div class="pg">
      <div class="pg-stage demo-canvas">
        <button hlmBtn [variant]="variant()" [size]="size()" [iconOnly]="iconOnly()" [loading]="loading()" [disabled]="disabled()"
          [fullWidth]="fullWidth()" [attr.aria-label]="iconOnly() ? label() : null" (click)="clicked()">
          @if (iconOnly()) { <hlm-icon name="settings" /> } @else {
            @if (startIcon()) { <hlm-icon name="plus" /> }
            {{ label() }}
            @if (endIcon()) { <hlm-icon name="arrow-right" /> }
          }
        </button>
      </div>
      <div class="pg-controls" role="group" aria-label="Button controls">
        <label class="pg-field"><span>variant</span>
          <select [value]="variant()" (change)="variant.set($any($event.target).value)">
            @for (v of variants; track v) { <option [value]="v" [selected]="v === variant()">{{ v }}</option> }
          </select></label>
        <label class="pg-field"><span>size</span>
          <select [value]="size()" (change)="size.set($any($event.target).value)">
            @for (s of sizes; track s) { <option [value]="s" [selected]="s === size()">{{ s }}</option> }
          </select></label>
        <label class="pg-field"><span>label</span><input [value]="label()" (input)="label.set($any($event.target).value)" /></label>
        <div class="pg-checks">
          @for (c of checks; track c.key) {
            <label class="pg-check"><input type="checkbox" [checked]="c.sig()" (change)="c.sig.set($any($event.target).checked)" /> {{ c.key }}</label>
          }
        </div>
      </div>
      <div class="codeblock pg-code"><span class="cap">Template</span><pre><code>{{ code() }}</code></pre>
        <button type="button" class="copy" [attr.data-copy]="code()" data-kind="snippet">Copy</button></div>
    </div>
  `,
})
export class ButtonPlayground {
  protected readonly variants: ButtonVariant[] = ['primary', 'secondary', 'outline', 'ghost', 'danger', 'link'];
  protected readonly sizes: ButtonSize[] = ['sm', 'md', 'lg'];
  protected readonly variant = signal<ButtonVariant>('primary');
  protected readonly size = signal<ButtonSize>('md');
  protected readonly label = signal('Save changes');
  protected readonly startIcon = signal(false);
  protected readonly endIcon = signal(false);
  protected readonly iconOnly = signal(false);
  protected readonly loading = signal(false);
  protected readonly disabled = signal(false);
  protected readonly fullWidth = signal(false);
  protected readonly checks = [
    { key: 'startIcon', sig: this.startIcon }, { key: 'endIcon', sig: this.endIcon }, { key: 'iconOnly', sig: this.iconOnly },
    { key: 'loading', sig: this.loading }, { key: 'disabled', sig: this.disabled }, { key: 'fullWidth', sig: this.fullWidth },
  ];
  protected readonly code = computed(() => {
    const a = [
      'hlmBtn',
      this.variant() !== 'primary' && `variant="${this.variant()}"`,
      this.size() !== 'md' && `size="${this.size()}"`,
      this.iconOnly() && 'iconOnly',
      this.iconOnly() && `aria-label="${this.label()}"`,
      this.loading() && 'loading',
      this.disabled() && 'disabled',
      this.fullWidth() && 'fullWidth',
    ].filter(Boolean).join(' ');
    const inner = this.iconOnly() ? '<hlm-icon name="settings" />'
      : [this.startIcon() && '<hlm-icon name="plus" />', this.label(), this.endIcon() && '<hlm-icon name="arrow-right" />'].filter(Boolean).join(' ');
    return `<button ${a}>${inner}</button>`;
  });
  protected clicked() {
    window.dispatchEvent(new CustomEvent('ds-demo-action', { detail: { name: 'hlmBtn (click)', payload: { variant: this.variant(), size: this.size() } } }));
  }
}
