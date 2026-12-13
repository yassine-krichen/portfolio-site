'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

import { PORTRAIT_COLS, PORTRAIT_ROWS, portraitLevels } from '@/content/portrait';

const RAMP = ' .:-=+*#%@';
const GLITCH = '01<>/\\{}[]#*+=';
const RADIUS = 6; // cells
const DECAY = 0.012; // per frame; slow so the trail lingers

/**
 * The hero portrait, drawn as text on a canvas. Characters near the pointer
 * scramble and pick up the accent, then settle back. With reduced motion it is
 * a static drawing and listens to nothing.
 */
export function AsciiPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const heat = new Float32Array(PORTRAIT_COLS * PORTRAIT_ROWS);
    const glyphs = new Array<string>(PORTRAIT_COLS * PORTRAIT_ROWS).fill('');
    const styles = getComputedStyle(canvas);
    const accent = styles.getPropertyValue('--color-accent').trim() || '#f5a524';
    const fontFamily = styles.fontFamily;
    let cellW = 0;
    let cellH = 0;
    let frame = 0;
    let intro = reduceMotion ? 1 : 0;

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width } = canvas.getBoundingClientRect();
      cellW = width / PORTRAIT_COLS;
      cellH = cellW / 0.55;
      const height = cellH * PORTRAIT_ROWS;
      canvas.style.height = `${height}px`;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${cellH * 0.92}px ${fontFamily}`;
      ctx.textBaseline = 'top';
      draw();
    }

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const visibleRows = Math.ceil(PORTRAIT_ROWS * intro);
      for (let y = 0; y < visibleRows; y++) {
        const row = portraitLevels[y];
        for (let x = 0; x < PORTRAIT_COLS; x++) {
          const level = row.charCodeAt(x) - 48;
          const i = y * PORTRAIT_COLS + x;
          const h = heat[i];
          if (level === 0 && h < 0.05) continue;
          if (h > 0.05) {
            if (!glyphs[i] || Math.random() < 0.06) {
              glyphs[i] = GLITCH[(Math.random() * GLITCH.length) | 0];
            }
            ctx.globalAlpha = Math.min(0.9, 0.25 + h);
            ctx.fillStyle = accent;
            ctx.fillText(glyphs[i], x * cellW, y * cellH);
          } else {
            // Kept dim so the portrait sits in the page rather than on top of it.
            ctx.globalAlpha = 0.12 + (level / 9) * 0.5;
            ctx.fillStyle = '#ececec';
            ctx.fillText(RAMP[level], x * cellW, y * cellH);
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    function tick() {
      let active = false;
      if (intro < 1) {
        intro = Math.min(1, intro + 0.025);
        active = true;
      }
      for (let i = 0; i < heat.length; i++) {
        if (heat[i] > 0) {
          heat[i] = Math.max(0, heat[i] - DECAY);
          if (heat[i] > 0) active = true;
          else glyphs[i] = '';
        }
      }
      draw();
      frame = active ? requestAnimationFrame(tick) : 0;
    }

    function wake() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function onPointerMove(event: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const cx = (event.clientX - rect.left) / cellW;
      const cy = (event.clientY - rect.top) / cellH;
      for (let y = Math.floor(cy - RADIUS); y <= cy + RADIUS; y++) {
        if (y < 0 || y >= PORTRAIT_ROWS) continue;
        for (let x = Math.floor(cx - RADIUS); x <= cx + RADIUS; x++) {
          if (x < 0 || x >= PORTRAIT_COLS) continue;
          const d = Math.hypot(x - cx, (y - cy) * 1.6) / RADIUS;
          if (d < 1) {
            const i = y * PORTRAIT_COLS + x;
            heat[i] = Math.max(heat[i], (1 - d) * 0.9);
          }
        }
      }
      wake();
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (!reduceMotion) {
      canvas.addEventListener('pointermove', onPointerMove);
      wake();
    }

    return () => {
      observer.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Portrait of Yassine Krichen drawn in ASCII characters"
      className="block w-full cursor-crosshair font-mono"
    />
  );
}
