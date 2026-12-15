// Light/dark theme: sets data-color-scheme on <html>, which is what dist/tokens.css switches on.
import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';
const KEY = 'um-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  readonly theme = signal<Theme>(this.initial());

  constructor() {
    effect(() => {
      const t = this.theme();
      this.doc.documentElement.dataset['colorScheme'] = t;
      try { localStorage.setItem(KEY, t); } catch { /* storage unavailable */ }
    });
  }

  toggle() { this.theme.update((t) => (t === 'dark' ? 'light' : 'dark')); }

  private initial(): Theme {
    try { const saved = localStorage.getItem(KEY); if (saved === 'light' || saved === 'dark') return saved; } catch { /* ignore */ }
    return this.doc.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
