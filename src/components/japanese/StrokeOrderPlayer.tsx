import { useEffect, useRef, useState } from 'react';
import { loadStrokeData, type CharacterStrokeData } from '@/lib/japanese/strokeLoader';

interface StrokeOrderPlayerProps {
  char: string;
}

const SPEED_OPTIONS = [0.7, 1.0, 1.5] as const;

export function StrokeOrderPlayer({ char }: StrokeOrderPlayerProps) {
  const [data, setData] = useState<CharacterStrokeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState(0); // 0..strokes.length
  const [strokeProgress, setStrokeProgress] = useState(1); // 0..1 for current active stroke
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<(typeof SPEED_OPTIONS)[number]>(1.0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );

  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const [pathLengths, setPathLengths] = useState<number[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setData(null);
    setActiveStep(0);
    setStrokeProgress(0);

    void loadStrokeData(char).then((loaded) => {
      if (!active) return;
      setData(loaded);
      setLoading(false);
      if (loaded) {
        if (reducedMotion) {
          setActiveStep(loaded.strokes.length);
          setStrokeProgress(1);
          setIsPlaying(false);
        } else {
          setActiveStep(0);
          setStrokeProgress(0);
          setIsPlaying(true);
        }
      }
    });

    return () => {
      active = false;
    };
  }, [char, reducedMotion]);

  useEffect(() => {
    if (!data) return;
    const lengths = data.strokes.map((_, idx) => {
      const el = pathRefs.current[idx];
      try {
        return el?.getTotalLength() ?? 120;
      } catch {
        return 120;
      }
    });
    setPathLengths(lengths);
  }, [data]);

  useEffect(() => {
    if (!data || !isPlaying || reducedMotion) return;
    const total = data.strokes.length;
    if (activeStep >= total) {
      setIsPlaying(false);
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    const durationMs = Math.max(420, 780 / speed);

    const tick = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;
      setStrokeProgress((prev) => {
        const next = prev + delta / durationMs;
        if (next >= 1) {
          if (activeStep + 1 < total) {
            setActiveStep(activeStep + 1);
            return 0;
          }
          setActiveStep(total);
          setIsPlaying(false);
          return 1;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [data, isPlaying, activeStep, speed, reducedMotion]);

  const handlePlayPause = () => {
    if (!data) return;
    if (reducedMotion) {
      setIsPlaying(false);
      return;
    }
    if (activeStep >= data.strokes.length) {
      setActiveStep(0);
      setStrokeProgress(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((p) => !p);
  };

  const handleReset = () => {
    if (!data) return;
    if (reducedMotion) {
      setActiveStep(1);
      setStrokeProgress(1);
      setIsPlaying(false);
      return;
    }
    setActiveStep(0);
    setStrokeProgress(0);
    setIsPlaying(true);
  };

  const handlePrevStep = () => {
    if (!data) return;
    setIsPlaying(false);
    setActiveStep((s) => Math.max(1, s - 1));
    setStrokeProgress(1);
  };

  const handleNextStep = () => {
    if (!data) return;
    setIsPlaying(false);
    setActiveStep((s) => Math.min(data.strokes.length, s + 1));
    setStrokeProgress(1);
  };

  const cycleSpeed = () => {
    const idx = SPEED_OPTIONS.indexOf(speed);
    setSpeed(SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length]);
  };

  if (loading) {
    return (
      <div className="w-full max-w-[260px] mx-auto aspect-square rounded-2xl bg-washi border border-sand animate-pulse flex items-center justify-center text-xs text-sumiMuted">
        Memuat urutan goresan...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-4 rounded-2xl bg-washi border border-sand text-center text-xs text-sumiMuted">
        Data urutan goresan untuk karakter <strong>{char}</strong> belum tersedia.
      </div>
    );
  }

  const totalStrokes = data.strokes.length;

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Practice Square Box */}
      <div className="relative w-full max-w-[240px] aspect-square rounded-2xl bg-washi border-2 border-sand overflow-hidden shadow-inner">
        <svg viewBox={data.viewBox} className="w-full h-full" aria-label={`Urutan goresan ${char}`}>
          {/* Crosshair Guides */}
          <line
            x1="54.5"
            y1="4"
            x2="54.5"
            y2="105"
            stroke="var(--soft-sand)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="4"
            y1="54.5"
            x2="105"
            y2="54.5"
            stroke="var(--soft-sand)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Faint Template Strokes */}
          {data.strokes.map((s) => (
            <path
              key={`bg-${s.order}`}
              d={s.d}
              fill="none"
              stroke="var(--soft-sand)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Animated / Active Strokes */}
          {data.strokes.map((s, idx) => {
            const len = pathLengths[idx] || 120;
            const isCompleted = reducedMotion
              ? idx < activeStep
              : idx < activeStep || activeStep >= totalStrokes;
            const isCurrent = !reducedMotion && idx === activeStep;
            const isHighlighted = reducedMotion && idx === activeStep - 1;

            let dashOffset = len;
            if (isCompleted) dashOffset = 0;
            else if (isCurrent) dashOffset = len * (1 - strokeProgress);

            return (
              <path
                key={`fg-${s.order}`}
                ref={(el) => {
                  pathRefs.current[idx] = el;
                }}
                d={s.d}
                fill="none"
                stroke={isCurrent || isHighlighted ? 'var(--torii-red)' : 'var(--sumi-ink)'}
                strokeWidth={isCurrent || isHighlighted ? '5.4' : '4.6'}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={len}
                strokeDashoffset={dashOffset}
                style={{ opacity: isCompleted || isCurrent || reducedMotion ? 1 : 0 }}
              />
            );
          })}

          {/* Stroke Order Number Badges */}
          {data.strokes.map((s, idx) => {
            const isActive = reducedMotion
              ? idx === activeStep - 1
              : idx === activeStep;
            return (
              <g key={`num-${s.order}`}>
                <circle
                  cx={s.start.x}
                  cy={s.start.y}
                  r="5.2"
                  fill={isActive ? 'var(--torii-red)' : 'var(--rice-paper)'}
                  stroke={isActive ? 'var(--rice-paper)' : 'var(--vermilion-orange)'}
                  strokeWidth="1.2"
                />
                <text
                  x={s.start.x}
                  y={s.start.y + 2.2}
                  textAnchor="middle"
                  fontSize="6"
                  fontWeight="800"
                  fill={isActive ? '#FFFDF9' : 'var(--torii-red)'}
                >
                  {s.order}
                </text>
              </g>
            );
          })}
        </svg>

        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-rice/90 border border-sand text-[10px] font-extrabold text-sumiMuted">
          {Math.min(activeStep, totalStrokes)}/{totalStrokes} goresan
        </span>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {!reducedMotion && (
          <button
            type="button"
            onClick={handlePlayPause}
            aria-label={isPlaying ? 'Jeda animasi goresan' : 'Putar animasi goresan'}
            className="min-h-[44px] px-3.5 rounded-full bg-vermilion text-[#FFFDF9] text-xs font-extrabold hover:bg-torii transition"
          >
            {isPlaying ? '⏸ Jeda' : '▶ Putar'}
          </button>
        )}
        <button
          type="button"
          onClick={handlePrevStep}
          aria-label="Langkah goresan sebelumnya"
          className="min-w-[44px] min-h-[44px] px-2.5 rounded-full bg-washi border border-sand text-xs font-bold text-sumi hover:border-vermilion transition"
        >
          ◀
        </button>
        <button
          type="button"
          onClick={handleNextStep}
          aria-label="Langkah goresan berikutnya"
          className="min-w-[44px] min-h-[44px] px-2.5 rounded-full bg-washi border border-sand text-xs font-bold text-sumi hover:border-vermilion transition"
        >
          ▶
        </button>
        <button
          type="button"
          onClick={handleReset}
          aria-label="Ulang animasi goresan"
          className="min-h-[44px] px-3 rounded-full bg-washi border border-sand text-xs font-bold text-sumi hover:border-vermilion transition"
        >
          ↺ Ulang
        </button>
        {!reducedMotion && (
          <button
            type="button"
            onClick={cycleSpeed}
            aria-label="Ubah kecepatan animasi"
            className="min-h-[44px] px-3 rounded-full bg-washi border border-sand text-xs font-bold text-torii hover:border-vermilion transition"
          >
            {speed}x
          </button>
        )}
      </div>

      {reducedMotion && (
        <p className="text-[11px] text-sumiMuted text-center">
          Mode hemat gerak aktif: gunakan tombol ◀ / ▶ untuk menelusuri tiap goresan.
        </p>
      )}
    </div>
  );
}
