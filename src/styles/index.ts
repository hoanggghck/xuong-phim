import { classicStyle } from './classic/index.js';
import { pegStyle } from './peg/index.js';
import { pixelStyle } from './pixel/index.js';
import type { CharacterStyle, StyleName } from './types.js';

export const styles: Record<StyleName, CharacterStyle> = {
  peg: pegStyle,
  classic: classicStyle,
  pixel: pixelStyle,
};

export const getStyle = (name: StyleName): CharacterStyle => styles[name];

export type { CharacterStyle, StyleName, DrawContext } from './types.js';
export { STYLE_NAMES } from './types.js';
