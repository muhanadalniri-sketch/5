// Shared tokens for web
import tokens from './tokens.json';
export type ThemeKey = 'omanOil' | 'nama';

export const motion = tokens.motion;
export const radii = tokens.radii;
export const concave = tokens.concave;
export const semantic = tokens.semantic;
export const theme = tokens.theme;

export function gradientFor(themeKey: ThemeKey) {
  const t = themeKey === 'omanOil' ? theme.omanOil : theme.nama;
  return `linear-gradient(${t.gradient.angle}deg, ${t.gradient.from}, ${t.gradient.to})`;
}
