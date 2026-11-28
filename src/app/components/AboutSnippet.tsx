import { useRef, useMemo } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';

if (typeof document !== 'undefined') {
  document.documentElement.style.position = 'relative';
  if (document.body) {
    document.body.style.position = 'relative';
  }
}

const LINES = [
  "A multidisciplinary designer blending product thinking with strong visual execution.",
  "From digital platforms to brand experiences, I focus on clarity, usability, and aesthetics.",
];

export function AboutSnippet() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const lineWordOffsets = useMemo(() => {
    const offsets: number[] = [];
    let count = 0;
    for (const line of LINES) {
      offsets.push(count);
      count += line.split(' ').length;
    }
    return offsets;
  }, []);

  const totalWords = useMemo(
    () => LINES.reduce((acc, l) => acc + l.split(' ').length, 0),
    []
  );

  const labelOpacity = useTransform(scrollYProgress, [0, 0.08], [0, 1]);
  const labelY = useTransform(scrollYProgress, [0, 0.08], [14, 0]);

  return (
    // Outer container: 200vh height gives ~100vh of scroll travel for the animation
    <section ref={containerRef} className="relative h-[200vh] w-full" style={{ position: 'relative' }}>
      {/* Sticky panel — stays pinned to viewport while the outer container scrolls */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center text-center px-4 md:px-8 lg:px-16 overflow-hidden">
        
        {/* Content wrapper */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Label */}
          <motion.p
            className="text-xs tracking-[0.2em] text-accent uppercase mb-8 md:mb-12"
            style={{ opacity: labelOpacity, y: labelY }}
          >
            About
          </motion.p>

          {/* Text lines */}
          <div className="max-w-3xl mb-10 md:mb-14 space-y-4 md:space-y-6">
            {LINES.map((line, lineIndex) => (
              <RevealLine
                key={lineIndex}
                text={line}
                wordOffset={lineWordOffsets[lineIndex]}
                totalWords={totalWords}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function RevealLine({
  text,
  wordOffset,
  totalWords,
  scrollYProgress,
}: {
  text: string;
  wordOffset: number;
  totalWords: number;
  scrollYProgress: MotionValue<number>;
}) {
  const words = text.split(' ');

  return (
    <p className="flex flex-wrap justify-center gap-x-[0.3em] gap-y-1 text-xl md:text-2xl lg:text-3xl tracking-tight text-foreground/90">
      {words.map((word, i) => (
        <WordSpan
          key={i}
          word={word}
          globalIndex={wordOffset + i}
          totalWords={totalWords}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </p>
  );
}

function WordSpan({
  word,
  globalIndex,
  totalWords,
  scrollYProgress,
}: {
  word: string;
  globalIndex: number;
  totalWords: number;
  scrollYProgress: MotionValue<number>;
}) {
  const start = (globalIndex / totalWords) * 0.82;
  const end = Math.min(start + 0.2, 0.88);

  const opacity = useTransform(scrollYProgress, [start, end], [0, 1], { clamp: true });
  const y = useTransform(scrollYProgress, [start, end], ['40%', '0%'], { clamp: true });
  const blur = useTransform(scrollYProgress, [start, end], [8, 0], { clamp: true });
  const blurString = useTransform(blur, (v) => `blur(${v}px)`);

  return (
    <span className="inline-block overflow-hidden" style={{ verticalAlign: 'bottom' }}>
      <motion.span
        className="inline-block"
        style={{ opacity, y, filter: blurString }}
      >
        {word}
      </motion.span>
    </span>
  );
}
