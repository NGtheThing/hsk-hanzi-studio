import React from 'react';
import {
  Flame,
  Trophy,
  BookOpen,
  PenTool,
  Layers,
  Image as ImageIcon,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  RotateCw,
  Mic,
  MessageSquareText,
  Headphones,
  ClipboardCheck,
} from 'lucide-react';
import { VOCAB_DATA, GROUPS, TOPICS } from '../data/vocab';
import { HSK_WORD_COUNTS } from '../data/hskWords';
import { ALL_GRAMMAR_LESSONS } from './GrammarView';
import { UserProgress, getLevelInfo, isCharMastered, WRITING_MASTERY_TARGET } from '../utils/storage';

interface DashboardViewProps {
  progress: UserProgress;
  onNavigate: (
    tab: 'pinyin' | 'vocab' | 'flashcard' | 'grammar' | 'writing' | 'dialogues' | 'listening' | 'exams' | 'arcade',
    opts?: { groupId?: number; topicId?: string }
  ) => void;
  onOpenSheets: (groupId?: number) => void;
  onInspectChar: (id: number) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  onNavigate,
  onOpenSheets,
  onInspectChar,
}) => {
  const totalChars = HSK_WORD_COUNTS.total;
  const masteredCount = Object.values(progress.vocab).filter((vp) => isCharMastered(vp)).length;
  const writtenMasteredCount = Object.values(progress.vocab).filter((v) => v.writtenCount >= WRITING_MASTERY_TARGET).length;
  const passedExams = Object.values(progress.examResults).filter((e) => e.passed).length;

  const now = Date.now();
  const dueReviewCount = Object.values(progress.vocab).filter((v) => v.box >= 1 && v.box < 4 && v.nextReview <= now).length;
  const levelInfo = getLevelInfo(progress.xp);
  const dailyPct = Math.min(100, Math.round((progress.todayCount / Math.max(1, progress.dailyGoal)) * 100));

  const spotlightChars = React.useMemo(() => {
    const unmastered = VOCAB_DATA.filter((v) => !isCharMastered(progress.vocab[v.id]));
    const pool = unmastered.length >= 6 ? unmastered : VOCAB_DATA;
    return pool.slice(0, 6);
  }, [progress.vocab]);

  return (
    <div className="space-y-6 pb-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#231F1D] via-[#2F2522] to-[#3B1E1A] text-[#FAF7F2] p-6 sm:p-8 shadow-lg">
        <div
          className="pointer-events-none select-none absolute -right-4 -top-6 font-hanzi text-[180px] sm:text-[220px] leading-none text-white/[0.045]"
          aria-hidden="true"
        >
          汉
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#F6D6A8]">
              <Sparkles className="w-3.5 h-3.5" />
              Đủ 2.245 từ HSK 3.0 (1–3) • 211 điểm Ngữ pháp • 15 Đề thi • Giọng Neural Bắc Kinh
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              Học trọn bộ chuẩn HSK 3.0 — Nghe, Nói, Đọc, Viết không nhàm chán
            </h1>

            <p className="text-sm sm:text-base text-[#E7DDD0]/85 max-w-2xl leading-relaxed">
              Trọn bộ 2.245 từ vựng HSK 1–3 chuẩn mới nhất (500 + 772 + 973), 45 bài ngữ pháp thực hành + 211 điểm Đại cương, luyện viết 3 vòng thành thạo (~900 Hán tự), giọng đọc Neural Nam/Nữ chuẩn Bắc Kinh và 15 đề thi thử.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('flashcard')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#D94A36] text-white font-bold text-sm shadow-md transition cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                {dueReviewCount > 0 ? `Ôn ngay ${dueReviewCount} từ đến hạn` : 'Học Flashcard'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('writing')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1F6F5B] hover:bg-[#26846C] text-white font-bold text-sm shadow-md transition cursor-pointer"
              >
                <PenTool className="w-4 h-4" />
                Luyện viết 3 vòng
              </button>
              <button
                type="button"
                onClick={() => onNavigate('exams')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C98A1C] hover:bg-[#D99B2B] text-white font-bold text-sm shadow-md transition cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                Thi thử HSK (15 đề)
              </button>
              <button
                type="button"
                onClick={() => onOpenSheets(1)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition cursor-pointer"
              >
                <ImageIcon className="w-4 h-4" />
                15 bảng ảnh gốc
              </button>
            </div>
          </div>

          {/* Daily Goal & Rank Card */}
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#C98A1C]/25 border border-[#C98A1C]/40 flex items-center justify-center text-[#F6D6A8]">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#E7DDD0]/70 font-semibold">
                    Cấp {levelInfo.level}
                  </div>
                  <div className="text-sm font-bold text-white leading-tight">{levelInfo.title}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-base font-extrabold text-[#F6D6A8]">{progress.xp} XP</div>
                <div className="inline-flex items-center gap-1 text-xs text-orange-300 font-semibold">
                  <Flame className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                  {progress.streak} ngày
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-[#E7DDD0]/75 mb-1">
                <span>Tiến độ cấp tiếp theo</span>
                <span>{levelInfo.pct}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#E5A93B] to-[#F59E0B] transition-all duration-500"
                  style={{ width: `${Math.max(4, levelInfo.pct)}%` }}
                />
              </div>
            </div>

            <div className="pt-1 border-t border-white/10">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-[#E7DDD0]/85 font-medium">Mục tiêu hôm nay</span>
                <span className="font-bold text-emerald-300">
                  {progress.todayCount} / {progress.dailyGoal} lượt
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                  style={{ width: `${dailyPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beginner & Mobile Pronunciation Banner (auto-minimizes if user already skipped) */}
      {!progress.skippedPinyinBasics && !progress.pinyinBasicsDone && (
        <section className="rounded-3xl bg-gradient-to-r from-[#1F6F5B]/12 via-emerald-50 to-[#FAF7F2] border border-[#1F6F5B]/30 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#1F6F5B] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1F6F5B]">
                Gợi ý cho Mobile & Người mới bắt đầu
              </div>
              <h2 className="text-sm sm:text-base font-extrabold text-[#1C1917]">
                Luyện bảng Phát âm đơn đầy đủ (Pinyin) → Ghép từ hai âm tiết
              </h2>
              <p className="text-xs text-[#57534E] mt-0.5">
                Học đủ 23 Thanh mẫu, 24 Vận mẫu, 16 Âm đọc liền & luyện đọc thu âm bằng Micro. Nếu bạn đã biết Pinyin, có thể bấm bỏ qua để vào thẳng phần ghép âm!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('pinyin')}
            className="px-4 py-2.5 rounded-xl bg-[#1F6F5B] hover:bg-[#175746] text-white text-xs sm:text-sm font-bold transition cursor-pointer shrink-0"
          >
            Vào luyện phát âm →
          </button>
        </section>
      )}

      {/* 6 Core Skill Cards */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <button
          type="button"
          onClick={() => onNavigate('pinyin')}
          className="text-left p-3.5 rounded-2xl bg-white border border-[#EDE5D8] hover:border-teal-500/50 hover:shadow-md transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <Mic className="w-4 h-4" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#A8A29E] group-hover:text-teal-700 transition" />
          </div>
          <div className="text-lg font-extrabold text-[#1C1917]">Pinyin</div>
          <div className="text-[11px] font-semibold text-[#57534E]">Phát âm đơn & ghép</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('vocab')}
          className="text-left p-3.5 rounded-2xl bg-white border border-[#EDE5D8] hover:border-[#C83E2B]/50 hover:shadow-md transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="w-8 h-8 rounded-xl bg-[#C83E2B]/10 text-[#C83E2B] flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#A8A29E] group-hover:text-[#C83E2B] transition" />
          </div>
          <div className="text-lg font-extrabold text-[#1C1917]">
            {masteredCount}<span className="text-xs font-semibold text-[#A8A29E]">/{totalChars}</span>
          </div>
          <div className="text-[11px] font-semibold text-[#57534E]">Chữ đã thành thạo</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('grammar')}
          className="text-left p-3.5 rounded-2xl bg-white border border-[#EDE5D8] hover:border-[#1F6F5B]/50 hover:shadow-md transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="w-8 h-8 rounded-xl bg-[#1F6F5B]/10 text-[#1F6F5B] flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#A8A29E] group-hover:text-[#1F6F5B] transition" />
          </div>
          <div className="text-lg font-extrabold text-[#1C1917]">
            {progress.grammarDone.length}<span className="text-xs font-semibold text-[#A8A29E]">/{ALL_GRAMMAR_LESSONS.length}</span>
          </div>
          <div className="text-[11px] font-semibold text-[#57534E]">Ngữ pháp + 211 Đại cương</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('writing')}
          className="text-left p-3.5 rounded-2xl bg-white border border-[#EDE5D8] hover:border-[#C98A1C]/50 hover:shadow-md transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="w-8 h-8 rounded-xl bg-[#C98A1C]/12 text-[#A87010] flex items-center justify-center">
              <PenTool className="w-4 h-4" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#A8A29E] group-hover:text-[#A87010] transition" />
          </div>
          <div className="text-lg font-extrabold text-[#1C1917]">
            {writtenMasteredCount}<span className="text-xs font-semibold text-[#A8A29E]">/899</span>
          </div>
          <div className="text-[11px] font-semibold text-[#57534E]">Hán tự viết vững</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('dialogues')}
          className="text-left p-3.5 rounded-2xl bg-white border border-[#EDE5D8] hover:border-blue-400 hover:shadow-md transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <MessageSquareText className="w-4 h-4" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#A8A29E] group-hover:text-blue-700 transition" />
          </div>
          <div className="text-lg font-extrabold text-[#1C1917]">
            {progress.dialoguesDone.length + progress.passagesDone.length}
            <span className="text-xs font-semibold text-[#A8A29E]">/18</span>
          </div>
          <div className="text-[11px] font-semibold text-[#57534E]">Hội thoại & Nghe</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('exams')}
          className="text-left p-3.5 rounded-2xl bg-white border border-[#EDE5D8] hover:border-purple-400 hover:shadow-md transition group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="w-8 h-8 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
              <ClipboardCheck className="w-4 h-4" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#A8A29E] group-hover:text-purple-700 transition" />
          </div>
          <div className="text-lg font-extrabold text-[#1C1917]">
            {passedExams}<span className="text-xs font-semibold text-[#A8A29E]">/15</span>
          </div>
          <div className="text-[11px] font-semibold text-[#57534E]">Đề thi thử HSK đạt</div>
        </button>
      </section>

      {/* Quick Practice Shortcut Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => onNavigate('dialogues')}
          className="p-4 rounded-2xl bg-white border border-[#EDE5D8] hover:border-blue-400 hover:shadow-sm transition flex items-center gap-3.5 text-left cursor-pointer"
        >
          <span className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <MessageSquareText className="w-5 h-5" />
          </span>
          <div>
            <div className="text-sm font-extrabold text-[#1C1917]">Hội thoại đục lỗ (9 bài)</div>
            <div className="text-xs text-[#78716C]">Điền câu còn thiếu trong giao tiếp thực tế HSK 1–3</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('listening')}
          className="p-4 rounded-2xl bg-white border border-[#EDE5D8] hover:border-[#1F6F5B]/60 hover:shadow-sm transition flex items-center gap-3.5 text-left cursor-pointer"
        >
          <span className="w-11 h-11 rounded-2xl bg-[#1F6F5B]/10 text-[#1F6F5B] flex items-center justify-center shrink-0">
            <Headphones className="w-5 h-5" />
          </span>
          <div>
            <div className="text-sm font-extrabold text-[#1C1917]">Nghe hiểu đoạn văn (9 bài)</div>
            <div className="text-xs text-[#78716C]">Phát audio từng câu + ẩn/hiện kịch bản + câu hỏi Đúng/Sai</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('exams')}
          className="p-4 rounded-2xl bg-white border border-[#EDE5D8] hover:border-[#C83E2B]/60 hover:shadow-sm transition flex items-center gap-3.5 text-left cursor-pointer"
        >
          <span className="w-11 h-11 rounded-2xl bg-[#C83E2B]/10 text-[#C83E2B] flex items-center justify-center shrink-0">
            <ClipboardCheck className="w-5 h-5" />
          </span>
          <div>
            <div className="text-sm font-extrabold text-[#1C1917]">15 Đề thi thử HSK 1–3</div>
            <div className="text-xs text-[#78716C]">5 đề HSK 1 + 5 đề HSK 2 + 5 đề HSK 3 có bấm giờ & chấm điểm</div>
          </div>
        </button>
      </section>

      {/* Spotlight Suggested Characters */}
      <section className="bg-white rounded-3xl p-5 border border-[#EDE5D8] shadow-2xs">
        <div className="flex items-center justify-between mb-3.5">
          <div>
            <h2 className="text-base font-bold text-[#1C1917]">Gợi ý học nhanh hôm nay</h2>
            <p className="text-xs text-[#78716C]">Bấm vào từng chữ để nghe phát âm, xem thứ tự nét & câu ví dụ</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('vocab')}
            className="text-xs font-bold text-[#C83E2B] hover:underline cursor-pointer"
          >
            Xem cả 525 chữ →
          </button>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {spotlightChars.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onInspectChar(c.id)}
              className="flex flex-col items-center p-3 rounded-2xl bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#EDE5D8] hover:border-[#C83E2B]/40 transition cursor-pointer group"
            >
              <span className="text-xs font-bold text-[#C83E2B]">{c.pinyin}</span>
              <span className="font-hanzi text-4xl text-[#1C1917] my-1 group-hover:scale-110 transition-transform">
                {c.hanzi}
              </span>
              <span className="text-xs font-medium text-[#57534E] line-clamp-1 text-center">{c.meaning}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Topics Quick Chips */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-[#1C1917]">Học theo 12 chủ đề trực quan</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => {
            const count = VOCAB_DATA.filter((v) => v.topic === t.id).length;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onNavigate('vocab', { topicId: t.id })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#EDE5D8] hover:border-[#C83E2B]/50 hover:shadow-xs text-xs font-semibold text-[#1C1917] transition cursor-pointer"
              >
                <span>{t.emoji}</span>
                <span>{t.label}</span>
                <span className="text-[11px] text-[#78716C] font-normal">({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 15-Group Structured Roadmap */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-[#1C1917]">
              Lộ trình 15 Nhóm — Trọn bộ 525 chữ HSK 1–3 (3.0)
            </h2>
            <p className="text-xs text-[#78716C]">
              Phần trăm hoàn thành chỉ bắt đầu tăng khi chữ đạt mức <strong>Thành thạo</strong> (viết chuẩn ≥{WRITING_MASTERY_TARGET} lần hoặc thuộc vững SRS).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {GROUPS.map((g) => {
            const chars = VOCAB_DATA.filter((v) => v.group === g.id);
            const mastered = chars.filter((c) => isCharMastered(progress.vocab[c.id])).length;
            const inProgress = chars.filter((c) => {
              const vp = progress.vocab[c.id];
              return vp && (vp.box >= 1 || vp.writtenCount > 0) && !isCharMastered(vp);
            }).length;
            const pct = Math.round((mastered / chars.length) * 100);
            const preview = chars.slice(0, 8).map((c) => c.hanzi).join(' ');

            return (
              <div
                key={g.id}
                className="bg-white rounded-2xl p-4 border border-[#EDE5D8] hover:border-[#D6C7B2] hover:shadow-md transition flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#C83E2B]/10 text-[#C83E2B]">
                          {g.hskTag}
                        </span>
                        {mastered === chars.length && (
                          <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#1F6F5B]">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Hoàn tất
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-sm text-[#1C1917] mt-1">{g.title}</h3>
                      <p className="text-xs text-[#78716C] mt-0.5">{g.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenSheets(g.id)}
                      className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F3EDE3] text-[#78716C] hover:text-[#1C1917] transition cursor-pointer"
                      title="Xem tờ ảnh minh họa gốc của nhóm này"
                    >
                      <ImageIcon className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-2.5 px-3 py-1.5 rounded-xl bg-[#FAF7F2] font-hanzi text-lg tracking-widest text-[#44403C] truncate">
                    {preview} …
                  </div>

                  {/* Mastery-only progress bar */}
                  <div className="mt-3">
                    <div className="flex justify-between text-[11px] text-[#78716C] mb-1">
                      <span>
                        Thành thạo <strong className="text-[#1C1917]">{mastered}/{chars.length}</strong>
                        {inProgress > 0 && <span className="text-amber-700 ml-1.5">• Đang tập: {inProgress}</span>}
                      </span>
                      <span className="font-bold text-[#1F6F5B]">{pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#F3EDE3] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1F6F5B] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('vocab', { groupId: g.id })}
                    className="py-1.5 px-2 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE7DA] text-xs font-semibold text-[#1C1917] transition cursor-pointer"
                  >
                    Xem 35 chữ
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('flashcard', { groupId: g.id })}
                    className="py-1.5 px-2 rounded-xl bg-[#C83E2B]/10 hover:bg-[#C83E2B] text-[#C83E2B] hover:text-white text-xs font-bold transition cursor-pointer inline-flex items-center justify-center gap-1"
                  >
                    <RotateCw className="w-3 h-3" />
                    Thẻ SRS
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('writing', { groupId: g.id })}
                    className="py-1.5 px-2 rounded-xl bg-[#1F6F5B]/10 hover:bg-[#1F6F5B] text-[#1F6F5B] hover:text-white text-xs font-bold transition cursor-pointer inline-flex items-center justify-center gap-1"
                  >
                    <PenTool className="w-3 h-3" />
                    Viết
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
