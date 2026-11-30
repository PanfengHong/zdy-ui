import type { MColorPickerFormat } from './types';

export interface RGB { r: number; g: number; b: number; a: number }
export interface HSB { h: number; s: number; b: number; a: number }

export const clamp = (v: number, min: number, max: number): number => Math.min(max, Math.max(min, v));

export const hexToRgb = (hex: string): RGB => {
  let h = hex.replace('#', '').trim();
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  if (h.length !== 6 && h.length !== 8) return { r: 0, g: 0, b: 0, a: 1 };
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const a = h.length === 8 ? Math.round(parseInt(h.slice(6, 8), 16) / 255 * 100) / 100 : 1;
  return { r: r || 0, g: g || 0, b: b || 0, a: isNaN(a) ? 1 : a };
};

export const rgbToHex = ({ r, g, b, a }: RGB): string => {
  const toHex = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  const base = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  return a < 1 ? `${base}${toHex(Math.round(a * 255))}` : base;
};

export const rgbToHsb = ({ r, g, b, a }: RGB): HSB => {
  const rN = r / 255;
  const gN = g / 255;
  const bN = b / 255;
  const max = Math.max(rN, gN, bN);
  const min = Math.min(rN, gN, bN);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rN) h = ((gN - bN) / d) % 6;
    else if (max === gN) h = (bN - rN) / d + 2;
    else h = (rN - gN) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return {
    h: Math.round(h),
    s: max === 0 ? 0 : Math.round(d / max * 100),
    b: Math.round(max * 100),
    a
  };
};

export const hsbToRgb = ({ h, s, b, a }: HSB): RGB => {
  const sN = s / 100;
  const bN = b / 100;
  const c = bN * sN;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = bN - c;
  let r = 0;
  let g = 0;
  let bl = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; bl = x; }
  else if (h < 240) { g = x; bl = c; }
  else if (h < 300) { r = x; bl = c; }
  else { r = c; bl = x; }
  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((bl + m) * 255),
    a
  };
};

export const parseColor = (color: string): RGB => {
  if (!color) return { r: 0, g: 0, b: 0, a: 1 };
  const c = color.trim();
  if (c.startsWith('#')) return hexToRgb(c);
  const rgbMatch = c.match(/^rgba?\(([^)]+)\)$/i);
  if (rgbMatch) {
    const parts = rgbMatch[1].split(',').map(p => parseFloat(p.trim()));
    return {
      r: parts[0] || 0,
      g: parts[1] || 0,
      b: parts[2] || 0,
      a: parts.length > 3 ? clamp(parts[3], 0, 1) : 1
    };
  }
  const hsbMatch = c.match(/^hs[bv]a?\(([^)]+)\)$/i);
  if (hsbMatch) {
    const parts = hsbMatch[1].split(',').map(p => parseFloat(p.trim()));
    return hsbToRgb({
      h: parts[0] || 0,
      s: parts[1] || 0,
      b: parts[2] || 0,
      a: parts.length > 3 ? clamp(parts[3], 0, 1) : 1
    });
  }
  return { r: 0, g: 0, b: 0, a: 1 };
};

export const formatColor = (rgb: RGB, format: MColorPickerFormat): string => {
  if (format === 'hex') return rgbToHex(rgb);
  if (format === 'rgb') {
    const { r, g, b, a } = rgb;
    return a < 1 ? `rgba(${r}, ${g}, ${b}, ${a})` : `rgb(${r}, ${g}, ${b})`;
  }
  const { h, s, b, a } = rgbToHsb(rgb);
  return a < 1 ? `hsba(${h}, ${s}%, ${b}%, ${a})` : `hsb(${h}, ${s}%, ${b}%)`;
};

export const checkerBg =
  'linear-gradient(45deg, #ddd 25%, transparent 25%), linear-gradient(-45deg, #ddd 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ddd 75%), linear-gradient(-45deg, transparent 75%, #ddd 75%)';
