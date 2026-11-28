import React, { useMemo, useState } from 'react';
import {
  Flame,
  Trophy,
  BookOpen,
  PenTool,
  Layers,
  ArrowRight,
  Mic,
  ClipboardCheck,
  Volume2,
  X,
} from 'lucide-react';
import { HSK30_WORDS, HSK30_CHARS, HSK_WORD_COUNTS, HskWord } from '../data/hskWords';
import { ALL_GRAMMAR_LESSONS } from './GrammarView';
import { UserProgress, getLevelInfo, isCharMastered, WRITING_MASTERY_TARGET } from '../utils/storage';
import { speakChinese } from '../utils/audio';
import { TONE_META } from '../utils/tones';

interface DashboardViewProps {
  progress: UserProgress;
  onNavigate: (
    tab: 'pinyin' | 'vocab' | 'flashcard' | 'grammar' | 'writing' | 'dialogues' | 'listening' | 'exams' | 'arcade',
    opts?: { hsk?: 1 | 2 | 3; unit?: number }
  ) => void;
  onSkipPinyin: () => void;
  onInspectWord: (word: HskWord) => void;
}

const LEVEL_META = [
  { level: 1 as const, label: 'HSK 1', count: HSK_WORD_COUNTS.hsk1, unitStart: 1, unitEnd: 10 },
  { level: 2 as const, label: 'HSK 2', count: HSK_WORD_COUNTS.hsk2, unitStart: 11, unitEnd: 25 },
  { level: 3 as const, label: 'HSK 3', count: HSK_WORD_COUNTS.hsk3, unitStart: 26, unitEnd: 45 },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  onNavigate,
  onSkipPinyin,
  onInspectWord,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3>(1);

  const masteredWords = useMemo(
    () => HSK30_WORDS.filter((w) => isCharMastered(progress.vocab[10000 + w.id])).length,
    [progress.vocab]
  );

  const writtenMastered = useMemo(
    () => HSK30_CHARS.filter((c) => (progress.vocab[c.id]?.writtenCount ?? 0) >= WRITING_MASTERY_TARGET).length,
    [progress.vocab]
  );

  const passedExams = Object.values(progress.examResults).filter((e) => e.passed).length;

  const dueCount = useMemo(() => {
    const now = Date.now();
    return HSK30_WORDS.filter((w) => {
      const v = progress.vocab[10000 + w.id];
      return v && v.box >= 1 && v.box < 4 && v.nextReview <= now;
    }).length;
  }, [progress.vocab]);

  const levelInfo = getLevelInfo(progress.xp);
  const dailyPct = Math.min(100, Math.round((progress.todayCount / Math.max(1, progress.dailyGoal)) * 100));

  // Units belonging to selected HSK level
  const unitsInLevel = useMemo(() => {
    const meta = LEVEL_META.find((m) => m.level === selectedLevel)!;
    const list: { unit: number; words: HskWord[]; mastered: number; pct: number }[] = [];
    for (let u = meta.unitStart; u <= meta.unitEnd; u++) {
      const words = HSK30_WORDS.filter((w) => w.unit === u);
      const mastered = words.filter((w) => isCharMastered(progress.vocab[10000 + w.id])).length;
      list.push({
        unit: u,
        words,
        mastered,
        pct: words.length ? Math.round((mastered / words.length) * 100) : 0,
      });
    }
    return list;
  }, [selectedLevel, progress.vocab]);

  const spotlight = useMemo(() => {
    const pool = HSK30_WORDS.filter((w) => w.hsk === selectedLevel && !isCharMastered(progress.vocab[10000 + w.id]));
    return (pool.length >= 6 ? pool : HSK30_WORDS.filter((w) => w.hsk === selectedLevel)).slice(0, 6);
  }, [selectedLevel, progress.vocab]);

  return (
    <div className="space-y-5 pb-6">
      {/* Compact Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#231F1D] to-[#3B1E1A] text-[#FAF7F2] p-5 sm:p-6 shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-5 items-center">
          <div className="space-y-3">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              HánNgữ 3.0 — Chuẩn HSK 1–3 (2.245 từ)
            </h1>
            <p className="text-xs sm:text-sm text-[#E7DDD0]/80">
              Chọn cấp độ bên dưới để học từ vựng, lật thẻ SRS, luyện viết 3 vòng hoặc thi thử.
            </p>
            <div className="flex flex-wrap gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => onNavigate('flashcard', { hsk: selectedLevel })}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C83E2B] hover:bg-[#D94A36] text-white font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                {dueCount > 0 ? `Ôn ${dueCount} từ đến hạn` : `Học Thẻ 3D`}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('writing', { hsk: selectedLevel })}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1F6F5B] hover:bg-[#26846C] text-white font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                <PenTool className="w-4 h-4" />
                Luyện viết
              </button>
              <button
                type="button"
                onClick={() => onNavigate('exams')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/12 hover:bg-white/20 text-white font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                Thi thử (15 đề)
              </button>
            </div>
          </div>

          {/* Compact Progress Box */}
          <div className="bg-white/10 border border-white/15 rounded-2xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#F6D6A8]">
                <Trophy className="w-4 h-4" /> Cấp {levelInfo.level} · {progress.xp} XP
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-orange-300">
                <Flame className="w-3.5 h-3.5 fill-orange-400" /> {progress.streak} ngày
              </span>
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-[#E7DDD0]/80 mb-1">
                <span>Mục tiêu hôm nay</span>
                <span className="font-bold text-emerald-300">
                  {progress.todayCount}/{progress.dailyGoal}
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                  style={{ width: `${Math.max(4, dailyPct)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slim 1-line Beginner Pinyin Prompt (dismissible) */}
      {!progress.skippedPinyinBasics && !progress.pinyinBasicsDone && (
        <div className="rounded-2xl bg-[#1F6F5B]/10 border border-[#1F6F5B]/25 px-4 py-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate('pinyin')}
            className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1F6F5B] hover:underline text-left cursor-pointer"
          >
            <Mic className="w-4 h-4 shrink-0" />
            <span>Mới bắt đầu? Luyện bảng phát âm Pinyin trước →</span>
          </button>
          <button
            type="button"
            onClick={onSkipPinyin}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#57534E] hover:text-[#1C1917] shrink-0 cursor-pointer"
            title="Đã biết Pinyin, ẩn gợi ý này"
          >
            Đã biết <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 4 Core Pillar Stats (No Duplicates!) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => onNavigate('vocab', { hsk: selectedLevel })}
          className="text-left p-4 rounded-2xl bg-white border border-[#EDE5D8] hover:border-[#C83E2B]/50 transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-1.5">
            <Layers className="w-4 h-4 text-[#C83E2B]" />
            <ArrowRight className="w-3.5 h-3.5 text-[#A8A29E] group-hover:text-[#C83E2B] transition" />
          </div>
          <div className="text-xl font-extrabold text-[#1C1917]">
            {masteredWords}<span className="text-xs font-semibold text-[#A8A29E]"> / 2.245</span>
          </div>
          <div className="text-xs font-semibold text-[#57534E]">Từ vựng HSK 3.0</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('grammar')}
          className="text-left p-4 rounded-2xl bg-white border border-[#EDE5D8] hover:border-[#1F6F5B]/50 transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-1.5">
            <BookOpen className="w-4 h-4 text-[#1F6F5B]" />
            <ArrowRight className="w-3.5 h-3.5 text-[#A8A29E] group-hover:text-[#1F6F5B] transition" />
          </div>
          <div className="text-xl font-extrabold text-[#1C1917]">
            {progress.grammarDone.length}
            <span className="text-xs font-semibold text-[#A8A29E]"> / {ALL_GRAMMAR_LESSONS.length}</span>
          </div>
          <div className="text-xs font-semibold text-[#57534E]">Ngữ pháp + 211 Đại cương</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('writing', { hsk: selectedLevel })}
          className="text-left p-4 rounded-2xl bg-white border border-[#EDE5D8] hover:border-[#C98A1C]/50 transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-1.5">
            <PenTool className="w-4 h-4 text-[#C98A1C]" />
            <ArrowRight className="w-3.5 h-3.5 text-[#A8A29E] group-hover:text-[#C98A1C] transition" />
          </div>
          <div className="text-xl font-extrabold text-[#1C1917]">
            {writtenMastered}
            <span className="text-xs font-semibold text-[#A8A29E]"> / {HSK30_CHARS.length}</span>
          </div>
          <div className="text-xs font-semibold text-[#57534E]">Hán tự viết vững</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('exams')}
          className="text-left p-4 rounded-2xl bg-white border border-[#EDE5D8] hover:border-purple-400 transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-1.5">
            <ClipboardCheck className="w-4 h-4 text-purple-600" />
            <ArrowRight className="w-3.5 h-3.5 text-[#A8A29E] group-hover:text-purple-600 transition" />
          </div>
          <div className="text-xl font-extrabold text-[#1C1917]">
            {passedExams}<span className="text-xs font-semibold text-[#A8A29E]"> / 15 đề</span>
          </div>
          <div className="text-xs font-semibold text-[#57534E]">Thi thử · Hội thoại · Nghe</div>
        </button>
      </section>

      {/* HSK 1 / 2 / 3 Structured Curriculum (Clean, Non-Repetitive) */}
      <section className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-extrabold text-[#1C1917]">Lộ trình 45 bài học (HSK 3.0)</h2>
          <div className="inline-flex p-1 rounded-2xl bg-[#F3EDE3]">
            {LEVEL_META.map((m) => (
              <button
                key={m.level}
                type="button"
                onClick={() => setSelectedLevel(m.level)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  selectedLevel === m.level ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
                }`}
              >
                {m.label} ({m.count})
              </button>
            ))}
          </div>
        </div>

        {/* Compact Unit Grid for Active Level */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {unitsInLevel.map((u) => (
            <div
              key={u.unit}
              className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] hover:border-[#C83E2B]/45 transition flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#1C1917]">Bài {u.unit}</span>
                <span className="text-[11px] font-bold text-[#1F6F5B]">{u.pct}%</span>
              </div>

              <div className="font-hanzi text-sm text-[#57534E] truncate">
                {u.words.slice(0, 4).map((w) => w.hanzi).join(' ')}
              </div>

              <div className="h-1 rounded-full bg-[#E7DDD0] overflow-hidden">
                <div className="h-full bg-[#1F6F5B] rounded-full" style={{ width: `${u.pct}%` }} />
              </div>

              <div className="grid grid-cols-2 gap-1 pt-0.5">
                <button
                  type="button"
                  onClick={() => onNavigate('vocab', { hsk: selectedLevel, unit: u.unit })}
                  className="py-1 rounded-lg bg-white hover:bg-[#F3EDE3] text-[11px] font-bold text-[#1C1917] border border-[#EDE5D8] cursor-pointer"
                >
                  Từ ({u.words.length})
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('flashcard', { hsk: selectedLevel, unit: u.unit })}
                  className="py-1 rounded-lg bg-[#C83E2B]/10 hover:bg-[#C83E2B] text-[#C83E2B] hover:text-white text-[11px] font-bold transition cursor-pointer"
                >
                  Thẻ 3D
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Study Spotlight (6 words from active HSK level) */}
      <section className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#1C1917]">Học nhanh HSK {selectedLevel}</h2>
          <button
            type="button"
            onClick={() => onNavigate('vocab', { hsk: selectedLevel })}
            className="text-xs font-bold text-[#C83E2B] hover:underline cursor-pointer"
          >
            Xem tất cả →
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
          {spotlight.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => {
                speakChinese(w.hanzi, 0.88);
                onInspectWord(w);
              }}
              className="p-3 rounded-2xl bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#EDE5D8] text-center transition cursor-pointer group"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className={`font-bold ${progress.showToneColors ? TONE_META[w.tone].textClass : 'text-[#57534E]'}`}>
                  {w.pinyin}
                </span>
                <Volume2 className="w-3 h-3 text-[#A8A29E] group-hover:text-[#C83E2B]" />
              </div>
              <div className="font-hanzi text-2xl font-bold text-[#1C1917] my-1 truncate">{w.hanzi}</div>
              <div className="text-[11px] text-[#57534E] truncate">{w.meaning}</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
