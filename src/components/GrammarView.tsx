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
  Award,
  Search,
  ListChecks,
} from 'lucide-react';
import { GRAMMAR_DATA, GrammarPoint, GrammarExercise } from '../data/grammar';
import { EXTRA_GRAMMAR_DATA } from '../data/grammarExtra';
import { OFFICIAL_GRAMMAR_SYLLABUS } from '../data/grammarSyllabus';
import { HSK30_WORDS, HskWord } from '../data/hskWords';
import { speakChinese, playSfx } from '../utils/audio';
import { normalizeText } from '../utils/tones';
import { hidePromptTranslation, shuffleArray, shuffleTokens, zhToPinyin } from '../utils/exerciseHelpers';
import { ExerciseDisplayToggles } from './ExerciseDisplayToggles';

export const ALL_GRAMMAR_LESSONS: GrammarPoint[] = [...GRAMMAR_DATA, ...EXTRA_GRAMMAR_DATA].sort(
  (a, b) => a.level - b.level || a.order - b.order
);

interface GrammarViewProps {
  completedIds: string[];
  soundEnabled: boolean;
  showPinyin: boolean;
  showVi: boolean;
  onTogglePinyin: () => void;
  onToggleVi: () => void;
  onCompleteGrammar: (id: string) => void;
  onInspectWord: (word: HskWord) => void;
}

const ExerciseCard: React.FC<{
  ex: GrammarExercise;
  index: number;
  soundEnabled: boolean;
  showPinyin: boolean;
  showVi: boolean;
  onSolved: () => void;
}> = ({ ex, index, soundEnabled, showPinyin, showVi, onSolved }) => {
  // Fresh random shuffle every time this exercise card mounts!
  const [shuffledOpts] = useState<string[]>(() => (ex.options ? shuffleArray(ex.options) : []));
  const [shuffledToks] = useState<string[]>(() => (ex.tokens ? shuffleTokens(ex.tokens, ex.answer) : []));

  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [ordered, setOrdered] = useState<number[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const handleSelectFill = (opt: string) => {
    if (status === 'correct') return;
    setSelectedOpt(opt);
    if (opt === ex.answer) {
      setStatus('correct');
      playSfx('correct', soundEnabled);
      if (ex.sentence) speakChinese(ex.sentence.replace(/\s*___\s*/, ex.answer), 0.85);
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
    if (!shuffledToks.length) return;
    const built = ordered.map((i) => shuffledToks[i]).join('');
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

  const displayPrompt = showVi ? ex.promptVi : hidePromptTranslation(ex.promptVi);
  const zhParts = ex.sentence ? ex.sentence.split('___') : [];
  const rawPinyinHint = ex.pinyinHint || (ex.sentence ? zhToPinyin(ex.sentence) : '');
  const pyParts = rawPinyinHint ? rawPinyinHint.split('___') : [];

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
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-[11px] font-extrabold uppercase text-[#C83E2B]">
          Câu {index + 1} · {ex.type === 'fill' ? 'Điền từ' : 'Xếp câu'}
        </span>
        {status === 'correct' && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F6F5B]">
            <CheckCircle2 className="w-3.5 h-3.5" /> Đúng
          </span>
        )}
      </div>

      <p className="text-sm font-bold text-[#1C1917] mb-2.5">{displayPrompt}</p>

      {ex.type === 'fill' && shuffledOpts.length > 0 && (
        <div className="space-y-2.5">
          {ex.sentence && (
            <div className="p-3 rounded-xl bg-white border border-[#EDE5D8]">
              <div className="font-serif-cn text-lg font-bold text-[#1C1917]">
                {zhParts.length === 2 ? (
                  <>
                    {zhParts[0]}
                    <span
                      className={`inline-block mx-1 px-2 py-0.5 rounded-lg border-2 ${
                        status === 'correct'
                          ? 'bg-[#1F6F5B] text-white border-[#1F6F5B]'
                          : 'bg-[#FAF7F2] text-[#C83E2B] border-dashed border-[#C83E2B]'
                      }`}
                    >
                      {status === 'correct' ? ex.answer : '____'}
                    </span>
                    {zhParts[1]}
                  </>
                ) : (
                  ex.sentence
                )}
              </div>
              {showPinyin && rawPinyinHint && (
                <div className="text-xs font-medium text-[#C83E2B] mt-1">
                  {pyParts.length === 2 ? (
                    <>
                      {pyParts[0]}
                      <span
                        className={`inline-block mx-0.5 px-1.5 rounded font-bold ${
                          status === 'correct'
                            ? 'bg-[#1F6F5B]/15 text-[#1F6F5B]'
                            : 'bg-[#FAF7F2] text-[#C83E2B] border border-dashed border-[#C83E2B]/50'
                        }`}
                      >
                        {status === 'correct' ? zhToPinyin(ex.answer) : '___'}
                      </span>
                      {pyParts[1]}
                    </>
                  ) : (
                    rawPinyinHint
                  )}
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            {shuffledOpts.map((opt) => {
              const isSelected = selectedOpt === opt;
              const isRight = status === 'correct' && opt === ex.answer;
              const isWrongChoice = status === 'wrong' && isSelected;
              const optPy = showPinyin ? zhToPinyin(opt) : '';
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelectFill(opt)}
                  className={`py-2 px-3 rounded-xl border transition cursor-pointer flex flex-col items-center leading-tight ${
                    isRight
                      ? 'bg-[#1F6F5B] text-white border-[#1F6F5B]'
                      : isWrongChoice
                        ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                        : 'bg-white hover:bg-[#F3EDE3] text-[#1C1917] border-[#E2D8C8]'
                  }`}
                >
                  <span className="font-serif-cn text-base font-bold">{opt}</span>
                  {optPy && (
                    <span className={`text-[11px] font-semibold ${isRight || isWrongChoice ? 'text-white/85' : 'text-[#C83E2B]'}`}>
                      {optPy}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {ex.type === 'order' && shuffledToks.length > 0 && (
        <div className="space-y-2.5">
          <div className="min-h-[48px] p-2 rounded-xl bg-white border-2 border-dashed border-[#D6CEC2] flex flex-wrap items-center gap-1.5">
            {ordered.length === 0 ? (
              <span className="text-xs text-[#A8A29E] px-1">Chạm các từ bên dưới để xếp câu...</span>
            ) : (
              ordered.map((tokIdx) => (
                <button
                  key={tokIdx}
                  type="button"
                  onClick={() => handleToggleToken(tokIdx)}
                  className="px-3 py-1 rounded-xl bg-[#1C1917] text-white font-serif-cn text-base font-semibold cursor-pointer"
                >
                  {shuffledToks[tokIdx]}
                </button>
              ))
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {shuffledToks.map((tok, i) => {
              const used = ordered.includes(i);
              const tokPy = showPinyin ? zhToPinyin(tok) : '';
              return (
                <button
                  key={i}
                  type="button"
                  disabled={used}
                  onClick={() => handleToggleToken(i)}
                  className={`px-3 py-1.5 rounded-xl border cursor-pointer flex flex-col items-center leading-tight ${
                    used
                      ? 'bg-[#EDE5D8]/50 text-[#A8A29E] border-transparent cursor-not-allowed'
                      : 'bg-white hover:bg-[#F3EDE3] text-[#1C1917] border-[#D6CEC2]'
                  }`}
                >
                  <span className="font-serif-cn text-base font-bold">{tok}</span>
                  {tokPy && <span className="text-[10px] font-semibold text-[#C83E2B]">{tokPy}</span>}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={ordered.length !== shuffledToks.length || status === 'correct'}
              onClick={handleCheckOrder}
              className="px-4 py-1.5 rounded-xl bg-[#C83E2B] disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
            >
              Kiểm tra
            </button>
            {ordered.length > 0 && status !== 'correct' && (
              <button
                type="button"
                onClick={() => {
                  setOrdered([]);
                  setStatus('idle');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-[#E2D8C8] text-xs font-semibold text-[#57534E] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Xếp lại
              </button>
            )}
          </div>
        </div>
      )}

      {status !== 'idle' && (
        <div
          className={`mt-2.5 text-xs p-2.5 rounded-xl leading-relaxed ${
            status === 'correct' ? 'bg-emerald-100/80 text-emerald-900' : 'bg-red-100/80 text-red-900'
          }`}
        >
          {status === 'correct' ? ex.explanation : 'Chưa đúng — xem lại công thức ở trên và thử lại.'}
        </div>
      )}
    </div>
  );
};

export const GrammarView: React.FC<GrammarViewProps> = ({
  completedIds,
  soundEnabled,
  showPinyin,
  showVi,
  onTogglePinyin,
  onToggleVi,
  onCompleteGrammar,
  onInspectWord,
}) => {
  const [viewMode, setViewMode] = useState<'lessons' | 'syllabus'>('lessons');
  const [levelFilter, setLevelFilter] = useState<0 | 1 | 2 | 3>(0);
  const [activeId, setActiveId] = useState<string>(ALL_GRAMMAR_LESSONS[0].id);
  const [solvedMap, setSolvedMap] = useState<Record<string, Set<number>>>({});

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

  const relatedWords = useMemo(() => {
    const found: HskWord[] = [];
    const seen = new Set<number>();
    for (const ch of activeLesson.relatedChars) {
      const match =
        HSK30_WORDS.find((w) => w.hanzi === ch) ||
        HSK30_WORDS.find((w) => w.hanzi.includes(ch));
      if (match && !seen.has(match.id)) {
        seen.add(match.id);
        found.push(match);
      }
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
        return (
          item.content.includes(sylSearch.trim()) ||
          item.titleZh.includes(sylSearch.trim()) ||
          normalizeText(item.titleVi).includes(q) ||
          normalizeText(item.category).includes(q) ||
          normalizeText(item.group).includes(q)
        );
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
    <div className="space-y-4 pb-6">
      {/* Compact Toolbar */}
      <div className="bg-white rounded-3xl p-4 border border-[#EDE5D8] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#1F6F5B]" />
            <h1 className="text-base sm:text-lg font-extrabold text-[#1C1917]">Ngữ pháp HSK 3.0</h1>
          </div>

          <div className="inline-flex p-1 rounded-2xl bg-[#F3EDE3]">
            <button
              type="button"
              onClick={() => setViewMode('lessons')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                viewMode === 'lessons' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Bài học ({completedIds.length}/{ALL_GRAMMAR_LESSONS.length})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('syllabus')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                viewMode === 'syllabus' ? 'bg-white text-[#1F6F5B] shadow-xs' : 'text-[#57534E]'
              }`}
            >
              <ListChecks className="w-3.5 h-3.5" /> Đại cương ({OFFICIAL_GRAMMAR_SYLLABUS.length})
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex p-0.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0]">
            {([0, 1, 2, 3] as const).map((lvl) => (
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
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  levelFilter === lvl ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
                }`}
              >
                {lvl === 0 ? 'HSK 1–3' : `HSK ${lvl}`}
              </button>
            ))}
          </div>

          {viewMode === 'lessons' ? (
            <ExerciseDisplayToggles
              showPinyin={showPinyin}
              showVi={showVi}
              onTogglePinyin={onTogglePinyin}
              onToggleVi={onToggleVi}
            />
          ) : (
            <div className="flex flex-wrap items-center gap-2 flex-1 justify-end">
              <select
                value={sylGroup}
                onChange={(e) => setSylGroup(e.target.value)}
                className="px-2.5 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-bold text-[#1C1917] cursor-pointer"
              >
                <option value="all">Mọi nhóm</option>
                {syllabusGroups.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <div className="relative flex-1 min-w-[180px] max-w-xs">
                <Search className="w-3.5 h-3.5 text-[#A8A29E] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={sylSearch}
                  onChange={(e) => setSylSearch(e.target.value)}
                  placeholder="Tìm ngữ pháp (把, 了...)"
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs focus:outline-none focus:border-[#1F6F5B]"
                />
              </div>
              <span className="text-xs font-bold text-[#78716C]">
                {filteredSyllabus.length}/{OFFICIAL_GRAMMAR_SYLLABUS.length}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ==================== MODE 1: 45 INTERACTIVE LESSONS ==================== */}
      {viewMode === 'lessons' && (
        <div className="grid grid-cols-1 lg:grid-cols-[285px_1fr] gap-4 items-start">
          <aside className="bg-white rounded-3xl border border-[#EDE5D8] p-2.5 lg:max-h-[78vh] lg:overflow-y-auto space-y-1">
            {visibleLessons.map((lesson, idx) => {
              const done = completedIds.includes(lesson.id);
              const active = lesson.id === activeLesson.id;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setActiveId(lesson.id)}
                  className={`w-full text-left p-2.5 rounded-2xl border transition cursor-pointer flex items-start gap-2 ${
                    active ? 'bg-[#C83E2B]/8 border-[#C83E2B]/40' : 'border-transparent hover:bg-[#FAF7F2]'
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
                    {levelFilter === 0 && (
                      <span className="text-[10px] font-bold text-[#C83E2B] mr-1">H{lesson.level}</span>
                    )}
                    <span className={`text-xs font-bold leading-snug ${active ? 'text-[#C83E2B]' : 'text-[#1C1917]'}`}>
                      {lesson.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </aside>

          <article
            key={activeLesson.id}
            className="bg-white rounded-3xl border border-[#EDE5D8] p-5 sm:p-6 space-y-5 animate-pop"
          >
            <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#F3EDE3]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#C83E2B] text-white">
                    HSK {activeLesson.level} · Bài {activeIdx + 1}
                  </span>
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F6F5B]">
                      <Award className="w-3.5 h-3.5" /> Đã xong
                    </span>
                  )}
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#1C1917]">{activeLesson.title}</h2>
                <p className="text-xs sm:text-sm text-[#57534E]">{activeLesson.summary}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#231F1D] text-[#FAF7F2] px-4 py-3.5">
              <div className="font-serif-cn text-base sm:text-lg font-bold tracking-wide leading-relaxed">
                {activeLesson.pattern}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-1">
                <div className="text-xs font-extrabold text-[#1F6F5B] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Cách dùng
                </div>
                <p className="text-xs sm:text-sm text-[#292524] leading-relaxed whitespace-pre-line">
                  {activeLesson.explanation}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50/75 border border-amber-200/80 space-y-1">
                <div className="text-xs font-extrabold text-amber-800 flex items-center gap-1">
                  <Lightbulb className="w-3.5 h-3.5" /> Mẹo nhớ
                </div>
                <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">{activeLesson.vnTip}</p>
              </div>
            </div>

            {relatedWords.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-[#78716C] mr-1">Từ liên quan:</span>
                {relatedWords.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => onInspectWord(w)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#E7DDD0] cursor-pointer"
                  >
                    <span className="font-hanzi text-lg font-bold text-[#1C1917]">{w.hanzi}</span>
                    {showPinyin && <span className="text-xs font-bold text-[#C83E2B]">{w.pinyin}</span>}
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-2">
              <h3 className="text-xs font-extrabold uppercase text-[#78716C]">Ví dụ (Chạm để nghe)</h3>
              <div className="space-y-2">
                {activeLesson.examples.map((ex, i) => (
                  <div
                    key={i}
                    onClick={() => speakChinese(ex.zh, 0.85)}
                    className="p-3 rounded-2xl bg-[#FAF7F2] hover:bg-[#F4EDE2] border border-[#EDE5D8] flex items-start justify-between gap-2 cursor-pointer transition group"
                  >
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-serif-cn text-base sm:text-lg font-bold text-[#1C1917]">{ex.zh}</span>
                        <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#C83E2B]/10 text-[#C83E2B]">
                          {ex.highlight}
                        </span>
                      </div>
                      {showPinyin && <div className="text-xs font-medium text-[#C83E2B] mt-0.5">{ex.py}</div>}
                      {showVi && <div className="text-xs sm:text-sm text-[#57534E] mt-0.5">{ex.vi}</div>}
                    </div>
                    <Volume2 className="w-4 h-4 text-[#A8A29E] group-hover:text-[#C83E2B] shrink-0 mt-1" />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#F3EDE3]">
              <h3 className="text-sm font-extrabold text-[#1C1917]">Bài tập (+30 XP)</h3>
              <div className="space-y-2.5">
                {activeLesson.exercises.map((ex, i) => (
                  <ExerciseCard
                    key={`${activeLesson.id}-${i}`}
                    ex={ex}
                    index={i}
                    soundEnabled={soundEnabled}
                    showPinyin={showPinyin}
                    showVi={showVi}
                    onSolved={() => handleExerciseSolved(activeLesson.id, i, activeLesson.exercises.length)}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#F3EDE3]">
              <button
                type="button"
                disabled={activeIdx <= 0}
                onClick={() => setActiveId(visibleLessons[activeIdx - 1].id)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#FAF7F2] disabled:opacity-35 text-xs font-bold text-[#1C1917] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Trước
              </button>

              {!isCompleted && (
                <button
                  type="button"
                  onClick={() => {
                    onCompleteGrammar(activeLesson.id);
                    playSfx('complete', soundEnabled);
                  }}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#1F6F5B] text-white text-xs font-bold cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" /> Đã hiểu
                </button>
              )}

              <button
                type="button"
                disabled={activeIdx >= visibleLessons.length - 1}
                onClick={() => setActiveId(visibleLessons[activeIdx + 1].id)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#1C1917] disabled:opacity-35 text-xs font-bold text-white cursor-pointer"
              >
                Tiếp <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        </div>
      )}

      {/* ==================== MODE 2: 211 OFFICIAL HSK 3.0 SYLLABUS ==================== */}
      {viewMode === 'syllabus' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {filteredSyllabus.map((item) => (
            <div
              key={item.no}
              className="bg-white rounded-2xl p-3.5 border border-[#EDE5D8] hover:border-[#1F6F5B]/45 transition flex flex-col justify-between gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#78716C] mb-0.5">
                    {levelFilter === 0 && <span className="text-[#C83E2B]">HSK {item.level} ·</span>}
                    <span>{item.group} / {item.category}</span>
                  </div>
                  <div className="text-sm font-extrabold text-[#1C1917]">{item.titleVi}</div>
                </div>
                {item.content && (
                  <button
                    type="button"
                    onClick={() => speakChinese(item.content.replace(/[：；、/（）()—…]/g, '，').slice(0, 80), 0.82)}
                    className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F3EDE3] text-[#78716C] hover:text-[#C83E2B] cursor-pointer shrink-0"
                    title="Nghe mẫu"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              {item.content && (
                <div className="p-2.5 rounded-xl bg-[#FAF7F2] font-serif-cn text-sm font-semibold text-[#292524] leading-relaxed">
                  {item.content}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
