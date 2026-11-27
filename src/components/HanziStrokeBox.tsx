import React, { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import { RotateCcw, Play, Pause, Eye, EyeOff, Lightbulb, Sparkles } from 'lucide-react';

interface StrokeJson {
  strokes: string[];
  medians: number[][][];
}

const strokeCache = new Map<string, StrokeJson>();

export async function loadLocalCharData(char: string): Promise<StrokeJson> {
  if (strokeCache.has(char)) return strokeCache.get(char)!;
  const res = await fetch(`/hanzi-data/${encodeURIComponent(char)}.json`);
  if (!res.ok) throw new Error(`Không tìm thấy dữ liệu nét cho "${char}"`);
  const json = (await res.json()) as StrokeJson;
  strokeCache.set(char, json);
  return json;
}

interface HanziStrokeBoxProps {
  char: string;
  size?: number;
  mode: 'view' | 'quiz';
  showOutline?: boolean;
  highlightRadical?: boolean;
  speed?: number;
  autoPlay?: boolean;
  onQuizComplete?: (summary: { totalMistakes: number }) => void;
  onStrokeCorrect?: (strokeNum: number, totalStrokes: number) => void;
  onStrokeMistake?: () => void;
}

export const HanziStrokeBox: React.FC<HanziStrokeBoxProps> = ({
  char,
  size = 260,
  mode,
  showOutline = true,
  highlightRadical = true,
  speed = 1.1,
  autoPlay = false,
  onQuizComplete,
  onStrokeCorrect,
  onStrokeMistake,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [outlineOn, setOutlineOn] = useState(showOutline);
  const [strokeProgress, setStrokeProgress] = useState<{ current: number; total: number; mistakes: number }>({
    current: 0,
    total: 0,
    mistakes: 0,
  });
  const [quizDone, setQuizDone] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Keep latest callbacks in refs to avoid recreating HanziWriter on parent re-renders
  const cbRef = useRef({ onQuizComplete, onStrokeCorrect, onStrokeMistake });
  cbRef.current = { onQuizComplete, onStrokeCorrect, onStrokeMistake };

  useEffect(() => {
    setOutlineOn(showOutline);
  }, [showOutline]);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = '';
    setQuizDone(false);
    setLoadError(null);
    setIsAnimating(false);

    let cancelled = false;
    let totalStrokes = 0;

    loadLocalCharData(char)
      .then((data) => {
        if (cancelled || !containerRef.current) return;
        totalStrokes = data.strokes.length;
        setStrokeProgress({ current: 0, total: totalStrokes, mistakes: 0 });

        const writer = HanziWriter.create(containerRef.current, char, {
          width: size,
          height: size,
          padding: Math.round(size * 0.08),
          strokeColor: '#1C1917',
          radicalColor: highlightRadical ? '#C83E2B' : '#1C1917',
          outlineColor: '#D6CEC2',
          drawingColor: '#1F6F5B',
          highlightColor: '#C98A1C',
          strokeAnimationSpeed: speed,
          delayBetweenStrokes: Math.round(280 / speed),
          drawingWidth: Math.max(16, Math.round(size * 0.085)),
          showOutline: outlineOn,
          showCharacter: mode === 'view',
          showHintAfterMisses: 2,
          highlightOnComplete: true,
          charDataLoader: async () => data,
        });

        writerRef.current = writer;

        if (mode === 'quiz') {
          startQuizInternal(writer, totalStrokes);
        } else if (autoPlay) {
          setIsAnimating(true);
          writer.animateCharacter({
            onComplete: () => {
              if (!cancelled) setIsAnimating(false);
            },
          });
        }
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err instanceof Error ? err.message : 'Lỗi tải dữ liệu nét chữ');
      });

    return () => {
      cancelled = true;
      writerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [char, size, mode, highlightRadical, speed]);

  useEffect(() => {
    if (!writerRef.current) return;
    if (outlineOn) {
      writerRef.current.showOutline();
    } else {
      writerRef.current.hideOutline();
    }
  }, [outlineOn]);

  const startQuizInternal = (writer: HanziWriter, total: number) => {
    setQuizDone(false);
    setStrokeProgress({ current: 0, total, mistakes: 0 });
    writer.quiz({
      onMistake: (strokeData) => {
        setStrokeProgress((prev) => ({ ...prev, mistakes: strokeData.totalMistakes }));
        cbRef.current.onStrokeMistake?.();
      },
      onCorrectStroke: (strokeData) => {
        setStrokeProgress({
          current: strokeData.strokeNum + 1,
          total,
          mistakes: strokeData.totalMistakes,
        });
        cbRef.current.onStrokeCorrect?.(strokeData.strokeNum + 1, total);
      },
      onComplete: (summaryData) => {
        setQuizDone(true);
        setStrokeProgress((prev) => ({ ...prev, current: total, mistakes: summaryData.totalMistakes }));
        cbRef.current.onQuizComplete?.(summaryData);
      },
    });
  };

  const handleAnimate = () => {
    if (!writerRef.current) return;
    if (isAnimating) {
      writerRef.current.pauseAnimation();
      setIsAnimating(false);
    } else {
      setIsAnimating(true);
      writerRef.current.animateCharacter({
        onComplete: () => setIsAnimating(false),
      });
    }
  };

  const handleResetQuiz = () => {
    if (!writerRef.current) return;
    startQuizInternal(writerRef.current, strokeProgress.total);
  };

  const handleHint = () => {
    if (!writerRef.current || mode !== 'quiz') return;
    // Briefly flash the outline to guide the learner
    writerRef.current.showOutline();
    if (!outlineOn) {
      setTimeout(() => {
        if (!outlineOn && writerRef.current) writerRef.current.hideOutline();
      }, 950);
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative rounded-2xl overflow-hidden mizige-grid select-none touch-none shadow-sm border border-[#E7DDD0]"
        style={{ width: size, height: size }}
      >
        {loadError ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
            <span className="font-hanzi text-7xl text-[#1C1917]">{char}</span>
            <span className="text-xs text-[#C83E2B] mt-2">{loadError}</span>
          </div>
        ) : (
          <div ref={containerRef} className="w-full h-full cursor-crosshair" />
        )}

        {mode === 'quiz' && quizDone && (
          <div className="absolute inset-x-3 bottom-3 bg-[#1F6F5B]/95 text-white text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center justify-center gap-1.5 shadow-md animate-pop">
            <Sparkles className="w-3.5 h-3.5" />
            Hoàn thành! {strokeProgress.mistakes === 0 ? 'Chuẩn 100% không sai nét nào!' : `Lỗi: ${strokeProgress.mistakes} nét`}
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {mode === 'view' ? (
          <button
            type="button"
            onClick={handleAnimate}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold hover:bg-[#B23422] transition shadow-xs cursor-pointer"
          >
            {isAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isAnimating ? 'Tạm dừng' : 'Xem nét viết'}
          </button>
        ) : (
          <>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#F3EDE3] text-[#57534E]">
              Nét: <strong className="text-[#1C1917]">{strokeProgress.current}/{strokeProgress.total || '?'}</strong>
            </span>
            <button
              type="button"
              onClick={() => setOutlineOn((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                outlineOn
                  ? 'bg-white border-[#D6CEC2] text-[#1C1917] hover:bg-[#F3EDE3]'
                  : 'bg-[#1C1917] border-[#1C1917] text-white'
              }`}
              title={outlineOn ? 'Ẩn nét mờ để tự viết trí nhớ' : 'Hiện nét mờ để tô theo'}
            >
              {outlineOn ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {outlineOn ? 'Hiện nét mờ' : 'Chế độ trí nhớ'}
            </button>
            {!outlineOn && (
              <button
                type="button"
                onClick={handleHint}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-[#C98A1C]/15 text-[#9A670E] hover:bg-[#C98A1C]/25 transition cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                Gợi ý
              </button>
            )}
            <button
              type="button"
              onClick={handleResetQuiz}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-white border border-[#D6CEC2] text-[#1C1917] hover:bg-[#F3EDE3] transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Viết lại
            </button>
          </>
        )}
      </div>
    </div>
  );
};

interface StrokeStepsStripProps {
  char: string;
}

export const StrokeStepsStrip: React.FC<StrokeStepsStripProps> = ({ char }) => {
  const [strokes, setStrokes] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    loadLocalCharData(char)
      .then((data) => {
        if (active) setStrokes(data.strokes);
      })
      .catch(() => {
        if (active) setStrokes([]);
      });
    return () => {
      active = false;
    };
  }, [char]);

  if (!strokes.length) return null;

  return (
    <div className="w-full">
      <div className="text-xs font-semibold text-[#57534E] mb-2">
        Thứ tự từng nét ({strokes.length} nét):
      </div>
      <div className="flex flex-wrap gap-2">
        {strokes.map((_, stepIdx) => (
          <div
            key={stepIdx}
            className="flex flex-col items-center p-1 rounded-xl bg-[#FFFDF9] border border-[#E7DDD0] shadow-2xs"
          >
            <svg width="46" height="46" viewBox="0 0 1024 1024" className="block">
              <g transform="scale(1, -1) translate(0, -900)">
                {strokes.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill={
                      idx < stepIdx
                        ? '#1C1917'
                        : idx === stepIdx
                          ? '#C83E2B'
                          : '#E5DED3'
                    }
                  />
                ))}
              </g>
            </svg>
            <span className="text-[10px] font-bold text-[#57534E] leading-none mt-0.5">{stepIdx + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
