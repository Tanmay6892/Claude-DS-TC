// Name-based lookup for <hlm-icon name="..." weight="...">. Nothing is registered by default, so nothing
// is bundled until you ask for it: that is what keeps the bundle small.
import { makeEnvironmentProviders, provideEnvironmentInitializer, type EnvironmentProviders } from '@angular/core';
import type { IconDef, IconWeight } from './icon-def';

const registry = new Map<string, IconDef>();
const key = (name: string, weight: IconWeight) => `${name}:${weight}`;

/** Register icons for name lookup. Idempotent. Import only the constants you use, e.g. `registerIcons(phHouse, phHouseFill)`. */
export function registerIcons(...icons: readonly IconDef[]): void {
  for (const i of icons) registry.set(key(i.name, i.weight), i);
}

/** App-level provider form of `registerIcons`: `providers: [provideIcons(phHouse, phGear)]`. */
export function provideIcons(...icons: readonly IconDef[]): EnvironmentProviders {
  return makeEnvironmentProviders([provideEnvironmentInitializer(() => registerIcons(...icons))]);
}

/** Look up a registered icon. Falls back to the regular weight when the requested one isn't registered. */
export function lookupIcon(name: string, weight: IconWeight): IconDef | undefined {
  return registry.get(key(name, weight)) ?? registry.get(key(name, 'regular'));
}
