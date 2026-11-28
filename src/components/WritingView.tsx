import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  PenTool,
  Play,
  Brush,
  Volume2,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Undo2,
  Eye,
  EyeOff,
  Search,
  Sparkles,
} from 'lucide-react';
import { HSK30_CHARS, HskWritableChar } from '../data/hskWords';
import { TONE_META, normalizeText } from '../utils/tones';
import { speakChinese, playSfx } from '../utils/audio';
import { UserProgress, WRITING_MASTERY_TARGET } from '../utils/storage';
import { HanziStrokeBox, StrokeStepsStrip } from './HanziStrokeBox';

interface WritingViewProps {
  initialHanzi?: string | null;
  initialHsk?: 1 | 2 | 3;
  initialUnit?: number | null;
  progress: UserProgress;
  onWritingComplete: (vocabId: number, mistakes: number) => void;
}

const FreeBrushPad: React.FC<{ char: string }> = ({ char }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef<{ color: string; width: number; points: { x: number; y: number }[] }[]>([]);
  const currentStrokeRef = useRef<{ color: string; width: number; points: { x: number; y: number }[] } | null>(null);

  const [inkColor, setInkColor] = useState('#1C1917');
  const [brushSize, setBrushSize] = useState(11);
  const [showWatermark, setShowWatermark] = useState(true);
  const [, setVersion] = useState(0);

  const redraw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const st of strokesRef.current) {
      if (st.points.length < 2) {
        if (st.points.length === 1) {
          ctx.fillStyle = st.color;
          ctx.beginPath();
          ctx.arc(st.points[0].x, st.points[0].y, st.width / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        continue;
      }
      ctx.strokeStyle = st.color;
      ctx.lineWidth = st.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (let i = 1; i < st.points.length; i++) {
        const prev = st.points[i - 1];
        const curr = st.points[i];
        ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) / 2, (prev.y + curr.y) / 2);
      }
      ctx.stroke();
    }
  };

  useEffect(() => {
    strokesRef.current = [];
    redraw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [char]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * e.currentTarget.width) / rect.width,
      y: ((e.clientY - rect.top) * e.currentTarget.height) / rect.height,
    };
  };

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const stroke = { color: inkColor, width: brushSize, points: [getPos(e)] };
    currentStrokeRef.current = stroke;
    strokesRef.current.push(stroke);
    redraw();
  };

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !currentStrokeRef.current) return;
    currentStrokeRef.current.points.push(getPos(e));
    redraw();
  };

  const handleUp = () => {
    drawingRef.current = false;
    currentStrokeRef.current = null;
    setVersion((v) => v + 1);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-[290px] h-[290px] sm:w-[310px] sm:h-[310px] rounded-2xl overflow-hidden mizige-grid border border-[#E7DDD0] shadow-sm select-none touch-none">
        {showWatermark && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center font-hanzi text-[220px] text-[#1C1917]/[0.11] leading-none">
            {char}
          </div>
        )}
        <canvas
          ref={canvasRef}
          width={310}
          height={310}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
          className="relative z-10 w-full h-full cursor-crosshair"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-[#E7DDD0]">
          {['#1C1917', '#C83E2B', '#1F6F5B'].map((hex) => (
            <button
              key={hex}
              type="button"
              onClick={() => setInkColor(hex)}
              className={`w-5 h-5 rounded-full cursor-pointer ${inkColor === hex ? 'ring-2 ring-offset-2 ring-[#C83E2B]' : 'opacity-70'}`}
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
        <input
          type="range"
          min={6}
          max={20}
          value={brushSize}
          onChange={(e) => setBrushSize(Number(e.target.value))}
          className="w-16 accent-[#C83E2B]"
          title="Cỡ bút"
        />
        <button
          type="button"
          onClick={() => setShowWatermark((v) => !v)}
          className="p-2 rounded-xl bg-white border border-[#E7DDD0] text-[#1C1917] cursor-pointer"
          title="Ẩn/hiện chữ mờ"
        >
          {showWatermark ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => {
            strokesRef.current.pop();
            redraw();
            setVersion((v) => v + 1);
          }}
          className="p-2 rounded-xl bg-white border border-[#E7DDD0] text-[#57534E] cursor-pointer"
          title="Lùi nét"
        >
          <Undo2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => {
            strokesRef.current = [];
            redraw();
            setVersion((v) => v + 1);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#C83E2B]/10 text-[#C83E2B] text-xs font-bold cursor-pointer"
        >
          <Eraser className="w-3.5 h-3.5" /> Xóa
        </button>
      </div>
    </div>
  );
};

export const WritingView: React.FC<WritingViewProps> = ({
  initialHanzi = null,
  initialHsk = 1,
  initialUnit = null,
  progress,
  onWritingComplete,
}) => {
  const [hskFilter, setHskFilter] = useState<1 | 2 | 3>(initialHsk);
  const [unitFilter, setUnitFilter] = useState<number>(initialUnit || 1);
  const [search, setSearch] = useState('');
  const [padMode, setPadMode] = useState<'quiz' | 'animate' | 'free'>('quiz');
  const [blindMode, setBlindMode] = useState(false);
  const [animSpeed, setAnimSpeed] = useState(1.0);
  const [autoNext, setAutoNext] = useState(true);
  const [quizRepKey, setQuizRepKey] = useState(0);
  const [banner, setBanner] = useState<{ kind: 'rep' | 'mastered' | 'retry'; text: string } | null>(null);
  const timerRef = useRef<number | null>(null);

  const unitsInLevel = useMemo(() => {
    if (hskFilter === 1) return Array.from({ length: 10 }, (_, i) => i + 1);
    if (hskFilter === 2) return Array.from({ length: 15 }, (_, i) => i + 11);
    return Array.from({ length: 20 }, (_, i) => i + 26);
  }, [hskFilter]);

  const queue = useMemo(() => {
    const q = normalizeText(search);
    if (q) {
      return HSK30_CHARS.filter(
        (v) =>
          v.hanzi.includes(search.trim()) ||
          v.pinyinPlain.includes(q) ||
          normalizeText(v.meaning).includes(q)
      ).slice(0, 60);
    }
    const byUnit = HSK30_CHARS.filter((v) => v.unit === unitFilter);
    return byUnit.length > 0 ? byUnit : HSK30_CHARS.filter((v) => v.hsk === hskFilter).slice(0, 35);
  }, [hskFilter, unitFilter, search]);

  const [selectedId, setSelectedId] = useState<number>(HSK30_CHARS[0].id);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (initialHanzi) {
      const found = HSK30_CHARS.find((v) => v.hanzi === initialHanzi);
      if (found) {
        setHskFilter(found.hsk);
        setUnitFilter(found.unit);
        setSelectedId(found.id);
        setSearch('');
        setBanner(null);
        setQuizRepKey((k) => k + 1);
      }
    }
  }, [initialHanzi]);

  useEffect(() => {
    if (initialUnit) {
      setUnitFilter(initialUnit);
      setHskFilter(initialUnit <= 10 ? 1 : initialUnit <= 25 ? 2 : 3);
    } else if (initialHsk) {
      setHskFilter(initialHsk);
      setUnitFilter(initialHsk === 1 ? 1 : initialHsk === 2 ? 11 : 26);
    }
  }, [initialHsk, initialUnit]);

  const current: HskWritableChar = useMemo(() => {
    return queue.find((v) => v.id === selectedId) || HSK30_CHARS.find((v) => v.id === selectedId) || queue[0] || HSK30_CHARS[0];
  }, [queue, selectedId]);

  const currentIdx = queue.findIndex((v) => v.id === current.id);
  const toneMeta = TONE_META[current.tone];
  const currentReps = progress.vocab[current.id]?.writtenCount ?? 0;
  const isMastered = currentReps >= WRITING_MASTERY_TARGET;
  const effectiveBlind = blindMode || currentReps === WRITING_MASTERY_TARGET - 1;

  // Group completion % ONLY counts mastered characters (>= 3 clean reps)
  const masteredCnt = queue.filter((c) => (progress.vocab[c.id]?.writtenCount ?? 0) >= WRITING_MASTERY_TARGET).length;
  const practicingCnt = queue.filter((c) => {
    const wc = progress.vocab[c.id]?.writtenCount ?? 0;
    return wc > 0 && wc < WRITING_MASTERY_TARGET;
  }).length;
  const pct = queue.length > 0 ? Math.round((masteredCnt / queue.length) * 100) : 0;

  const goRelative = (delta: number) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (!queue.length) return;
    const next = (currentIdx + delta + queue.length) % queue.length;
    setSelectedId(queue[next].id);
    setBanner(null);
    setQuizRepKey((k) => k + 1);
  };

  const handleQuizDone = ({ totalMistakes }: { totalMistakes: number }) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    onWritingComplete(current.id, totalMistakes);
    speakChinese(current.hanzi, 0.85);

    if (totalMistakes > 3) {
      playSfx('wrong', progress.soundEnabled);
      setBanner({ kind: 'retry', text: `Sai ${totalMistakes} nét — vẽ lại chuẩn hơn nhé!` });
      timerRef.current = window.setTimeout(() => setQuizRepKey((k) => k + 1), 1200);
      return;
    }

    const nextReps = currentReps + 1;
    if (nextReps < WRITING_MASTERY_TARGET) {
      playSfx('correct', progress.soundEnabled);
      setBanner({
        kind: 'rep',
        text:
          nextReps === WRITING_MASTERY_TARGET - 1
            ? `Xong lần ${nextReps}/3 — Lần 3 tự viết không nét mờ!`
            : `Xong lần ${nextReps}/3 — Luyện tiếp để thành thạo!`,
      });
      timerRef.current = window.setTimeout(() => setQuizRepKey((k) => k + 1), 1050);
    } else {
      playSfx('complete', progress.soundEnabled);
      setBanner({ kind: 'mastered', text: `Thành thạo "${current.hanzi}" (3/3) +25 XP!` });
      if (autoNext && currentReps < WRITING_MASTERY_TARGET) {
        timerRef.current = window.setTimeout(() => goRelative(1), 1400);
      }
    }
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Compact Header */}
      <div className="bg-white rounded-3xl p-4 border border-[#EDE5D8] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <PenTool className="w-5 h-5 text-[#C83E2B]" />
          <h1 className="text-base sm:text-lg font-extrabold text-[#1C1917]">
            Luyện viết 899 Hán tự HSK 3.0
          </h1>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-[#F3EDE3]">
          <button
            type="button"
            onClick={() => setPadMode('quiz')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
              padMode === 'quiz' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" /> Viết 3 vòng
          </button>
          <button
            type="button"
            onClick={() => setPadMode('animate')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
              padMode === 'animate' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
            }`}
          >
            <Play className="w-3.5 h-3.5" /> Xem nét
          </button>
          <button
            type="button"
            onClick={() => setPadMode('free')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
              padMode === 'free' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
            }`}
          >
            <Brush className="w-3.5 h-3.5" /> Tự do
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[275px_1fr] gap-4 items-start">
        {/* Left Character Picker */}
        <aside className="bg-white rounded-3xl border border-[#EDE5D8] p-3.5 space-y-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#A8A29E] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm chữ cần viết..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs focus:outline-none focus:border-[#C83E2B]"
            />
          </div>

          {!search && (
            <div className="space-y-2">
              <div className="grid grid-cols-3 gap-1 p-0.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0]">
                {([1, 2, 3] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setHskFilter(lvl);
                      const firstUnit = lvl === 1 ? 1 : lvl === 2 ? 11 : 26;
                      setUnitFilter(firstUnit);
                      const firstChar = HSK30_CHARS.find((c) => c.unit === firstUnit);
                      if (firstChar) setSelectedId(firstChar.id);
                      setBanner(null);
                    }}
                    className={`py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      hskFilter === lvl ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
                    }`}
                  >
                    HSK {lvl}
                  </button>
                ))}
              </div>

              <select
                value={unitFilter}
                onChange={(e) => {
                  const u = Number(e.target.value);
                  setUnitFilter(u);
                  const firstChar = HSK30_CHARS.find((c) => c.unit === u);
                  if (firstChar) setSelectedId(firstChar.id);
                  setBanner(null);
                  setQuizRepKey((k) => k + 1);
                }}
                className="w-full px-2.5 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-bold text-[#1C1917] cursor-pointer"
              >
                {unitsInLevel.map((u) => (
                  <option key={u} value={u}>
                    Bài {u} (HSK {hskFilter})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Unit Mastery Bar */}
          <div className="p-2.5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-1">
            <div className="flex justify-between text-[11px]">
              <span className="font-bold text-[#1C1917]">
                Thành thạo {masteredCnt}/{queue.length}
                {practicingCnt > 0 && <span className="text-amber-700 ml-1">· Tập: {practicingCnt}</span>}
              </span>
              <span className="font-extrabold text-[#1F6F5B]">{pct}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-[#E7DDD0] overflow-hidden">
              <div className="h-full rounded-full bg-[#1F6F5B] transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="grid grid-cols-5 gap-1.5 max-h-[300px] lg:max-h-[400px] overflow-y-auto pr-0.5">
            {queue.map((item) => {
              const active = item.id === current.id;
              const wc = progress.vocab[item.id]?.writtenCount ?? 0;
              const mastered = wc >= WRITING_MASTERY_TARGET;
              const practicing = wc > 0 && wc < WRITING_MASTERY_TARGET;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (timerRef.current) window.clearTimeout(timerRef.current);
                    setSelectedId(item.id);
                    setBanner(null);
                    setQuizRepKey((k) => k + 1);
                  }}
                  className={`relative aspect-square rounded-xl font-hanzi text-2xl flex items-center justify-center border transition cursor-pointer ${
                    active
                      ? 'bg-[#C83E2B] text-white border-[#C83E2B] shadow-xs scale-105 z-10'
                      : mastered
                        ? 'bg-[#1F6F5B]/12 text-[#1F6F5B] border-[#1F6F5B]/35'
                        : practicing
                          ? 'bg-amber-50 text-amber-900 border-amber-300'
                          : 'bg-[#FAF7F2] text-[#1C1917] border-[#EDE5D8]'
                  }`}
                >
                  {item.hanzi}
                  {!active && practicing && (
                    <span className="absolute bottom-0.5 right-0.5 text-[8px] font-sans font-extrabold text-amber-700 bg-amber-100 px-1 rounded leading-none">
                      {wc}/3
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Writing Board */}
        <section className="bg-white rounded-3xl border border-[#EDE5D8] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F3EDE3]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] flex items-center justify-center font-hanzi text-3xl text-[#1C1917]">
                {current.hanzi}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-xl font-extrabold ${progress.showToneColors ? toneMeta.textClass : 'text-[#1C1917]'}`}>
                    {current.pinyin}
                  </span>
                  {current.hanViet && (
                    <span className="px-1.5 py-0.5 rounded bg-[#C83E2B]/10 text-[#C83E2B] text-[10px] font-bold uppercase">
                      {current.hanViet}
                    </span>
                  )}
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#1C1917]">{current.meaning}</div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => speakChinese(current.hanzi, 0.85)}
                className="p-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#E7DDD0] text-[#C83E2B] cursor-pointer"
                title="Nghe phát âm"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goRelative(-1)}
                className="p-2 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-[#1C1917] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goRelative(1)}
                className="p-2 rounded-xl bg-[#1C1917] text-white cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sleek 3-Step Mastery Pills */}
          {padMode === 'quiz' && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8]">
              <span className="text-xs font-bold text-[#57534E]">
                {isMastered ? 'Đã thành thạo ✓' : 'Vẽ chuẩn 3 lần để thành thạo:'}
              </span>
              <div className="flex items-center gap-1.5">
                {[0, 1, 2].map((i) => {
                  const done = currentReps > i;
                  const active = currentReps === i;
                  return (
                    <span
                      key={i}
                      className={`px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold border ${
                        done
                          ? 'bg-[#1F6F5B] text-white border-[#1F6F5B]'
                          : active
                            ? 'bg-[#C83E2B]/12 text-[#C83E2B] border-[#C83E2B]/40'
                            : 'bg-white text-[#A8A29E] border-[#E7DDD0]'
                      }`}
                    >
                      {done ? `✓ ${i + 1}` : i === 2 ? '3 · Trí nhớ' : `Lần ${i + 1}`}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {banner && (
            <div
              className={`px-3.5 py-2.5 rounded-2xl border text-xs font-bold flex items-center justify-between gap-2 animate-pop ${
                banner.kind === 'mastered'
                  ? 'bg-[#1F6F5B]/12 border-[#1F6F5B]/35 text-[#1F6F5B]'
                  : banner.kind === 'retry'
                    ? 'bg-red-50 border-red-200 text-red-800'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 shrink-0" /> {banner.text}
              </span>
              {banner.kind === 'mastered' && (
                <button
                  type="button"
                  onClick={() => goRelative(1)}
                  className="px-2.5 py-1 rounded-lg bg-[#1F6F5B] text-white text-[11px] font-bold cursor-pointer"
                >
                  Chữ tiếp →
                </button>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-[320px_1fr] gap-5 items-start">
            <div className="flex flex-col items-center">
              {padMode === 'quiz' && (
                <HanziStrokeBox
                  key={`quiz-${current.id}-${quizRepKey}-${effectiveBlind}`}
                  char={current.hanzi}
                  size={296}
                  mode="quiz"
                  showOutline={!effectiveBlind}
                  onStrokeCorrect={() => playSfx('click', progress.soundEnabled)}
                  onStrokeMistake={() => playSfx('wrong', progress.soundEnabled)}
                  onQuizComplete={handleQuizDone}
                />
              )}

              {padMode === 'animate' && (
                <div className="flex flex-col items-center gap-2.5">
                  <HanziStrokeBox
                    key={`anim-${current.id}-${animSpeed}`}
                    char={current.hanzi}
                    size={296}
                    mode="view"
                    speed={animSpeed}
                    autoPlay
                  />
                  <div className="flex items-center gap-1 text-xs">
                    {[
                      [0.55, 'Chậm'],
                      [1.0, 'Vừa'],
                      [1.8, 'Nhanh'],
                    ].map(([spd, lbl]) => (
                      <button
                        key={String(spd)}
                        type="button"
                        onClick={() => setAnimSpeed(Number(spd))}
                        className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                          animSpeed === spd ? 'bg-[#1C1917] text-white' : 'bg-[#F3EDE3] text-[#57534E]'
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {padMode === 'free' && <FreeBrushPad char={current.hanzi} />}
            </div>

            <div className="space-y-3">
              {padMode === 'quiz' && (
                <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-2 text-xs">
                  <label className="flex items-center justify-between font-semibold text-[#44403C] cursor-pointer">
                    <span>Luôn ẩn nét mẫu (Trí nhớ)</span>
                    <input
                      type="checkbox"
                      checked={blindMode}
                      onChange={(e) => setBlindMode(e.target.checked)}
                      className="w-4 h-4 accent-[#C83E2B]"
                    />
                  </label>
                  <label className="flex items-center justify-between font-semibold text-[#44403C] cursor-pointer">
                    <span>Tự chuyển chữ sau 3/3</span>
                    <input
                      type="checkbox"
                      checked={autoNext}
                      onChange={(e) => setAutoNext(e.target.checked)}
                      className="w-4 h-4 accent-[#1F6F5B]"
                    />
                  </label>
                </div>
              )}

              <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8]">
                <StrokeStepsStrip char={current.hanzi} />
              </div>

              {current.sampleWords.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {current.sampleWords.map((w, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => speakChinese(w.zh, 0.85)}
                      className="px-2.5 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#EDE5D8] hover:border-[#C83E2B]/40 text-xs cursor-pointer"
                    >
                      <strong className="font-hanzi text-base text-[#1C1917] mr-1">{w.zh}</strong>
                      <span className="text-[#C83E2B] font-semibold mr-1">{w.py}</span>
                      <span className="text-[#78716C]">{w.vi}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
