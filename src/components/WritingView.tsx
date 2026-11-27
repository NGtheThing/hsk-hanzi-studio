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
  CheckCircle2,
  Search,
  Sparkles,
  RotateCw,
  Award,
} from 'lucide-react';
import { VOCAB_DATA, GROUPS, VocabChar } from '../data/vocab';
import { HSK30_WORDS } from '../data/hskWords';
import { TONE_META, normalizeText } from '../utils/tones';
import { speakChinese, playSfx } from '../utils/audio';
import { UserProgress, WRITING_MASTERY_TARGET } from '../utils/storage';
import { HanziStrokeBox, StrokeStepsStrip } from './HanziStrokeBox';

interface WritingViewProps {
  initialChar?: VocabChar | null;
  initialHanzi?: string | null;
  initialGroupId?: number | null;
  progress: UserProgress;
  onWritingComplete: (vocabId: number, mistakes: number) => void;
}

// Build complete 899+ unique Hanzi catalog from all 2,245 HSK 3.0 words + 525 sheet chars
const ALL_WRITABLE_CHARS: VocabChar[] = (() => {
  const map = new Map<string, VocabChar>();
  for (const v of VOCAB_DATA) {
    map.set(v.hanzi, v);
  }
  let nextExtraId = 20001;
  for (const w of HSK30_WORDS) {
    const chars = Array.from(w.hanzi).filter((ch) => /[\u4e00-\u9fff]/.test(ch));
    for (const ch of chars) {
      if (!map.has(ch)) {
        const isSingle = w.hanzi === ch;
        map.set(ch, {
          id: nextExtraId++,
          hanzi: ch,
          pinyin: isSingle ? w.pinyin : w.pinyin.split(/\s+/)[0] || w.pinyin,
          pinyinPlain: isSingle ? w.pinyinPlain : w.pinyinPlain,
          tone: w.tone,
          meaning: isSingle ? w.meaning : `Có trong từ「${w.hanzi}」(${w.meaning})`,
          hanViet: w.hanViet || 'HSK 3.0',
          group: 15 + w.hsk, // 16=HSK1 extra, 17=HSK2 extra, 18=HSK3 extra
          hsk: w.hsk,
          topic: 'verbs',
          strokes: 0,
          words: [{ zh: w.hanzi, py: w.pinyin, vi: w.meaning }],
          example: w.example || { zh: w.hanzi, py: w.pinyin, vi: w.meaning },
        });
      }
    }
  }
  return Array.from(map.values());
})();

/** Freehand Calligraphy Ink Brush Canvas */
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
        const mx = (prev.x + curr.x) / 2;
        const my = (prev.y + curr.y) / 2;
        ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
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
    const scaleX = e.currentTarget.width / rect.width;
    const scaleY = e.currentTarget.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPos(e);
    const stroke = { color: inkColor, width: brushSize, points: [pt] };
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

  const handleUndo = () => {
    strokesRef.current.pop();
    redraw();
    setVersion((v) => v + 1);
  };

  const handleClear = () => {
    strokesRef.current = [];
    redraw();
    setVersion((v) => v + 1);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-[290px] h-[290px] sm:w-[320px] sm:h-[320px] rounded-2xl overflow-hidden mizige-grid border border-[#E7DDD0] shadow-sm select-none touch-none">
        {showWatermark && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center font-hanzi text-[220px] sm:text-[245px] text-[#1C1917]/[0.11] leading-none">
            {char}
          </div>
        )}
        <canvas
          ref={canvasRef}
          width={320}
          height={320}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
          className="relative z-10 w-full h-full cursor-crosshair"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-[#E7DDD0]">
          {[
            ['#1C1917', 'Mực đen'],
            ['#C83E2B', 'Chu sa'],
            ['#1F6F5B', 'Ngọc bích'],
          ].map(([hex, label]) => (
            <button
              key={hex}
              type="button"
              onClick={() => setInkColor(hex)}
              title={label}
              className={`w-5 h-5 rounded-full transition cursor-pointer ${
                inkColor === hex ? 'ring-2 ring-offset-2 ring-[#C83E2B] scale-110' : 'opacity-70 hover:opacity-100'
              }`}
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>

        <div className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-[#E7DDD0] text-xs font-semibold text-[#57534E]">
          <span>Cỡ bút</span>
          <input
            type="range"
            min={6}
            max={20}
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
            className="w-16 accent-[#C83E2B]"
          />
        </div>

        <button
          type="button"
          onClick={() => setShowWatermark((v) => !v)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-[#E7DDD0] text-xs font-semibold text-[#1C1917] cursor-pointer"
        >
          {showWatermark ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          Chữ mờ
        </button>

        <button
          type="button"
          onClick={handleUndo}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-[#E7DDD0] text-xs font-semibold text-[#57534E] hover:text-[#1C1917] cursor-pointer"
        >
          <Undo2 className="w-3.5 h-3.5" /> Lùi nét
        </button>

        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#C83E2B]/10 text-[#C83E2B] text-xs font-bold hover:bg-[#C83E2B] hover:text-white transition cursor-pointer"
        >
          <Eraser className="w-3.5 h-3.5" /> Xóa bảng
        </button>
      </div>
    </div>
  );
};

export const WritingView: React.FC<WritingViewProps> = ({
  initialChar = null,
  initialHanzi = null,
  initialGroupId = null,
  progress,
  onWritingComplete,
}) => {
  const [groupFilter, setGroupFilter] = useState<number>(initialGroupId || initialChar?.group || 1);
  const [search, setSearch] = useState('');
  const [padMode, setPadMode] = useState<'quiz' | 'animate' | 'free'>('quiz');
  const [blindMode, setBlindMode] = useState(false);
  const [animSpeed, setAnimSpeed] = useState(1.0);
  const [autoNextAfterMastery, setAutoNextAfterMastery] = useState(true);
  const [quizRepKey, setQuizRepKey] = useState(0);
  const [statusBanner, setStatusBanner] = useState<{ kind: 'rep' | 'mastered' | 'retry'; text: string } | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  const queue = useMemo(() => {
    const q = normalizeText(search);
    if (q) {
      return ALL_WRITABLE_CHARS.filter(
        (v) =>
          v.hanzi.includes(search.trim()) ||
          v.pinyinPlain.includes(q) ||
          normalizeText(v.meaning).includes(q) ||
          normalizeText(v.hanViet).includes(q)
      ).slice(0, 80);
    }
    if (groupFilter === 101) return ALL_WRITABLE_CHARS.filter((v) => v.hsk === 1);
    if (groupFilter === 102) return ALL_WRITABLE_CHARS.filter((v) => v.hsk === 2);
    if (groupFilter === 103) return ALL_WRITABLE_CHARS.filter((v) => v.hsk === 3);
    return VOCAB_DATA.filter((v) => v.group === groupFilter);
  }, [groupFilter, search]);

  const [selectedId, setSelectedId] = useState<number>(initialChar?.id || VOCAB_DATA[0].id);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (initialHanzi) {
      const found = ALL_WRITABLE_CHARS.find((v) => v.hanzi === initialHanzi);
      if (found) {
        if (found.group <= 15) setGroupFilter(found.group);
        else setGroupFilter(100 + found.hsk);
        setSelectedId(found.id);
        setSearch('');
        setStatusBanner(null);
        setQuizRepKey((k) => k + 1);
      }
    }
  }, [initialHanzi]);

  useEffect(() => {
    if (initialChar) {
      setGroupFilter(initialChar.group);
      setSelectedId(initialChar.id);
      setSearch('');
      setStatusBanner(null);
      setQuizRepKey((k) => k + 1);
    }
  }, [initialChar]);

  useEffect(() => {
    if (initialGroupId) {
      setGroupFilter(initialGroupId);
      setSearch('');
      const first = VOCAB_DATA.find((v) => v.group === initialGroupId);
      if (first) setSelectedId(first.id);
      setStatusBanner(null);
      setQuizRepKey((k) => k + 1);
    }
  }, [initialGroupId]);

  const current: VocabChar = useMemo(() => {
    return queue.find((v) => v.id === selectedId) || ALL_WRITABLE_CHARS.find((v) => v.id === selectedId) || queue[0] || VOCAB_DATA[0];
  }, [queue, selectedId]);

  const currentIdx = queue.findIndex((v) => v.id === current.id);
  const toneMeta = TONE_META[current.tone];
  const vp = progress.vocab[current.id];
  const currentReps = vp?.writtenCount ?? 0;
  const isCurrentMastered = currentReps >= WRITING_MASTERY_TARGET;

  // On rep 3 (index 2 of 3), automatically challenge with hidden outline unless user toggles it back
  const effectiveBlind = blindMode || currentReps === WRITING_MASTERY_TARGET - 1;

  // Group mastery stats — ONLY characters reaching WRITING_MASTERY_TARGET count toward group completion %
  const groupMasteredCount = queue.filter((c) => (progress.vocab[c.id]?.writtenCount ?? 0) >= WRITING_MASTERY_TARGET).length;
  const groupInProgressCount = queue.filter((c) => {
    const wc = progress.vocab[c.id]?.writtenCount ?? 0;
    return wc > 0 && wc < WRITING_MASTERY_TARGET;
  }).length;
  const groupCompletionPct = queue.length > 0 ? Math.round((groupMasteredCount / queue.length) * 100) : 0;

  const goRelative = (delta: number) => {
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    if (!queue.length) return;
    const next = (currentIdx + delta + queue.length) % queue.length;
    setSelectedId(queue[next].id);
    setStatusBanner(null);
    setQuizRepKey((k) => k + 1);
  };

  const handleQuizDone = ({ totalMistakes }: { totalMistakes: number }) => {
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    onWritingComplete(current.id, totalMistakes);
    speakChinese(current.hanzi, 0.85);

    if (totalMistakes > 3) {
      playSfx('wrong', progress.soundEnabled);
      setStatusBanner({
        kind: 'retry',
        text: `Còn ${totalMistakes} lỗi nét — hệ thống đang làm mới bảng để bạn luyện lại chữ "${current.hanzi}" chuẩn hơn nhé!`,
      });
      resetTimerRef.current = window.setTimeout(() => {
        setQuizRepKey((k) => k + 1);
      }, 1300);
      return;
    }

    const nextReps = currentReps + 1;
    if (nextReps < WRITING_MASTERY_TARGET) {
      playSfx('correct', progress.soundEnabled);
      const remaining = WRITING_MASTERY_TARGET - nextReps;
      setStatusBanner({
        kind: 'rep',
        text:
          nextReps === WRITING_MASTERY_TARGET - 1
            ? `Rất tốt (${nextReps}/${WRITING_MASTERY_TARGET})! Chuẩn bị lần cuối KHÔNG NÉT MỜ để thành thạo chữ "${current.hanzi}"!`
            : `Đã vẽ xong lần ${nextReps}/${WRITING_MASTERY_TARGET}! Luyện thêm ${remaining} lần nữa để thành thạo chữ "${current.hanzi}".`,
      });
      // Automatically reset canvas so learner practices repeatedly until mastery!
      resetTimerRef.current = window.setTimeout(() => {
        setQuizRepKey((k) => k + 1);
      }, 1150);
    } else {
      playSfx('complete', progress.soundEnabled);
      setStatusBanner({
        kind: 'mastered',
        text:
          currentReps < WRITING_MASTERY_TARGET
            ? `Chúc mừng! Bạn đã THÀNH THẠO chữ "${current.hanzi}" (${WRITING_MASTERY_TARGET}/${WRITING_MASTERY_TARGET}) và cộng điểm % hoàn thành nhóm (+25 XP)!`
            : `Xuất sắc! Bạn đã ôn viết thành thạo chữ "${current.hanzi}" (tổng ${nextReps} lần).`,
      });
      if (autoNextAfterMastery && currentReps < WRITING_MASTERY_TARGET) {
        resetTimerRef.current = window.setTimeout(() => {
          goRelative(1);
        }, 1600);
      }
    }
  };

  return (
    <div className="space-y-5 pb-8">
      {/* Header & Mode Switcher */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-[#1C1917] flex items-center gap-2">
            <PenTool className="w-5 h-5 text-[#C83E2B]" />
            Luyện viết Hán tự chuẩn nét — Lặp lại đến thành thạo
          </h1>
          <p className="text-xs text-[#78716C] mt-0.5">
            Viết chuẩn mỗi chữ <strong>{WRITING_MASTERY_TARGET} lần</strong> (lần 1–2 tô theo nét mờ, lần 3 viết trí nhớ) để đạt <strong>Thành thạo</strong> và tính vào % hoàn thành nhóm.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-[#F3EDE3]">
          <button
            type="button"
            onClick={() => setPadMode('quiz')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              padMode === 'quiz' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" /> Luyện viết 3 vòng
          </button>
          <button
            type="button"
            onClick={() => setPadMode('animate')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              padMode === 'animate' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
            }`}
          >
            <Play className="w-3.5 h-3.5" /> Xem mẫu nét
          </button>
          <button
            type="button"
            onClick={() => setPadMode('free')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              padMode === 'free' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
            }`}
          >
            <Brush className="w-3.5 h-3.5" /> Bút lông tự do
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[295px_1fr] gap-5 items-start">
        {/* Left Queue Selector */}
        <aside className="bg-white rounded-3xl border border-[#EDE5D8] p-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#A8A29E] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm nhanh chữ cần viết..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs focus:outline-none focus:border-[#C83E2B]"
            />
          </div>

          {!search && (
            <select
              value={groupFilter}
              onChange={(e) => {
                const g = Number(e.target.value);
                setGroupFilter(g);
                const list =
                  g === 101
                    ? ALL_WRITABLE_CHARS.filter((v) => v.hsk === 1)
                    : g === 102
                      ? ALL_WRITABLE_CHARS.filter((v) => v.hsk === 2)
                      : g === 103
                        ? ALL_WRITABLE_CHARS.filter((v) => v.hsk === 3)
                        : VOCAB_DATA.filter((v) => v.group === g);
                if (list[0]) setSelectedId(list[0].id);
                setStatusBanner(null);
                setQuizRepKey((k) => k + 1);
              }}
              className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-bold text-[#1C1917] cursor-pointer"
            >
              <optgroup label="Toàn bộ Hán tự HSK 3.0 (~1.000 chữ)">
                <option value={101}>Tất cả Hán tự HSK 1 (3.0)</option>
                <option value={102}>Tất cả Hán tự HSK 2 (3.0)</option>
                <option value={103}>Tất cả Hán tự HSK 3 (3.0)</option>
              </optgroup>
              <optgroup label="15 Nhóm ảnh gốc (525 chữ)">
                {GROUPS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.title}
                  </option>
                ))}
              </optgroup>
            </select>
          )}

          {/* Group Mastery Progress Bar — ONLY mastered chars increment % */}
          <div className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#1C1917]">Hoàn thành nhóm</span>
              <span className="font-extrabold text-[#1F6F5B]">{groupCompletionPct}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#E7DDD0] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1F6F5B] transition-all duration-500"
                style={{ width: `${groupCompletionPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#78716C]">
              <span>
                Thành thạo: <strong className="text-[#1F6F5B]">{groupMasteredCount}/{queue.length}</strong>
              </span>
              {groupInProgressCount > 0 && (
                <span className="text-amber-700 font-semibold">Đang tập: {groupInProgressCount}</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-5 gap-1.5 max-h-[320px] lg:max-h-[420px] overflow-y-auto pr-0.5">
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
                    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
                    setSelectedId(item.id);
                    setStatusBanner(null);
                    setQuizRepKey((k) => k + 1);
                  }}
                  className={`relative aspect-square rounded-xl font-hanzi text-2xl flex items-center justify-center border transition cursor-pointer ${
                    active
                      ? 'bg-[#C83E2B] text-white border-[#C83E2B] shadow-sm scale-105 z-10'
                      : mastered
                        ? 'bg-[#1F6F5B]/12 text-[#1F6F5B] border-[#1F6F5B]/35 hover:border-[#1F6F5B]'
                        : practicing
                          ? 'bg-amber-50 text-amber-900 border-amber-300 hover:border-amber-500'
                          : 'bg-[#FAF7F2] text-[#1C1917] border-[#EDE5D8] hover:border-[#C83E2B]/40'
                  }`}
                  title={`${item.hanzi} (${item.pinyin}) — ${
                    mastered ? 'Đã thành thạo' : practicing ? `Đang luyện ${wc}/${WRITING_MASTERY_TARGET}` : 'Chưa luyện'
                  }`}
                >
                  {item.hanzi}
                  {!active && mastered && (
                    <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-[#1F6F5B]" />
                  )}
                  {!active && practicing && (
                    <span className="absolute bottom-0.5 right-0.5 text-[8px] font-sans font-extrabold leading-none text-amber-700 bg-amber-100 px-1 rounded">
                      {wc}/{WRITING_MASTERY_TARGET}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Writing Stage */}
        <section className="bg-white rounded-3xl border border-[#EDE5D8] p-5 sm:p-7 shadow-2xs space-y-5">
          {/* Character Info Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F3EDE3]">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] flex items-center justify-center font-hanzi text-4xl text-[#1C1917]">
                {current.hanzi}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-2xl font-extrabold ${
                      progress.showToneColors ? toneMeta.textClass : 'text-[#1C1917]'
                    }`}
                  >
                    {current.pinyin}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-[#C83E2B]/10 text-[#C83E2B] text-xs font-bold uppercase">
                    {current.hanViet}
                  </span>
                  {current.strokes > 0 && (
                    <span className="text-xs text-[#78716C] font-medium">{current.strokes} nét</span>
                  )}
                </div>
                <div className="text-sm font-bold text-[#1C1917] mt-0.5">{current.meaning}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => speakChinese(current.hanzi, 0.85)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#E7DDD0] text-xs font-bold text-[#1C1917] cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#C83E2B]" /> Phát âm
              </button>
              <button
                type="button"
                onClick={() => goRelative(-1)}
                className="p-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#E7DDD0] text-[#1C1917] cursor-pointer"
                title="Chữ trước"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goRelative(1)}
                className="p-2 rounded-xl bg-[#1C1917] hover:bg-[#332E2A] text-white cursor-pointer"
                title="Chữ tiếp theo"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 3-Step Mastery Progress Strip for Current Character */}
          {padMode === 'quiz' && (
            <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {isCurrentMastered ? (
                  <Award className="w-5 h-5 text-[#1F6F5B] shrink-0" />
                ) : (
                  <RotateCw className="w-5 h-5 text-[#C83E2B] shrink-0" />
                )}
                <div>
                  <div className="text-xs font-extrabold text-[#1C1917]">
                    {isCurrentMastered
                      ? `Đã THÀNH THẠO chữ "${current.hanzi}" (đã luyện ${currentReps} lần)`
                      : `Tiến độ thành thạo chữ "${current.hanzi}": ${Math.min(currentReps, WRITING_MASTERY_TARGET)} / ${WRITING_MASTERY_TARGET} lần`}
                  </div>
                  <div className="text-[11px] text-[#78716C]">
                    {isCurrentMastered
                      ? 'Chữ này đã được tính vào % hoàn thành nhóm. Bạn có thể ôn lại hoặc chuyển sang chữ tiếp theo!'
                      : currentReps === WRITING_MASTERY_TARGET - 1
                        ? 'Vòng 3/3 (Thử thách trí nhớ): Tự viết không cần nét mờ để hoàn thành!'
                        : `Vòng ${currentReps + 1}/${WRITING_MASTERY_TARGET}: Viết chuẩn theo nét mẫu (tối đa 3 lỗi).`}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: WRITING_MASTERY_TARGET }).map((_, i) => {
                  const done = currentReps > i;
                  const isCurrentStep = currentReps === i;
                  return (
                    <span
                      key={i}
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-extrabold border transition ${
                        done
                          ? 'bg-[#1F6F5B] text-white border-[#1F6F5B]'
                          : isCurrentStep
                            ? 'bg-[#C83E2B]/12 text-[#C83E2B] border-[#C83E2B]/40'
                            : 'bg-white text-[#A8A29E] border-[#E7DDD0]'
                      }`}
                    >
                      {done ? `✓ Lần ${i + 1}` : i === WRITING_MASTERY_TARGET - 1 ? `Lần ${i + 1} (Trí nhớ)` : `Lần ${i + 1}`}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Feedback Banner */}
          {statusBanner && (
            <div
              className={`p-3 rounded-2xl border text-xs sm:text-sm font-bold flex items-center justify-between gap-3 animate-pop ${
                statusBanner.kind === 'mastered'
                  ? 'bg-[#1F6F5B]/12 border-[#1F6F5B]/35 text-[#1F6F5B]'
                  : statusBanner.kind === 'retry'
                    ? 'bg-red-50 border-red-200 text-red-800'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0" /> {statusBanner.text}
              </span>
              {statusBanner.kind === 'mastered' && (
                <button
                  type="button"
                  onClick={() => goRelative(1)}
                  className="px-3 py-1 rounded-xl bg-[#1F6F5B] text-white text-xs font-bold cursor-pointer shrink-0"
                >
                  Chữ tiếp theo →
                </button>
              )}
            </div>
          )}

          {/* Writing Canvas Stage */}
          <div className="grid grid-cols-1 xl:grid-cols-[340px_1fr] gap-6 items-start">
            <div className="flex flex-col items-center">
              {padMode === 'quiz' && (
                <HanziStrokeBox
                  key={`quiz-${current.id}-${quizRepKey}-${effectiveBlind}`}
                  char={current.hanzi}
                  size={300}
                  mode="quiz"
                  showOutline={!effectiveBlind}
                  onStrokeCorrect={() => playSfx('click', progress.soundEnabled)}
                  onStrokeMistake={() => playSfx('wrong', progress.soundEnabled)}
                  onQuizComplete={handleQuizDone}
                />
              )}

              {padMode === 'animate' && (
                <div className="flex flex-col items-center gap-3">
                  <HanziStrokeBox
                    key={`anim-${current.id}-${animSpeed}`}
                    char={current.hanzi}
                    size={300}
                    mode="view"
                    speed={animSpeed}
                    autoPlay
                  />
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-[#78716C] font-semibold">Tốc độ:</span>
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

            {/* Right helper panel */}
            <div className="space-y-4">
              {padMode === 'quiz' && (
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-2.5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                    Tùy chọn luyện viết
                  </div>
                  <label className="flex items-center justify-between text-xs font-semibold text-[#44403C] cursor-pointer">
                    <span>Luôn ẩn chữ mẫu (Chế độ trí nhớ ngay từ lần 1)</span>
                    <input
                      type="checkbox"
                      checked={blindMode}
                      onChange={(e) => setBlindMode(e.target.checked)}
                      className="w-4 h-4 accent-[#C83E2B]"
                    />
                  </label>
                  <label className="flex items-center justify-between text-xs font-semibold text-[#44403C] cursor-pointer">
                    <span>Tự sang chữ tiếp theo sau khi đạt 3/3 Thành thạo</span>
                    <input
                      type="checkbox"
                      checked={autoNextAfterMastery}
                      onChange={(e) => setAutoNextAfterMastery(e.target.checked)}
                      className="w-4 h-4 accent-[#1F6F5B]"
                    />
                  </label>
                  <p className="text-[11px] text-[#78716C] pt-1 border-t border-[#EDE5D8]">
                    Mỗi chữ cần hoàn thành <strong>3 lần vẽ chuẩn</strong> liên tiếp (vòng 3 tự chuyển sang viết trí nhớ) để ghi nhớ cơ tay bền vững trước khi cộng vào % hoàn thành nhóm.
                  </p>
                </div>
              )}

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8]">
                <StrokeStepsStrip char={current.hanzi} />
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#78716C]">
                    Ghi nhớ qua ngữ cảnh
                  </span>
                  {isCurrentMastered && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1F6F5B]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Đã thành thạo ({currentReps} lần)
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {current.words.map((w, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => speakChinese(w.zh, 0.85)}
                      className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E7DDD0] hover:border-[#C83E2B]/40 text-xs cursor-pointer"
                    >
                      <strong className="font-hanzi text-base text-[#1C1917] mr-1">{w.zh}</strong>
                      <span className="text-[#C83E2B] font-semibold mr-1">{w.py}</span>
                      <span className="text-[#78716C]">({w.vi})</span>
                    </button>
                  ))}
                </div>
                <div
                  onClick={() => speakChinese(current.example.zh, 0.82)}
                  className="pt-2 border-t border-[#EDE5D8] cursor-pointer group"
                >
                  <div className="font-serif-cn text-sm font-bold text-[#1C1917] group-hover:text-[#C83E2B] transition">
                    {current.example.zh}
                  </div>
                  <div className="text-xs text-[#78716C]">
                    {current.example.py} — {current.example.vi}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
