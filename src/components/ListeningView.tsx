import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Square, Volume2, Eye, EyeOff, CheckCircle2, Award, RotateCcw } from 'lucide-react';
import { LISTENING_PASSAGES, ListeningPassage } from '../data/dialogues';
import { speakChinese, speakChineseSequence, stopSpeaking, playSfx } from '../utils/audio';
import { parseBilingualOption, shuffleArray, zhToPinyin } from '../utils/exerciseHelpers';
import { ExerciseDisplayToggles } from './ExerciseDisplayToggles';

interface ListeningViewProps {
  completedIds: string[];
  soundEnabled: boolean;
  showPinyin: boolean;
  showVi: boolean;
  onTogglePinyin: () => void;
  onToggleVi: () => void;
  onCompletePassage: (id: string) => void;
}

export const ListeningView: React.FC<ListeningViewProps> = ({
  completedIds,
  soundEnabled,
  showPinyin,
  showVi,
  onTogglePinyin,
  onToggleVi,
  onCompletePassage,
}) => {
  const [levelFilter, setLevelFilter] = useState<0 | 1 | 2 | 3>(0);
  const [activeId, setActiveId] = useState(LISTENING_PASSAGES[0].id);
  const [rate, setRate] = useState(0.82);
  const [playingIdx, setPlayingIdx] = useState(-1);
  const [showTranscript, setShowTranscript] = useState(false);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [shuffleSeed, setShuffleSeed] = useState(() => Math.random());
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      stopRef.current?.();
      stopSpeaking();
    };
  }, []);

  const visible = useMemo(
    () => (levelFilter === 0 ? LISTENING_PASSAGES : LISTENING_PASSAGES.filter((p) => p.level === levelFilter)),
    [levelFilter]
  );

  const active: ListeningPassage = visible.find((p) => p.id === activeId) || visible[0] || LISTENING_PASSAGES[0];
  const isSubmitted = !!submitted[active.id];

  // Randomly shuffle MCQ options on every mount, passage change, or retry (keep TF as Đúng / Sai)
  const shuffledOptions = useMemo(() => {
    return active.questions.map((q) => (q.type === 'mcq' ? shuffleArray(q.options) : q.options));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active.id, shuffleSeed]);

  const handleSelectPassage = (id: string) => {
    stopRef.current?.();
    setPlayingIdx(-1);
    setActiveId(id);
    setShowTranscript(false);
    setShuffleSeed(Math.random());
  };

  const handlePlayPassage = () => {
    if (playingIdx !== -1) {
      stopRef.current?.();
      setPlayingIdx(-1);
      return;
    }
    const items = active.sentences.map((s) => ({ text: s.zh }));
    stopRef.current = speakChineseSequence(
      items,
      rate,
      (idx) => setPlayingIdx(idx),
      () => setPlayingIdx(-1)
    );
  };

  const answeredCount = active.questions.filter((_, i) => picked[`${active.id}-${i}`]).length;
  const correctCount = active.questions.filter((q, i) => picked[`${active.id}-${i}`] === q.answer).length;

  const handleSubmit = () => {
    setSubmitted((prev) => ({ ...prev, [active.id]: true }));
    setShowTranscript(true);
    if (correctCount >= Math.ceil(active.questions.length * 0.65)) {
      playSfx('complete', soundEnabled);
      if (!completedIds.includes(active.id)) onCompletePassage(active.id);
    } else {
      playSfx('wrong', soundEnabled);
    }
  };

  const handleRetry = () => {
    const nextPicked = { ...picked };
    active.questions.forEach((_, i) => delete nextPicked[`${active.id}-${i}`]);
    setPicked(nextPicked);
    setSubmitted((prev) => ({ ...prev, [active.id]: false }));
    setShowTranscript(false);
    setShuffleSeed(Math.random());
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl px-4 py-3 border border-[#EDE5D8] flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-0.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0]">
          {([0, 1, 2, 3] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                const list = lvl === 0 ? LISTENING_PASSAGES : LISTENING_PASSAGES.filter((p) => p.level === lvl);
                if (list.length && !list.some((x) => x.id === activeId)) handleSelectPassage(list[0].id);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                levelFilter === lvl ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
              }`}
            >
              {lvl === 0 ? `Tất cả (${LISTENING_PASSAGES.length})` : `HSK ${lvl}`}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ExerciseDisplayToggles
            showPinyin={showPinyin}
            showVi={showVi}
            onTogglePinyin={onTogglePinyin}
            onToggleVi={onToggleVi}
          />
          <span className="text-xs font-bold text-[#1F6F5B]">
            {completedIds.length}/{LISTENING_PASSAGES.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[265px_1fr] gap-4 items-start">
        <aside className="bg-white rounded-3xl border border-[#EDE5D8] p-2.5 space-y-1">
          {visible.map((p, i) => {
            const done = completedIds.includes(p.id);
            const isSel = p.id === active.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPassage(p.id)}
                className={`w-full text-left p-2.5 rounded-2xl border transition cursor-pointer flex items-center gap-2.5 ${
                  isSel ? 'bg-[#1F6F5B]/10 border-[#1F6F5B]/40' : 'border-transparent hover:bg-[#FAF7F2]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                    done ? 'bg-[#1F6F5B] text-white' : isSel ? 'bg-[#C83E2B] text-white' : 'bg-[#F3EDE3] text-[#57534E]'
                  }`}
                >
                  {done ? '✓' : i + 1}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#1C1917] truncate">
                    {levelFilter === 0 && <span className="text-[#C83E2B] mr-1">H{p.level}</span>}
                    {p.title}
                  </div>
                </div>
              </button>
            );
          })}
        </aside>

        <section className="bg-white rounded-3xl border border-[#EDE5D8] p-4 sm:p-5 space-y-4 animate-pop">
          {/* Audio Player Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#1F2937] to-[#1F4A3E] text-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-extrabold">{active.title}</h3>
                {completedIds.includes(active.id) && <Award className="w-4 h-4 text-emerald-300" />}
              </div>

              <div className="inline-flex p-0.5 rounded-xl bg-white/10 text-xs">
                {[
                  [0.6, '0.6x'],
                  [0.82, '0.8x'],
                  [1.0, '1.0x'],
                ].map(([spd, lbl]) => (
                  <button
                    key={String(spd)}
                    type="button"
                    onClick={() => setRate(Number(spd))}
                    className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                      rate === spd ? 'bg-white text-[#1C1917]' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePlayPassage}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm cursor-pointer ${
                  playingIdx !== -1 ? 'bg-[#C83E2B] text-white' : 'bg-emerald-500 hover:bg-emerald-400 text-[#1C1917]'
                }`}
              >
                {playingIdx !== -1 ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {playingIdx !== -1 ? `Câu ${playingIdx + 1}/${active.sentences.length} · Dừng` : 'Phát đoạn văn'}
              </button>

              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/12 hover:bg-white/20 text-xs font-bold cursor-pointer"
              >
                {showTranscript ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showTranscript ? 'Ẩn kịch bản' : 'Kịch bản'}
              </button>
            </div>
          </div>

          {showTranscript && (
            <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-2 animate-pop">
              <span className="text-[11px] font-bold text-[#78716C]">Kịch bản (chạm từng câu để nghe lại)</span>
              <div className="space-y-1.5">
                {active.sentences.map((s, i) => (
                  <div
                    key={i}
                    onClick={() => speakChinese(s.zh, rate)}
                    className={`p-2.5 rounded-xl border transition cursor-pointer flex items-start justify-between gap-2 ${
                      playingIdx === i
                        ? 'bg-amber-50 border-[#C83E2B]'
                        : 'bg-white border-[#EDE5D8] hover:border-[#1F6F5B]/50'
                    }`}
                  >
                    <div>
                      <div className="font-serif-cn text-sm sm:text-base font-bold text-[#1C1917]">{s.zh}</div>
                      {showPinyin && <div className="text-xs text-[#C83E2B]">{s.py}</div>}
                      {showVi && <div className="text-xs text-[#57534E]">{s.vi}</div>}
                    </div>
                    <Volume2 className="w-4 h-4 text-[#A8A29E] shrink-0 mt-0.5" />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2.5">
            {active.questions.map((q, idx) => {
              const key = `${active.id}-${idx}`;
              const userChoice = picked[key];
              const qPinyin = showPinyin ? zhToPinyin(q.questionZh) : '';
              const opts = shuffledOptions[idx] || q.options;

              return (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="font-serif-cn text-sm sm:text-base font-bold text-[#1C1917]">
                        <span className="font-sans text-xs text-[#C83E2B] mr-1.5">Câu {idx + 1}.</span>
                        {q.questionZh}
                      </div>
                      {qPinyin && <div className="text-xs font-medium text-[#C83E2B]">{qPinyin}</div>}
                      {showVi && <div className="text-xs text-[#57534E]">{q.questionVi}</div>}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakChinese(q.questionZh, rate)}
                      className="p-1.5 rounded-xl bg-white border border-[#E7DDD0] text-[#78716C] hover:text-[#C83E2B] cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className={`grid gap-2 ${q.type === 'tf' ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
                    {opts.map((opt) => {
                      const selected = userChoice === opt;
                      const isRight = isSubmitted && opt === q.answer;
                      const isWrong = isSubmitted && selected && opt !== q.answer;
                      const parsed = parseBilingualOption(opt);
                      const isDark = isRight || isWrong || selected;

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isSubmitted}
                          onClick={() => {
                            playSfx('click', soundEnabled);
                            setPicked((prev) => ({ ...prev, [key]: opt }));
                          }}
                          className={`py-2.5 px-3 rounded-xl text-left border-2 transition cursor-pointer ${
                            isRight
                              ? 'bg-[#1F6F5B] text-white border-[#1F6F5B]'
                              : isWrong
                                ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                                : selected
                                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                                  : 'bg-white hover:bg-[#F3EDE3] text-[#1C1917] border-[#E7DDD0]'
                          }`}
                        >
                          {parsed.zh ? (
                            <div className="space-y-0.5">
                              <div className="flex flex-wrap items-baseline gap-x-2">
                                <span className="font-serif-cn text-sm sm:text-base font-bold">{parsed.zh}</span>
                                {showPinyin && parsed.py && (
                                  <span className={`text-xs font-semibold ${isDark ? 'text-amber-200' : 'text-[#C83E2B]'}`}>
                                    {parsed.py}
                                  </span>
                                )}
                              </div>
                              {showVi && parsed.vi && (
                                <div className={`text-xs font-medium ${isDark ? 'text-white/85' : 'text-[#57534E]'}`}>
                                  {parsed.vi}
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-xs sm:text-sm font-bold">{opt}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isSubmitted && (
                    <div
                      className={`text-xs p-2 rounded-xl font-medium ${
                        userChoice === q.answer ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'
                      }`}
                    >
                      {userChoice === q.answer ? '✓ ' : '✗ '}
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F3EDE3]">
            {isSubmitted ? (
              <>
                <div className="flex items-center gap-1.5 text-sm font-extrabold text-[#1F6F5B]">
                  <CheckCircle2 className="w-4 h-4" />
                  Đúng {correctCount}/{active.questions.length} câu
                </div>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#D6CEC2] text-xs font-bold text-[#1C1917] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Làm lại
                </button>
              </>
            ) : (
              <button
                type="button"
                disabled={answeredCount < active.questions.length}
                onClick={handleSubmit}
                className="px-5 py-2 rounded-xl bg-[#C83E2B] disabled:opacity-40 hover:bg-[#B23422] text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                Nộp bài ({answeredCount}/{active.questions.length})
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
