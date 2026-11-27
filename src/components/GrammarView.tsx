import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Volume2,
  Lightbulb,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Eye,
  EyeOff,
  Award,
  Search,
  ListChecks,
} from 'lucide-react';
import { GRAMMAR_DATA, GrammarPoint, GrammarExercise } from '../data/grammar';
import { EXTRA_GRAMMAR_DATA } from '../data/grammarExtra';
import { OFFICIAL_GRAMMAR_SYLLABUS } from '../data/grammarSyllabus';
import { VOCAB_DATA, VocabChar } from '../data/vocab';
import { speakChinese, playSfx } from '../utils/audio';
import { normalizeText } from '../utils/tones';

export const ALL_GRAMMAR_LESSONS: GrammarPoint[] = [...GRAMMAR_DATA, ...EXTRA_GRAMMAR_DATA].sort(
  (a, b) => a.level - b.level || a.order - b.order
);

interface GrammarViewProps {
  completedIds: string[];
  soundEnabled: boolean;
  onCompleteGrammar: (id: string) => void;
  onInspectChar: (item: VocabChar) => void;
}

const ExerciseCard: React.FC<{
  ex: GrammarExercise;
  index: number;
  soundEnabled: boolean;
  onSolved: () => void;
}> = ({ ex, index, soundEnabled, onSolved }) => {
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [ordered, setOrdered] = useState<number[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const handleSelectFill = (opt: string) => {
    if (status === 'correct') return;
    setSelectedOpt(opt);
    if (opt === ex.answer) {
      setStatus('correct');
      playSfx('correct', soundEnabled);
      onSolved();
    } else {
      setStatus('wrong');
      playSfx('wrong', soundEnabled);
    }
  };

  const handleToggleToken = (idx: number) => {
    if (status === 'correct') return;
    setStatus('idle');
    playSfx('click', soundEnabled);
    setOrdered((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  const handleCheckOrder = () => {
    if (!ex.tokens) return;
    const built = ordered.map((i) => ex.tokens![i]).join('');
    if (built === ex.answer) {
      setStatus('correct');
      playSfx('correct', soundEnabled);
      speakChinese(ex.answer, 0.85);
      onSolved();
    } else {
      setStatus('wrong');
      playSfx('wrong', soundEnabled);
    }
  };

  return (
    <div
      className={`rounded-2xl p-4 border transition ${
        status === 'correct'
          ? 'bg-emerald-50/70 border-emerald-300'
          : status === 'wrong'
            ? 'bg-red-50/50 border-red-200 animate-shake'
            : 'bg-[#FAF7F2] border-[#E7DDD0]'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#C83E2B]">
          Thực hành {index + 1} • {ex.type === 'fill' ? 'Điền từ đúng' : 'Ghép câu hoàn chỉnh'}
        </span>
        {status === 'correct' && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F6F5B]">
            <CheckCircle2 className="w-4 h-4" /> Chính xác!
          </span>
        )}
      </div>

      <p className="text-sm font-bold text-[#1C1917] mb-3">{ex.promptVi}</p>

      {ex.type === 'fill' && ex.options && (
        <div className="space-y-3">
          <div className="p-3 rounded-xl bg-white border border-[#EDE5D8]">
            <div className="font-serif-cn text-lg font-bold text-[#1C1917]">{ex.sentence}</div>
            {ex.pinyinHint && <div className="text-xs text-[#78716C] mt-0.5">{ex.pinyinHint}</div>}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {ex.options.map((opt) => {
              const isSelected = selectedOpt === opt;
              const isRight = status === 'correct' && opt === ex.answer;
              const isWrongChoice = status === 'wrong' && isSelected;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelectFill(opt)}
                  className={`py-2.5 px-3 rounded-xl font-serif-cn text-base font-bold border transition cursor-pointer ${
                    isRight
                      ? 'bg-[#1F6F5B] text-white border-[#1F6F5B]'
                      : isWrongChoice
                        ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                        : 'bg-white hover:bg-[#F3EDE3] text-[#1C1917] border-[#E2D8C8]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {ex.type === 'order' && ex.tokens && (
        <div className="space-y-3">
          <div className="min-h-[52px] p-2.5 rounded-xl bg-white border-2 border-dashed border-[#D6CEC2] flex flex-wrap items-center gap-1.5">
            {ordered.length === 0 ? (
              <span className="text-xs text-[#A8A29E] px-1">
                Bấm vào các mảnh từ bên dưới theo đúng thứ tự...
              </span>
            ) : (
              ordered.map((tokIdx) => (
                <button
                  key={tokIdx}
                  type="button"
                  onClick={() => handleToggleToken(tokIdx)}
                  className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-serif-cn text-base font-semibold hover:bg-[#C83E2B] transition cursor-pointer"
                >
                  {ex.tokens![tokIdx]}
                </button>
              ))
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {ex.tokens.map((tok, i) => {
              const used = ordered.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  disabled={used}
                  onClick={() => handleToggleToken(i)}
                  className={`px-3.5 py-2 rounded-xl font-serif-cn text-base font-bold border transition cursor-pointer ${
                    used
                      ? 'bg-[#EDE5D8]/50 text-[#A8A29E] border-transparent cursor-not-allowed'
                      : 'bg-white hover:bg-[#F3EDE3] text-[#1C1917] border-[#D6CEC2] shadow-2xs'
                  }`}
                >
                  {tok}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={ordered.length !== ex.tokens.length || status === 'correct'}
              onClick={handleCheckOrder}
              className="px-4 py-2 rounded-xl bg-[#C83E2B] disabled:opacity-40 text-white text-xs font-bold hover:bg-[#B23422] transition cursor-pointer"
            >
              Kiểm tra câu
            </button>
            {ordered.length > 0 && status !== 'correct' && (
              <button
                type="button"
                onClick={() => {
                  setOrdered([]);
                  setStatus('idle');
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-[#E2D8C8] text-xs font-semibold text-[#57534E] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Xếp lại
              </button>
            )}
          </div>
        </div>
      )}

      {status !== 'idle' && (
        <div
          className={`mt-3 text-xs p-2.5 rounded-xl leading-relaxed ${
            status === 'correct' ? 'bg-emerald-100/80 text-emerald-900' : 'bg-red-100/80 text-red-900'
          }`}
        >
          <strong>{status === 'correct' ? 'Giải thích: ' : 'Chưa đúng rồi! Thử lại nhé: '}</strong>
          {status === 'correct' ? ex.explanation : 'Hãy xem lại công thức ở trên và chú ý trật tự câu.'}
        </div>
      )}
    </div>
  );
};

export const GrammarView: React.FC<GrammarViewProps> = ({
  completedIds,
  soundEnabled,
  onCompleteGrammar,
  onInspectChar,
}) => {
  const [viewMode, setViewMode] = useState<'lessons' | 'syllabus'>('lessons');
  const [levelFilter, setLevelFilter] = useState<0 | 1 | 2 | 3>(0);
  const [activeId, setActiveId] = useState<string>(ALL_GRAMMAR_LESSONS[0].id);
  const [showPinyin, setShowPinyin] = useState(true);
  const [solvedMap, setSolvedMap] = useState<Record<string, Set<number>>>({});

  // Official 211 Syllabus filters
  const [sylSearch, setSylSearch] = useState('');
  const [sylGroup, setSylGroup] = useState<string>('all');

  const visibleLessons = useMemo(
    () => (levelFilter === 0 ? ALL_GRAMMAR_LESSONS : ALL_GRAMMAR_LESSONS.filter((g) => g.level === levelFilter)),
    [levelFilter]
  );

  const activeLesson: GrammarPoint =
    visibleLessons.find((g) => g.id === activeId) || visibleLessons[0] || ALL_GRAMMAR_LESSONS[0];

  const activeIdx = visibleLessons.findIndex((g) => g.id === activeLesson.id);
  const isCompleted = completedIds.includes(activeLesson.id);

  const relatedVocab = useMemo(() => {
    const found: VocabChar[] = [];
    for (const ch of activeLesson.relatedChars) {
      const match = VOCAB_DATA.find((v) => v.hanzi === ch);
      if (match) found.push(match);
    }
    return found;
  }, [activeLesson]);

  const syllabusGroups = useMemo(
    () => Array.from(new Set(OFFICIAL_GRAMMAR_SYLLABUS.map((s) => s.group))),
    []
  );

  const filteredSyllabus = useMemo(() => {
    const q = normalizeText(sylSearch);
    return OFFICIAL_GRAMMAR_SYLLABUS.filter((item) => {
      if (levelFilter !== 0 && item.level !== levelFilter) return false;
      if (sylGroup !== 'all' && item.group !== sylGroup) return false;
      if (q) {
        const hit =
          item.content.includes(sylSearch.trim()) ||
          item.titleZh.includes(sylSearch.trim()) ||
          normalizeText(item.titleVi).includes(q) ||
          normalizeText(item.category).includes(q) ||
          normalizeText(item.group).includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [levelFilter, sylGroup, sylSearch]);

  const handleExerciseSolved = (lessonId: string, exIdx: number, totalEx: number) => {
    const existing = solvedMap[lessonId] || new Set<number>();
    const nextSet = new Set(existing);
    nextSet.add(exIdx);
    setSolvedMap((prev) => ({ ...prev, [lessonId]: nextSet }));

    if (nextSet.size >= totalEx && !completedIds.includes(lessonId)) {
      onCompleteGrammar(lessonId);
      playSfx('complete', soundEnabled);
    }
  };

  return (
    <div className="space-y-5 pb-8">
      {/* Header & Mode / Level Switcher */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-[#1C1917] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#1F6F5B]" />
              Ngữ pháp chuẩn HSK 3.0 (45 bài thực hành + 211 điểm Đại cương)
            </h1>
            <p className="text-xs text-[#78716C] mt-0.5">
              Đủ 100% khung ngữ pháp HSK 1–3 (3.0): 48 điểm HSK 1, 82 điểm HSK 2, 81 điểm HSK 3 kèm bài tập ghép câu tương tác.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-2xl bg-[#F3EDE3]">
            <button
              type="button"
              onClick={() => setViewMode('lessons')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                viewMode === 'lessons' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> 45 Bài tương tác ({completedIds.length}/{ALL_GRAMMAR_LESSONS.length})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('syllabus')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                viewMode === 'syllabus' ? 'bg-white text-[#1F6F5B] shadow-xs' : 'text-[#57534E]'
              }`}
            >
              <ListChecks className="w-3.5 h-3.5" /> Đại cương HSK 3.0 ({OFFICIAL_GRAMMAR_SYLLABUS.length} điểm)
            </button>
          </div>
        </div>

        {/* Shared HSK Level filter */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F3EDE3]">
          <div className="inline-flex p-1 rounded-2xl bg-[#FAF7F2] border border-[#E7DDD0]">
            {([0, 1, 2, 3] as const).map((lvl) => {
              const cnt =
                viewMode === 'lessons'
                  ? lvl === 0
                    ? ALL_GRAMMAR_LESSONS.length
                    : ALL_GRAMMAR_LESSONS.filter((g) => g.level === lvl).length
                  : lvl === 0
                    ? OFFICIAL_GRAMMAR_SYLLABUS.length
                    : OFFICIAL_GRAMMAR_SYLLABUS.filter((g) => g.level === lvl).length;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setLevelFilter(lvl);
                    if (viewMode === 'lessons') {
                      const nextList = lvl === 0 ? ALL_GRAMMAR_LESSONS : ALL_GRAMMAR_LESSONS.filter((g) => g.level === lvl);
                      if (nextList.length && !nextList.some((x) => x.id === activeId)) {
                        setActiveId(nextList[0].id);
                      }
                    }
                  }}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer ${
                    levelFilter === lvl ? 'bg-[#1C1917] text-white' : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {lvl === 0 ? `Tất cả (${cnt})` : `HSK ${lvl} (${cnt})`}
                </button>
              );
            })}
          </div>

          {viewMode === 'syllabus' && (
            <div className="flex flex-wrap items-center gap-2 flex-1 justify-end">
              <select
                value={sylGroup}
                onChange={(e) => setSylGroup(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-bold text-[#1C1917] cursor-pointer"
              >
                <option value="all">Tất cả nhóm ngữ pháp</option>
                {syllabusGroups.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <div className="relative min-w-[200px]">
                <Search className="w-3.5 h-3.5 text-[#A8A29E] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={sylSearch}
                  onChange={(e) => setSylSearch(e.target.value)}
                  placeholder="Tìm điểm ngữ pháp (vd: 把, 了, 补语)..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs focus:outline-none focus:border-[#1F6F5B]"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ==================== MODE 1: 45 INTERACTIVE LESSONS ==================== */}
      {viewMode === 'lessons' && (
        <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-5 items-start">
          <aside className="bg-white rounded-3xl border border-[#EDE5D8] p-3 lg:max-h-[78vh] lg:overflow-y-auto space-y-1.5">
            {visibleLessons.map((lesson, idx) => {
              const done = completedIds.includes(lesson.id);
              const active = lesson.id === activeLesson.id;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setActiveId(lesson.id)}
                  className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer flex items-start gap-2.5 ${
                    active
                      ? 'bg-[#C83E2B]/8 border-[#C83E2B]/40 shadow-2xs'
                      : 'bg-transparent border-transparent hover:bg-[#FAF7F2]'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                      done
                        ? 'bg-[#1F6F5B] text-white'
                        : active
                          ? 'bg-[#C83E2B] text-white'
                          : 'bg-[#F3EDE3] text-[#57534E]'
                    }`}
                  >
                    {done ? '✓' : idx + 1}
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase text-[#C83E2B]">HSK {lesson.level}</span>
                    <div className={`text-xs font-bold leading-snug ${active ? 'text-[#C83E2B]' : 'text-[#1C1917]'}`}>
                      {lesson.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </aside>

          <article
            key={activeLesson.id}
            className="bg-white rounded-3xl border border-[#EDE5D8] p-5 sm:p-7 shadow-2xs space-y-6 animate-pop"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F3EDE3] pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#C83E2B] text-white">
                    HSK {activeLesson.level} • Bài {activeIdx + 1}
                  </span>
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#1F6F5B]/15 text-[#1F6F5B]">
                      <Award className="w-3.5 h-3.5" /> Đã hoàn thành
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#1C1917]">{activeLesson.title}</h2>
                <p className="text-sm text-[#57534E]">{activeLesson.summary}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-[#231F1D] to-[#3B2621] text-[#FAF7F2] p-4 sm:p-5">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#F6D6A8] mb-1">
                Công thức cấu trúc
              </div>
              <div className="font-serif-cn text-lg sm:text-xl font-bold tracking-wide leading-relaxed">
                {activeLesson.pattern}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-1.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#1F6F5B] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Cách dùng chi tiết
                </div>
                <p className="text-sm text-[#292524] leading-relaxed whitespace-pre-line">{activeLesson.explanation}</p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/75 border border-amber-200/80 space-y-1.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4" /> Lưu ý riêng cho người Việt
                </div>
                <p className="text-sm text-amber-950 leading-relaxed">{activeLesson.vnTip}</p>
              </div>
            </div>

            {relatedVocab.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                  Chữ Hán liên quan (bấm để nghe phát âm & xem nét viết)
                </div>
                <div className="flex flex-wrap gap-2">
                  {relatedVocab.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => onInspectChar(v)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#E7DDD0] transition cursor-pointer"
                    >
                      <span className="font-hanzi text-xl font-bold text-[#1C1917]">{v.hanzi}</span>
                      <span className="text-xs font-bold text-[#C83E2B]">{v.pinyin}</span>
                      <span className="text-xs text-[#78716C]">({v.meaning.split(',')[0]})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1C1917]">
                  Ví dụ thực tế (Bấm loa nghe giọng Neural Bắc Kinh)
                </h3>
                <button
                  type="button"
                  onClick={() => setShowPinyin((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#57534E] hover:text-[#C83E2B] cursor-pointer"
                >
                  {showPinyin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showPinyin ? 'Ẩn Pinyin' : 'Hiện Pinyin'}
                </button>
              </div>
              <div className="space-y-2.5">
                {activeLesson.examples.map((ex, i) => (
                  <div
                    key={i}
                    onClick={() => speakChinese(ex.zh, 0.85)}
                    className="p-3.5 rounded-2xl bg-[#FAF7F2] hover:bg-[#F4EDE2] border border-[#EDE5D8] flex items-start justify-between gap-3 cursor-pointer transition group"
                  >
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-serif-cn text-lg font-bold text-[#1C1917]">{ex.zh}</span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#C83E2B]/10 text-[#C83E2B]">
                          {ex.highlight}
                        </span>
                      </div>
                      {showPinyin && <div className="text-xs font-medium text-[#C83E2B] mt-0.5">{ex.py}</div>}
                      <div className="text-sm text-[#57534E] mt-1">{ex.vi}</div>
                    </div>
                    <span className="p-2 rounded-xl bg-white border border-[#E7DDD0] text-[#78716C] group-hover:text-[#C83E2B] shrink-0">
                      <Volume2 className="w-4 h-4" />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#F3EDE3]">
              <h3 className="text-base font-extrabold text-[#1C1917]">
                Luyện tập ngay (Hoàn thành để nhận +30 XP)
              </h3>
              <div className="space-y-3">
                {activeLesson.exercises.map((ex, i) => (
                  <ExerciseCard
                    key={`${activeLesson.id}-${i}`}
                    ex={ex}
                    index={i}
                    soundEnabled={soundEnabled}
                    onSolved={() => handleExerciseSolved(activeLesson.id, i, activeLesson.exercises.length)}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#F3EDE3]">
              <button
                type="button"
                disabled={activeIdx <= 0}
                onClick={() => setActiveId(visibleLessons[activeIdx - 1].id)}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] disabled:opacity-35 text-xs font-bold text-[#1C1917] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Bài trước
              </button>

              {!isCompleted && (
                <button
                  type="button"
                  onClick={() => {
                    onCompleteGrammar(activeLesson.id);
                    playSfx('complete', soundEnabled);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1F6F5B] hover:bg-[#175746] text-white text-xs font-bold cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" /> Đánh dấu đã nắm vững
                </button>
              )}

              <button
                type="button"
                disabled={activeIdx >= visibleLessons.length - 1}
                onClick={() => setActiveId(visibleLessons[activeIdx + 1].id)}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#1C1917] hover:bg-[#332E2A] disabled:opacity-35 text-xs font-bold text-white cursor-pointer"
              >
                Bài tiếp theo <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        </div>
      )}

      {/* ==================== MODE 2: COMPLETE 211 OFFICIAL HSK 3.0 GRAMMAR SYLLABUS ==================== */}
      {viewMode === 'syllabus' && (
        <div className="space-y-3">
          <div className="text-xs font-semibold text-[#78716C] px-1">
            Hiển thị <strong className="text-[#1C1917]">{filteredSyllabus.length}</strong> / {OFFICIAL_GRAMMAR_SYLLABUS.length} mục chuẩn Đại cương Ngữ pháp HSK 3.0 (Bấm nút loa ở mỗi thẻ để nghe đọc mẫu)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredSyllabus.map((item) => (
              <div
                key={item.no}
                className="bg-white rounded-2xl p-4 border border-[#EDE5D8] hover:border-[#1F6F5B]/45 transition flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-[#C83E2B]/10 text-[#C83E2B]">
                      HSK {item.level} • #{item.no}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#FAF7F2] text-[#57534E]">
                      {item.group} → {item.category}
                    </span>
                  </div>
                  {item.content && (
                    <button
                      type="button"
                      onClick={() => speakChinese(item.content.replace(/[：；、/（）()—…]/g, '，').slice(0, 80), 0.82)}
                      className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F3EDE3] text-[#78716C] hover:text-[#C83E2B] cursor-pointer shrink-0"
                      title="Nghe đọc các từ/mẫu câu trong mục ngữ pháp này"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div>
                  <div className="text-sm font-extrabold text-[#1C1917]">{item.titleVi}</div>
                  {item.titleZh && item.titleZh !== item.titleVi && (
                    <div className="text-xs font-serif-cn text-[#78716C] mt-0.5">{item.titleZh}</div>
                  )}
                </div>

                {item.content && (
                  <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#EDE5D8] font-serif-cn text-sm font-semibold text-[#292524] leading-relaxed">
                    {item.content}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
