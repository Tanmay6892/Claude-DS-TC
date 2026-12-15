/** Six Phosphor weights. `regular` is the default; `fill` for selected/active; `duotone` for illustration-like accents. */
export type IconWeight = 'thin' | 'light' | 'regular' | 'bold' | 'fill' | 'duotone';
export const ICON_WEIGHTS: readonly IconWeight[] = ['thin', 'light', 'regular', 'bold', 'fill', 'duotone'];

/** One icon in one weight: the inner markup of a 256×256 Phosphor SVG that paints with currentColor. */
export interface IconDef {
  readonly name: string;
  readonly weight: IconWeight;
  readonly body: string;
}
