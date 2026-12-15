// Preview runtime: bootstraps one Angular application and attaches each live example to its
// <div data-demo="id"> host on the static docs page. Built by `ng build preview` into one ES module.
import { ApplicationRef, createComponent, provideZonelessChangeDetection, type Type } from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { EXAMPLES } from './examples.generated';
import { ButtonPlayground } from './playground';
import './icons';

const registry: Record<string, Type<unknown>> = { ...EXAMPLES, 'button-playground': ButtonPlayground };

createApplication({ providers: [provideZonelessChangeDetection()] }).then((app: ApplicationRef) => {
  document.querySelectorAll<HTMLElement>('[data-demo]').forEach((host) => {
    const cmp = registry[host.dataset['demo']!];
    if (!cmp) { host.textContent = `Missing demo: ${host.dataset['demo']}`; return; }
    const ref = createComponent(cmp, { environmentInjector: app.injector, hostElement: host });
    app.attachView(ref.hostView);
  });
  document.documentElement.dataset['demosReady'] = 'true';
}).catch((err) => console.error(err));
