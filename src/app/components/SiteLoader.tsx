import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const PHI = (1 + Math.sqrt(5)) / 2;

export default function SiteLoader({ ready, onComplete }: { ready: boolean; onComplete: () => void }) {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef(ready);

  useEffect(() => { readyRef.current = ready; }, [ready]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const overlay = overlayRef.current;
    const counter = counterRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !overlay || !counter || !ctx) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let diameter = 0;
    let sphereCenterY = 0;
    let percentage = 0;
    let lastPercentage = -1;
    let completedAt: number | null = null;
    let morphStarted: number | null = null;
    const started = performance.now();
    let previous = started;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const resize = () => {
      width = overlay.clientWidth;
      height = overlay.clientHeight;
      dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      diameter = Math.min(width * 0.42, height * 0.34, 240);
      // Sphere diameter : counter width = phi. Derive the gap from phi too.
      const counterWidth = diameter / PHI;
      const fontSize = counterWidth / 3;
      const gap = diameter / Math.pow(PHI, 4);
      sphereCenterY = height / 2;
      counter.style.width = `${counterWidth}px`;
      counter.style.fontSize = `${fontSize}px`;
      counter.style.top = `${sphereCenterY + diameter / 2 + gap}px`;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(overlay);
    resize();

    const smooth = (value: number) => value * value * value * (value * (value * 6 - 15) + 10);

    const tick = (now: number) => {
      const elapsed = now - started;
      const delta = Math.min(now - previous, 64);
      previous = now;
      const target = readyRef.current ? 100 : 94;
      percentage = reducedMotion ? target : Math.min(target, percentage + delta / 11);
      const integer = Math.floor(percentage);
      if (integer !== lastPercentage) {
        counter.textContent = `${integer}%`;
        counter.setAttribute('aria-valuenow', String(integer));
        lastPercentage = integer;
      }
      if (percentage >= 100 && completedAt === null) completedAt = now;
      if (completedAt !== null && morphStarted === null && (reducedMotion || now - completedAt >= 200)) {
        morphStarted = now;
      }
      const morphElapsed = morphStarted === null ? 0 : now - morphStarted;
      const morphDuration = 1300 / 1.1;
      const progress = reducedMotion ? (readyRef.current ? 1 : 0) : Math.min(1, morphElapsed / morphDuration);
      const blend = smooth(progress);
      const rotationElapsed = morphStarted === null ? elapsed : morphStarted - started;
      const rotation = reducedMotion ? 0.4 : rotationElapsed * 0.00075;
      // Correct for perspective so the rendered sphere fits the intended diameter.
      const radius = diameter / 2 * Math.sqrt(1 - 1 / (3.5 * 3.5));
      counter.style.opacity = String(1 - Math.min(1, progress * 4));
      // Keep the sphere's mesh balanced on narrow screens. Extra cells unfold
      // beyond the viewport, preserving the Hero's exact 56px grid spacing.
      const columns = Math.max(24, Math.ceil(width / 56));
      const rows = Math.max(16, Math.ceil(height / 56));
      // Choose fixed, Hero-aligned destinations before unfolding. Never
      // animate the origin or apply a late alignment correction.
      const offsetX = Math.round((width - columns * 56) / 112) * 56;
      const offsetY = Math.round((height - rows * 56) / 112) * 56;
      // Each point has a spherical position and its exact 56px Hero-grid destination.
      const project = (x: number, y: number): [number, number] => {
        const longitude = (x / (columns * 56)) * Math.PI * 2 + rotation;
        const latitude = (y / (rows * 56)) * Math.PI;
        const sx = Math.sin(latitude) * Math.sin(longitude);
        const sy = -Math.cos(latitude);
        const sz = Math.sin(latitude) * Math.cos(longitude);
        const perspective = 3.5 / (3.5 - sz);
        const sphereX = width / 2 + sx * radius * perspective;
        const sphereY = sphereCenterY + sy * radius * perspective;
        return [
          sphereX + (x + offsetX + 0.5 - sphereX) * blend,
          sphereY + (y + offsetY + 0.5 - sphereY) * blend,
        ];
      };

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const lines = new Path2D();
      const marks = new Path2D();
      const point = (path: Path2D, x: number, y: number, move = false) => {
        const [px, py] = project(x, y);
        if (move) path.moveTo(px, py);
        else path.lineTo(px, py);
      };
      for (let x = 0; x <= columns * 56; x += 56) {
        point(lines, x, 0, true);
        for (let y = 8; y <= rows * 56; y += 8) point(lines, x, y);
      }
      for (let y = 0; y <= rows * 56; y += 56) {
        point(lines, 0, y, true);
        for (let x = 8; x <= columns * 56; x += 8) point(lines, x, y);
      }
      for (let x = 0; x <= columns * 56; x += 56) {
        for (let y = 0; y <= rows * 56; y += 56) {
          point(marks, x - 4.5, y, true);
          point(marks, x + 4.5, y);
          point(marks, x, y - 4.5, true);
          point(marks, x, y + 4.5);
        }
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(255,255,255,${0.22 * (1 - blend) + 0.045 * blend})`;
      ctx.stroke(lines);
      ctx.strokeStyle = `rgba(255,255,255,${0.4 * (1 - blend) + 0.12 * blend})`;
      ctx.stroke(marks);

      const accent = (alpha: number) => {
        const cx = width / 2;
        const cy = sphereCenterY;
        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 400);
        gradient.addColorStop(0, `rgba(247,255,0,${alpha})`);
        gradient.addColorStop(0.4, `rgba(247,255,0,${alpha * 0.5})`);
        gradient.addColorStop(0.8, 'rgba(247,255,0,0)');
        gradient.addColorStop(1, 'rgba(247,255,0,0)');
        return gradient;
      };
      const accentStrength = width >= 768 ? 1 : 1 - blend;
      ctx.strokeStyle = accent((0.32 * (1 - blend) + 0.1 * blend) * accentStrength);
      ctx.stroke(lines);
      ctx.strokeStyle = accent(0.55 * accentStrength);
      ctx.stroke(marks);

      const reveal = reducedMotion ? progress : Math.min(1, Math.max(0, (morphElapsed - morphDuration) / 400));
      overlay.style.opacity = String(1 - reveal);
      if (reveal >= 1) {
        onComplete();
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.body.style.overflow = oldOverflow;
    };
  }, [reducedMotion, onComplete]);

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[100] overflow-hidden bg-background"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div
        ref={counterRef}
        role="progressbar"
        aria-label="Loading portfolio"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        className="absolute left-1/2 -translate-x-1/2 text-center font-semibold leading-none tracking-tight text-accent tabular-nums"
      >
        0%
      </div>
    </div>
  );
}
