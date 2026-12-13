/**
 * Design notes for the client deliveries: the palette, type and layout
 * blocks each site was composed from, read off the projects' own Tailwind
 * classes and globals, so the portfolio can show prototype → final.
 *
 * Block coordinates are in a 1568×772 frame, the size the final
 * screenshots were captured at.
 */

export type Swatch = { name: string; hex: string };

export type BlockKind = 'panel' | 'image' | 'heading' | 'text' | 'button' | 'circle';

export type LayoutBlock = {
  kind: BlockKind;
  x: number;
  y: number;
  w: number;
  h: number;
  /** prototype colour: a hex, or 'gradient' for the project's gradient */
  fill: string;
  /** buttons drawn as outlines in the prototype */
  outline?: boolean;
};

export type ClientDesign = {
  palette: Swatch[];
  type: { display: string; body: string; displayFamily: string; bodyFamily: string };
  /** the signature gradient, as CSS stops */
  gradient: { label: string; css: string; stops: string[] };
  canvas: string;
  blocks: LayoutBlock[];
  /** optional second screen, floated over the final */
  inset?: { src: string; alt: string };
};

const VI = {
  bg: '#f8fafc',
  ink: '#0f172a',
  black: '#171717',
  white: '#ffffff',
  green: '#22c55e',
  yellow: '#facc15',
  red: '#ef4444',
  line: '#e2e8f0',
};

const DN = { night: '#0e0e10', gold: '#d4af37', light: '#f9e076', deep: '#b39429', white: '#ffffff' };

const JDN = { stone900: '#1c1917', stone800: '#292524', stone300: '#d6d3d1', stone50: '#fafaf9', white: '#ffffff' };

export const clientDesign: Record<string, ClientDesign> = {
  'Vehicle inspection app': {
    palette: [
      { name: 'slate-50', hex: VI.bg },
      { name: 'slate-900', hex: VI.ink },
      { name: 'neutral-900', hex: VI.black },
      { name: 'pass', hex: VI.green },
      { name: 'watch', hex: VI.yellow },
      { name: 'fail', hex: VI.red },
    ],
    type: { display: 'Geist', body: 'Geist Mono', displayFamily: 'var(--font-geist)', bodyFamily: 'var(--font-geist-mono)' },
    gradient: { label: 'status ramp', css: `linear-gradient(90deg, ${VI.green}, ${VI.yellow}, ${VI.red})`, stops: [VI.green, VI.yellow, VI.red] },
    canvas: VI.bg,
    inset: { src: '/shots/vehicle-inspection-report.webp', alt: 'Inspection report screen of the vehicle inspection app' },
    blocks: [
      { kind: 'panel', x: 0, y: 0, w: 1568, h: 62, fill: VI.white },
      { kind: 'panel', x: 262, y: 13, w: 34, h: 34, fill: VI.black },
      { kind: 'heading', x: 304, y: 19, w: 112, h: 12, fill: VI.ink },
      { kind: 'text', x: 304, y: 38, w: 98, h: 6, fill: VI.ink },
      { kind: 'text', x: 1015, y: 22, w: 150, h: 16, fill: '#94a3b8' },
      { kind: 'button', x: 1183, y: 18, w: 123, h: 26, fill: VI.black },
      { kind: 'panel', x: 281, y: 83, w: 322, h: 127, fill: VI.white },
      { kind: 'heading', x: 300, y: 148, w: 18, h: 22, fill: VI.ink },
      { kind: 'text', x: 300, y: 104, w: 136, h: 10, fill: '#94a3b8' },
      { kind: 'panel', x: 623, y: 83, w: 322, h: 127, fill: VI.white },
      { kind: 'heading', x: 642, y: 148, w: 18, h: 22, fill: VI.ink },
      { kind: 'text', x: 642, y: 178, w: 108, h: 8, fill: VI.green },
      { kind: 'panel', x: 964, y: 83, w: 323, h: 127, fill: VI.black },
      { kind: 'heading', x: 984, y: 148, w: 68, h: 22, fill: VI.white },
      { kind: 'heading', x: 281, y: 242, w: 142, h: 15, fill: VI.ink },
      { kind: 'panel', x: 281, y: 282, w: 662, h: 362, fill: VI.white },
      { kind: 'circle', x: 297, y: 298, w: 40, h: 40, fill: '#f1f5f9' },
      { kind: 'text', x: 350, y: 305, w: 102, h: 11, fill: VI.ink },
      { kind: 'button', x: 831, y: 310, w: 70, h: 16, fill: '#dcfce7' },
      { kind: 'circle', x: 297, y: 371, w: 40, h: 40, fill: '#f1f5f9' },
      { kind: 'text', x: 350, y: 378, w: 116, h: 11, fill: VI.ink },
      { kind: 'button', x: 831, y: 383, w: 70, h: 16, fill: '#dcfce7' },
      { kind: 'circle', x: 297, y: 443, w: 40, h: 40, fill: '#f1f5f9' },
      { kind: 'text', x: 350, y: 450, w: 110, h: 11, fill: VI.ink },
      { kind: 'button', x: 858, y: 455, w: 43, h: 16, fill: '#fef9c3' },
      { kind: 'circle', x: 297, y: 516, w: 40, h: 40, fill: '#f1f5f9' },
      { kind: 'text', x: 350, y: 523, w: 106, h: 11, fill: VI.ink },
      { kind: 'button', x: 831, y: 528, w: 70, h: 16, fill: '#dcfce7' },
      { kind: 'circle', x: 297, y: 589, w: 40, h: 40, fill: '#f1f5f9' },
      { kind: 'text', x: 350, y: 596, w: 88, h: 11, fill: VI.ink },
      { kind: 'button', x: 831, y: 601, w: 70, h: 16, fill: '#dcfce7' },
      { kind: 'heading', x: 969, y: 240, w: 128, h: 15, fill: VI.ink },
      { kind: 'panel', x: 969, y: 279, w: 318, h: 77, fill: VI.white },
      { kind: 'panel', x: 969, y: 371, w: 318, h: 77, fill: VI.white },
      { kind: 'panel', x: 969, y: 462, w: 318, h: 77, fill: VI.white },
      { kind: 'panel', x: 969, y: 560, w: 318, h: 192, fill: VI.ink },
      { kind: 'text', x: 989, y: 642, w: 260, h: 40, fill: '#cbd5e1' },
    ],
  },
  'Day & Night Event Hall': {
    palette: [
      { name: 'night', hex: DN.night },
      { name: 'gold', hex: DN.gold },
      { name: 'gold light', hex: DN.light },
      { name: 'gold deep', hex: DN.deep },
      { name: 'white', hex: DN.white },
    ],
    type: { display: 'Playfair Display', body: 'Inter', displayFamily: 'var(--font-playfair)', bodyFamily: 'var(--font-inter)' },
    gradient: { label: 'gold leaf', css: `linear-gradient(90deg, ${DN.deep}, ${DN.light}, ${DN.gold})`, stops: [DN.deep, DN.light, DN.gold] },
    canvas: DN.night,
    blocks: [
      { kind: 'image', x: 0, y: 0, w: 1568, h: 772, fill: 'gradient' },
      { kind: 'heading', x: 166, y: 22, w: 124, h: 22, fill: DN.white },
      { kind: 'text', x: 166, y: 48, w: 76, h: 8, fill: DN.gold },
      { kind: 'text', x: 1028, y: 33, w: 222, h: 10, fill: DN.white },
      { kind: 'button', x: 1305, y: 21, w: 90, h: 36, fill: DN.gold },
      { kind: 'heading', x: 363, y: 218, w: 480, h: 58, fill: DN.gold },
      { kind: 'heading', x: 860, y: 218, w: 338, h: 58, fill: DN.white },
      { kind: 'text', x: 452, y: 302, w: 657, h: 14, fill: '#e5e5e5' },
      { kind: 'text', x: 680, y: 328, w: 201, h: 14, fill: '#e5e5e5' },
      { kind: 'button', x: 584, y: 377, w: 184, h: 42, fill: DN.gold },
      { kind: 'button', x: 782, y: 377, w: 195, h: 42, fill: DN.gold, outline: true },
      { kind: 'circle', x: 621, y: 479, w: 56, h: 56, fill: DN.gold },
      { kind: 'circle', x: 743, y: 479, w: 56, h: 56, fill: DN.gold },
      { kind: 'circle', x: 874, y: 479, w: 56, h: 56, fill: DN.gold },
      { kind: 'text', x: 607, y: 546, w: 347, h: 9, fill: '#e5e5e5' },
    ],
  },
  'JDN Roofing': {
    palette: [
      { name: 'stone-900', hex: JDN.stone900 },
      { name: 'stone-800', hex: JDN.stone800 },
      { name: 'stone-300', hex: JDN.stone300 },
      { name: 'stone-50', hex: JDN.stone50 },
      { name: 'white', hex: JDN.white },
    ],
    type: { display: 'Geist', body: 'Geist Mono', displayFamily: 'var(--font-geist)', bodyFamily: 'var(--font-geist-mono)' },
    gradient: { label: 'hairline fade', css: `linear-gradient(90deg, transparent, ${JDN.stone900}, transparent), ${JDN.stone300}`, stops: [JDN.stone300, JDN.stone900, JDN.stone300] },
    canvas: JDN.stone900,
    blocks: [
      { kind: 'image', x: 0, y: 65, w: 1568, h: 707, fill: 'gradient' },
      { kind: 'panel', x: 0, y: 0, w: 1568, h: 65, fill: JDN.white },
      { kind: 'circle', x: 176, y: 15, w: 34, h: 34, fill: JDN.stone300 },
      { kind: 'heading', x: 229, y: 23, w: 130, h: 18, fill: JDN.stone900 },
      { kind: 'text', x: 684, y: 28, w: 298, h: 9, fill: '#78716c' },
      { kind: 'button', x: 1309, y: 18, w: 89, h: 29, fill: JDN.stone900, outline: true },
      { kind: 'circle', x: 196, y: 177, w: 170, h: 170, fill: JDN.stone900, outline: true },
      { kind: 'heading', x: 164, y: 405, w: 540, h: 48, fill: JDN.white },
      { kind: 'heading', x: 164, y: 478, w: 500, h: 48, fill: JDN.white },
      { kind: 'text', x: 164, y: 556, w: 52, h: 2, fill: JDN.stone300 },
      { kind: 'text', x: 164, y: 585, w: 408, h: 12, fill: '#e7e5e4' },
      { kind: 'text', x: 164, y: 611, w: 402, h: 12, fill: '#e7e5e4' },
      { kind: 'button', x: 164, y: 658, w: 157, h: 32, fill: JDN.stone300, outline: true },
      { kind: 'button', x: 335, y: 658, w: 232, h: 32, fill: JDN.stone50 },
      { kind: 'heading', x: 975, y: 378, w: 418, h: 62, fill: JDN.white },
    ],
  },
};
