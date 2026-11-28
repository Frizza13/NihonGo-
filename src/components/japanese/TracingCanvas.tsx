import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { loadStrokeData, type CharacterStrokeData } from '@/lib/japanese/strokeLoader';
import { sampleSvgPath, type Point2D } from '@/lib/japanese/svgPath';
import { validateStroke } from '@/lib/japanese/strokeValidator';

interface TracingCanvasProps {
  char: string;
  onMarkMastered?: () => void;
  isMastered?: boolean;
}

type BrushSize = 'tipis' | 'sedang' | 'tebal';
const BRUSH_WIDTH_MAP: Record<BrushSize, number> = {
  tipis: 4,
  sedang: 7,
  tebal: 11,
};

export function TracingCanvas({ char, onMarkMastered, isMastered = false }: TracingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [strokeData, setStrokeData] = useState<CharacterStrokeData | null>(null);
  const [guideMode, setGuideMode] = useState<'guided' | 'blank'>('guided');
  const [revealBlankAnswer, setRevealBlankAnswer] = useState(false);
  const [brushSize, setBrushSize] = useState<BrushSize>('sedang');

  const [drawnStrokes, setDrawnStrokes] = useState<Point2D[][]>([]);
  const activeStrokeRef = useRef<Point2D[] | null>(null);
  const isDrawingRef = useRef(false);

  const [feedback, setFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    setDrawnStrokes([]);
    setFeedback(null);
    setRevealBlankAnswer(false);

    void loadStrokeData(char).then((loaded) => {
      if (active) setStrokeData(loaded);
    });

    return () => {
      active = false;
    };
  }, [char]);

  const templateSamples = useMemo(() => {
    if (!strokeData) return [];
    return strokeData.strokes.map((s) => sampleSvgPath(s.d, 10));
  }, [strokeData]);

  // Redraw canvas cleanly on resize / stroke change / brush size
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const cssSize = Math.max(200, Math.round(rect.width || 240));
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;

    if (canvas.width !== cssSize * dpr || canvas.height !== cssSize * dpr) {
      canvas.width = cssSize * dpr;
      canvas.height = cssSize * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cssSize, cssSize);

    const scaleTo109 = cssSize / 109;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle =
      getComputedStyle(document.documentElement).getPropertyValue('--sumi-ink').trim() || '#2A1D18';
    ctx.lineWidth = BRUSH_WIDTH_MAP[brushSize];

    const renderStroke = (pts: Point2D[]) => {
      if (pts.length < 1) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x * scaleTo109, pts[0].y * scaleTo109);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x * scaleTo109, pts[i].y * scaleTo109);
      }
      ctx.stroke();
    };

    for (const s of drawnStrokes) {
      renderStroke(s);
    }
    if (activeStrokeRef.current) {
      renderStroke(activeStrokeRef.current);
    }

    ctx.restore();
  }, [drawnStrokes, brushSize, guideMode, revealBlankAnswer]);

  const toNormalizedPoint = (e: PointerEvent<HTMLCanvasElement>): Point2D => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 109;
    const y = ((e.clientY - rect.top) / rect.height) * 109;
    return {
      x: Math.max(0, Math.min(109, x)),
      y: Math.max(0, Math.min(109, y)),
    };
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = toNormalizedPoint(e);
    activeStrokeRef.current = [pt];
    setDrawnStrokes((prev) => [...prev]); // trigger live draw
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    const pt = toNormalizedPoint(e);
    activeStrokeRef.current.push(pt);

    // Draw incremental segment immediately on canvas for 60fps feel
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx && activeStrokeRef.current.length >= 2) {
      const dpr = window.devicePixelRatio || 1;
      const cssSize = canvas.width / dpr;
      const scale = cssSize / 109;
      const pts = activeStrokeRef.current;
      const p1 = pts[pts.length - 2];
      const p2 = pts[pts.length - 1];
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle =
        getComputedStyle(document.documentElement).getPropertyValue('--sumi-ink').trim() ||
        '#2A1D18';
      ctx.lineWidth = BRUSH_WIDTH_MAP[brushSize];
      ctx.beginPath();
      ctx.moveTo(p1.x * scale, p1.y * scale);
      ctx.lineTo(p2.x * scale, p2.y * scale);
      ctx.stroke();
      ctx.restore();
    }
  };

  const finishStroke = () => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    isDrawingRef.current = false;
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;

    if (finished.length < 2) return;

    const strokeIdx = drawnStrokes.length;
    setDrawnStrokes((prev) => [...prev, finished]);

    if (templateSamples[strokeIdx]) {
      const result = validateStroke(finished, templateSamples[strokeIdx]);
      setFeedback({ ok: result.isMatch, text: result.feedback });
    } else if (strokeData && strokeIdx >= strokeData.strokes.length) {
      setFeedback({
        ok: true,
        text: 'Goresan selesai! Kamu bisa mengulang atau menandai huruf ini hafal.',
      });
    }
  };

  const handleClear = () => {
    activeStrokeRef.current = null;
    isDrawingRef.current = false;
    setDrawnStrokes([]);
    setFeedback(null);
  };

  const handleUndo = () => {
    setDrawnStrokes((prev) => prev.slice(0, -1));
    setFeedback(null);
  };

  const totalExpected = strokeData?.strokes.length ?? 0;
  const showTemplate = guideMode === 'guided' || revealBlankAnswer;
  const completedAll = totalExpected > 0 && drawnStrokes.length >= totalExpected;

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            setGuideMode('guided');
            setRevealBlankAnswer(false);
          }}
          className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition ${
            guideMode === 'guided'
              ? 'bg-vermilion text-[#FFFDF9] border-vermilion'
              : 'bg-washi text-sumi border-sand'
          }`}
        >
          Ikuti Panduan
        </button>
        <button
          type="button"
          onClick={() => setGuideMode('blank')}
          className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition ${
            guideMode === 'blank'
              ? 'bg-vermilion text-[#FFFDF9] border-vermilion'
              : 'bg-washi text-sumi border-sand'
          }`}
        >
          Tanpa Panduan
        </button>
        {guideMode === 'blank' && (
          <button
            type="button"
            onClick={() => setRevealBlankAnswer((v) => !v)}
            className="min-h-[40px] px-3 py-1.5 rounded-full text-xs font-bold bg-rice border border-torii/40 text-torii hover:bg-torii/5 transition"
          >
            {revealBlankAnswer ? 'Sembunyikan Jawaban' : 'Tampilkan Jawaban'}
          </button>
        )}
      </div>

      {/* Practice Canvas Box */}
      <div className="relative w-full max-w-[260px] aspect-square rounded-2xl bg-washi border-2 border-sand overflow-hidden shadow-inner select-none">
        {/* Background SVG Template & Crosshair */}
        <svg
          viewBox="0 0 109 109"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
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
          {showTemplate &&
            strokeData?.strokes.map((s, idx) => {
              const isNext = idx === drawnStrokes.length;
              return (
                <g key={s.order}>
                  <path
                    d={s.d}
                    fill="none"
                    stroke={isNext ? 'var(--vermilion-orange)' : 'var(--soft-sand)'}
                    strokeOpacity={isNext ? 0.35 : 0.85}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {isNext && (
                    <>
                      <circle cx={s.start.x} cy={s.start.y} r="4.5" fill="var(--torii-red)" />
                      <text
                        x={s.start.x}
                        y={s.start.y + 2}
                        textAnchor="middle"
                        fontSize="5.5"
                        fontWeight="800"
                        fill="#FFFDF9"
                      >
                        {s.order}
                      </text>
                    </>
                  )}
                </g>
              );
            })}
        </svg>

        <canvas
          ref={canvasRef}
          aria-label={`Kanvas latihan menulis ${char}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          style={{ touchAction: 'none' }}
          className="relative z-10 w-full h-full cursor-crosshair block"
        />

        <span className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded-full bg-rice/90 border border-sand text-[10px] font-extrabold text-sumiMuted pointer-events-none">
          {drawnStrokes.length}/{totalExpected || '?'}
        </span>
      </div>

      {/* Brush, Undo & Clear Controls */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={handleUndo}
          disabled={drawnStrokes.length === 0}
          className="min-h-[44px] px-3.5 rounded-full bg-washi border border-sand text-xs font-bold text-sumi disabled:opacity-40 hover:border-vermilion transition"
        >
          ↶ Undo
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="min-h-[44px] px-3.5 rounded-full bg-washi border border-sand text-xs font-bold text-sumi hover:border-vermilion transition"
        >
          🗑️ Hapus
        </button>

        <div className="flex items-center rounded-full bg-washi border border-sand p-0.5">
          {(['tipis', 'sedang', 'tebal'] as BrushSize[]).map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setBrushSize(sz)}
              className={`min-h-[38px] px-2.5 rounded-full text-[11px] font-bold capitalize transition ${
                brushSize === sz ? 'bg-vermilion text-[#FFFDF9]' : 'text-sumiMuted'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Gentle Feedback & Optional Mastered CTA */}
      {feedback && (
        <div
          role="status"
          className={`w-full max-w-[280px] p-2.5 rounded-2xl border text-xs font-semibold flex items-center justify-between gap-2 ${
            feedback.ok
              ? 'bg-rice border-sand text-sumi'
              : 'bg-vermilion/10 border-vermilion/40 text-torii'
          }`}
        >
          <span>{feedback.text}</span>
          {!feedback.ok && (
            <button
              type="button"
              onClick={handleUndo}
              className="px-2.5 py-1 rounded-full bg-rice border border-sand text-[11px] font-bold text-sumi shrink-0"
            >
              Coba lagi
            </button>
          )}
        </div>
      )}

      {completedAll && onMarkMastered && !isMastered && (
        <button
          type="button"
          onClick={onMarkMastered}
          className="min-h-[44px] px-5 py-2 rounded-full bg-jp-gradient text-[#FFFDF9] text-xs font-extrabold shadow-sm hover:opacity-95 transition"
        >
          ✓ Tandai Sudah Hafal
        </button>
      )}
    </div>
  );
}
