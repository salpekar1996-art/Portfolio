import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Eye } from 'lucide-react';

const CELL = 56;
const PULL = 0.42;
const PULL_RADIUS = 170;
const STEP = 8;
const RIPPLE_DURATION = 900;
const RIPPLE_SPEED = 0.42;
const RIPPLE_WIDTH = 36;
const RIPPLE_STRENGTH = 14;

type Ripple = {
  x: number;
  y: number;
  startedAt: number;
};

function GravityGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 0, y: 0, on: false };
    const cur = { x: 0, y: 0, p: 0 };
    let ripples: Ripple[] = [];
    let frameTime = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;

    const warp = (x: number, y: number): [number, number] => {
      const dx = cur.x - x;
      const dy = cur.y - y;
      const t = PULL * cur.p * Math.exp(-(dx * dx + dy * dy) / (PULL_RADIUS * PULL_RADIUS));
      let warpedX = x + dx * t;
      let warpedY = y + dy * t;

      for (const ripple of ripples) {
        const age = frameTime - ripple.startedAt;
        const progress = age / RIPPLE_DURATION;
        if (progress < 0 || progress >= 1) continue;

        const rippleDx = warpedX - ripple.x;
        const rippleDy = warpedY - ripple.y;
        const distance = Math.hypot(rippleDx, rippleDy);
        const radius = age * RIPPLE_SPEED;
        const offsetFromWave = distance - radius;
        const envelope = Math.exp(-(offsetFromWave * offsetFromWave) / (RIPPLE_WIDTH * RIPPLE_WIDTH));
        const displacement =
          Math.sin(offsetFromWave * 0.16) *
          envelope *
          RIPPLE_STRENGTH *
          (1 - progress);

        if (distance > 0.01) {
          warpedX += (rippleDx / distance) * displacement;
          warpedY += (rippleDy / distance) * displacement;
        }
      }

      return [warpedX, warpedY];
    };

    const draw = (now = performance.now()) => {
      frameTime = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const lines = new Path2D();
      const marks = new Path2D();
      for (let gx = 0; gx <= w + CELL; gx += CELL) {
        const x = gx + 0.5;
        let [px, py] = warp(x, 0.5);
        lines.moveTo(px, py);
        for (let y = STEP; y <= h + STEP; y += STEP) {
          [px, py] = warp(x, y + 0.5);
          lines.lineTo(px, py);
        }
      }
      for (let gy = 0; gy <= h + CELL; gy += CELL) {
        const y = gy + 0.5;
        let [px, py] = warp(0.5, y);
        lines.moveTo(px, py);
        for (let x = STEP; x <= w + STEP; x += STEP) {
          [px, py] = warp(x + 0.5, y);
          lines.lineTo(px, py);
        }
      }
      for (let gx = 0; gx <= w + CELL; gx += CELL) {
        for (let gy = 0; gy <= h + CELL; gy += CELL) {
          const x = gx + 0.5;
          const y = gy + 0.5;
          const [ax, ay] = warp(x - 4.5, y);
          const [bx, by] = warp(x + 4.5, y);
          const [cx, cy] = warp(x, y - 4.5);
          const [dx, dy] = warp(x, y + 4.5);
          marks.moveTo(ax, ay);
          marks.lineTo(bx, by);
          marks.moveTo(cx, cy);
          marks.lineTo(dx, dy);
        }
      }

      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.stroke(lines);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.stroke(marks);

      if (window.matchMedia('(min-width: 768px)').matches) {
        const accent = (alpha: number) => {
          const g = ctx.createRadialGradient(cur.x, cur.y, 0, cur.x, cur.y, 400);
          g.addColorStop(0, `rgba(247, 255, 0, ${alpha})`);
          g.addColorStop(0.4, `rgba(247, 255, 0, ${alpha * 0.5})`);
          g.addColorStop(0.8, 'rgba(247, 255, 0, 0)');
          g.addColorStop(1, 'rgba(247, 255, 0, 0)');
          return g;
        };
        ctx.strokeStyle = accent(0.1);
        ctx.stroke(lines);
        ctx.strokeStyle = accent(0.55);
        ctx.stroke(marks);
      }

      for (const ripple of ripples) {
        const progress = (frameTime - ripple.startedAt) / RIPPLE_DURATION;
        if (progress < 0 || progress >= 1) continue;

        const radius = (frameTime - ripple.startedAt) * RIPPLE_SPEED;
        const fade = 1 - progress;
        const innerRadius = Math.max(0, radius - RIPPLE_WIDTH);
        const outerRadius = radius + RIPPLE_WIDTH;
        const ring = ctx.createRadialGradient(
          ripple.x,
          ripple.y,
          innerRadius,
          ripple.x,
          ripple.y,
          outerRadius,
        );
        ring.addColorStop(0, 'rgba(247, 255, 0, 0)');
        ring.addColorStop(0.5, `rgba(247, 255, 0, ${0.5 * fade})`);
        ring.addColorStop(1, 'rgba(247, 255, 0, 0)');

        ctx.strokeStyle = ring;
        ctx.stroke(lines);
        ctx.strokeStyle = ring;
        ctx.stroke(marks);
      }
    };

    const tick = (now: number) => {
      ripples = ripples.filter((ripple) => now - ripple.startedAt < RIPPLE_DURATION);
      const goal = target.on ? 1 : 0;
      cur.x += (target.x - cur.x) * 0.2;
      cur.y += (target.y - cur.y) * 0.2;
      cur.p += (goal - cur.p) * 0.1;

      const settled =
        Math.abs(target.x - cur.x) < 0.1 &&
        Math.abs(target.y - cur.y) < 0.1 &&
        Math.abs(goal - cur.p) < 0.002 &&
        ripples.length === 0;
      if (settled) {
        cur.x = target.x;
        cur.y = target.y;
        cur.p = goal;
      }
      draw(now);
      raf = settled ? 0 : requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      const rect = host.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      if (!target.on) {
        cur.x = target.x;
        cur.y = target.y;
      }
      target.on = !reduceMotion;
      kick();
    };
    const onLeave = () => {
      target.on = false;
      kick();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (reduceMotion || e.button !== 0) {
        return;
      }

      const rect = host.getBoundingClientRect();
      ripples = [
        ...ripples.slice(-2),
        {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          startedAt: performance.now(),
        },
      ];
      kick();
    };

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    host.addEventListener('mousemove', onMove);
    host.addEventListener('mouseleave', onLeave);
    host.addEventListener('pointerdown', onPointerDown);
    return () => {
      ro.disconnect();
      host.removeEventListener('mousemove', onMove);
      host.removeEventListener('mouseleave', onLeave);
      host.removeEventListener('pointerdown', onPointerDown);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

export default function Hero() {
  const words = ['Design', 'Solve', 'Create', 'Visualize', 'Simplify'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isGlitching, setIsGlitching] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  useEffect(() => {
    const currentWord = words[currentWordIndex];
    
    if (isTyping) {
      if (displayedText.length < currentWord.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentWord.slice(0, displayedText.length + 1));
        }, 100);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setIsGlitching(true);
          setTimeout(() => {
            setIsTyping(false);
            setIsGlitching(false);
          }, 400);
        }, 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      if (displayedText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        setIsTyping(true);
      }
    }
  }, [displayedText, isTyping, currentWordIndex]);

  return (
    <section 
      className="relative min-h-screen min-h-[100dvh] flex items-center justify-center px-5 sm:px-8 md:px-10 lg:px-16 pt-20 md:pt-24 pb-10 md:pb-12"
      onMouseMove={handleMouseMove}
    >
      {/* Gravity grid: base grid + yellow accent reveal that bends toward the cursor */}
      <GravityGrid />
      
      {/* Intense center glow that closely tracks the cursor */}
      <div 
        className="absolute inset-0 pointer-events-none hidden md:block opacity-40 mix-blend-screen"
        style={{
          background: `radial-gradient(circle 80px at ${mousePos.x}px ${mousePos.y}px, rgba(247, 255, 0, 0.15), transparent 100%)`,
        }}
      />

      <motion.div
        className="max-w-[1920px] w-full mx-auto relative z-10"
      >
        {/* ── MOBILE layout (< md) ── */}
        <div className="flex flex-col gap-6 md:hidden">
          {/* Text */}
          <motion.div
            className="flex flex-col items-start"
          >
            <span className="font-normal tracking-tight" style={{ fontSize: '20px', lineHeight: '1.3', marginBottom: '12px' }}>Hey, I'm</span>
            <span className="font-semibold tracking-tighter leading-none block" style={{ fontSize: 'clamp(40px, 11vw, 58px)' }}>
              Atharva Salpekar
            </span>
            <span className="block" style={{ marginTop: '2px' }}>
              <span className="font-normal tracking-tight" style={{ fontSize: '20px' }}>and I </span>
              <span className="text-accent relative inline-block align-baseline">
                <span className="relative inline-block tracking-tighter font-semibold" style={{ fontSize: 'clamp(40px, 11vw, 58px)', lineHeight: '1.1' }}>
                  {displayedText}.
                  <motion.span
                    className="inline-block ml-0.5 w-[2px] h-[0.85em] bg-accent align-middle"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
                  />
                  {isGlitching && (
                    <motion.span
                      className="absolute top-0 left-0 text-red-500 opacity-70 mix-blend-screen tracking-tighter font-semibold"
                      animate={{ x: [0, -3, 2, -1, 0], opacity: [0.7, 0.5, 0.8, 0.4, 0] }}
                      transition={{ duration: 0.4, times: [0, 0.25, 0.5, 0.75, 1] }}
                    >{displayedText}.</motion.span>
                  )}
                  {isGlitching && (
                    <motion.span
                      className="absolute top-0 left-0 text-cyan-400 opacity-70 mix-blend-screen tracking-tighter font-semibold"
                      animate={{ x: [0, 3, -2, 1, 0], opacity: [0.7, 0.4, 0.8, 0.5, 0] }}
                      transition={{ duration: 0.4, times: [0, 0.25, 0.5, 0.75, 1] }}
                    >{displayedText}.</motion.span>
                  )}
                </span>
              </span>
            </span>
          </motion.div>

          {/* Description + CTAs */}
          <motion.div
            className="flex flex-col gap-4 mt-0"
          >
            <p className="text-base text-muted-foreground leading-relaxed tracking-tight max-w-[360px]">
              I make digital experiences simpler, cleaner, and more enjoyable to use.
            </p>
            <div className="flex flex-row gap-3 w-full">
              <motion.a
                href="#work"
                className="inline-flex flex-1 items-center justify-center gap-2 px-3 py-3.5 bg-accent text-accent-foreground hover:opacity-90 transition-opacity relative overflow-hidden group text-xs sm:text-sm font-semibold"
                whileTap={{ scale: 0.97 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative whitespace-nowrap">Projects</span>
                <ArrowRight className="relative w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </motion.a>
              <motion.a
                href="https://drive.google.com/file/d/19i2j4IDNdNHpHtGtEw6xjg2h8JWup3w_/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 px-3 py-3.5 bg-transparent border border-white text-white hover:bg-white/5 transition-colors text-xs sm:text-sm font-semibold"
                whileTap={{ scale: 0.97 }}
              >
                <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="whitespace-nowrap">Resume</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* ── TABLET / DESKTOP layout (≥ md) ── */}
        <div className="hidden md:flex items-center justify-center">
          <div className="flex items-start">
            {/* Right column */}
            <motion.div
              className="flex flex-col items-start justify-center gap-4 lg:gap-8 xl:gap-10"
            >
              <div className="flex flex-col items-start text-left">
                <span className="font-light block tracking-tight" style={{ fontSize: '28px', lineHeight: '1.2', marginBottom: '16px' }}>Hey, I'm</span>
                <span className="font-medium block tracking-[-6px] whitespace-nowrap" style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: 'clamp(52px, 8vw, 84px)', lineHeight: '0.95' }}>Atharva Salpekar</span>
                <span className="block font-light" style={{ marginTop: '-8px' }}>
                  <span className="font-normal tracking-tight" style={{ fontSize: '28px' }}>and I </span>
                  <span className="text-accent relative inline-block text-left align-baseline">
                    <span className="relative inline-block tracking-tighter font-semibold" style={{ fontSize: 'clamp(52px, 8vw, 84px)', lineHeight: '1.1' }}>
                      {displayedText}.
                      <motion.span
                        className="inline-block ml-1 w-[2px] h-[0.9em] bg-accent align-middle"
                        animate={{ opacity: [1, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
                      />
                      {isGlitching && (
                        <motion.span
                          className="absolute top-0 left-0 text-red-500 opacity-70 mix-blend-screen tracking-tighter font-semibold"
                          animate={{ x: [0, -3, 2, -1, 0], opacity: [0.7, 0.5, 0.8, 0.4, 0] }}
                          transition={{ duration: 0.4, times: [0, 0.25, 0.5, 0.75, 1] }}
                        >{displayedText}.</motion.span>
                      )}
                      {isGlitching && (
                        <motion.span
                          className="absolute top-0 left-0 text-cyan-400 opacity-70 mix-blend-screen tracking-tighter font-semibold"
                          animate={{ x: [0, 3, -2, 1, 0], opacity: [0.7, 0.4, 0.8, 0.5, 0] }}
                          transition={{ duration: 0.4, times: [0, 0.25, 0.5, 0.75, 1] }}
                        >{displayedText}.</motion.span>
                      )}
                      {isGlitching && (
                        <motion.span
                          className="absolute top-0 left-0 opacity-60 tracking-tighter font-semibold"
                          animate={{ x: [0, 2, -3, 1, 0], y: [0, 1, -1, 0.5, 0], opacity: [0.6, 0.8, 0.4, 0.7, 0] }}
                          transition={{ duration: 0.4, times: [0, 0.25, 0.5, 0.75, 1] }}
                        >{displayedText}.</motion.span>
                      )}
                    </span>
                  </span>
                </span>
              </div>

              <div className="flex flex-col gap-4 w-full mt-[-10px]">
                <p className="text-base md:text-lg lg:text-xl font-light text-muted-foreground max-w-[440px] lg:max-w-[520px] xl:max-w-[600px] leading-[24px] tracking-tight">
                  I make digital experiences simpler, cleaner, and more enjoyable to use.
                </p>
                <div className="flex flex-row gap-3">
                  <motion.a
                    href="#work"
                    className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-3.5 bg-accent text-accent-foreground hover:opacity-90 transition-opacity relative overflow-hidden group text-sm md:text-base font-semibold"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.6 }}
                    />
                    <span className="relative">View Projects</span>
                    <ArrowRight className="relative w-4 h-4 md:w-5 md:h-5" />
                  </motion.a>
                  <motion.a
                    href="https://drive.google.com/file/d/19i2j4IDNdNHpHtGtEw6xjg2h8JWup3w_/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-3.5 bg-transparent border border-white text-white hover:bg-white/5 transition-colors text-sm md:text-base font-semibold"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Eye className="w-4 h-4 md:w-5 md:h-5" />
                    <span>Resume</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Scroll</span>
      </div>
    </section>
  );
}
