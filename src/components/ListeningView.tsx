import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Headphones,
  Play,
  Square,
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  Award,
  RotateCcw,
} from 'lucide-react';
import { LISTENING_PASSAGES, ListeningPassage } from '../data/dialogues';
import { speakChinese, speakChineseSequence, stopSpeaking, playSfx } from '../utils/audio';

interface ListeningViewProps {
  completedIds: string[];
  soundEnabled: boolean;
  onCompletePassage: (id: string) => void;
}

export const ListeningView: React.FC<ListeningViewProps> = ({
  completedIds,
  soundEnabled,
  onCompletePassage,
}) => {
  const [levelFilter, setLevelFilter] = useState<0 | 1 | 2 | 3>(0);
  const [activeId, setActiveId] = useState(LISTENING_PASSAGES[0].id);
  const [rate, setRate] = useState(0.82);
  const [playingIdx, setPlayingIdx] = useState(-1);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showPinyinVi, setShowPinyinVi] = useState(true);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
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

  const handleSelectPassage = (id: string) => {
    stopRef.current?.();
    setPlayingIdx(-1);
    setActiveId(id);
    setShowTranscript(false);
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
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#1C1917] flex items-center gap-2">
            <Headphones className="w-5 h-5 text-[#1F6F5B]" />
            Luyện Nghe hiểu đoạn văn HSK 1–3
          </h2>
          <p className="text-xs text-[#78716C] mt-0.5">
            Nghe trước (ẩn kịch bản) rồi trả lời câu hỏi Đúng/Sai & Trắc nghiệm — sau đó đối chiếu từng câu có Pinyin và dịch nghĩa.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-2xl bg-[#F3EDE3]">
            {([0, 1, 2, 3] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setLevelFilter(lvl);
                  const list = lvl === 0 ? LISTENING_PASSAGES : LISTENING_PASSAGES.filter((p) => p.level === lvl);
                  if (list.length && !list.some((x) => x.id === activeId)) handleSelectPassage(list[0].id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  levelFilter === lvl ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
                }`}
              >
                {lvl === 0 ? 'Tất cả (9)' : `HSK ${lvl}`}
              </button>
            ))}
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-[#1F6F5B]/10 text-[#1F6F5B] text-xs font-bold">
            Xong {completedIds.length}/{LISTENING_PASSAGES.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-5 items-start">
        {/* Passage list */}
        <aside className="bg-white rounded-3xl border border-[#EDE5D8] p-3 space-y-1.5">
          {visible.map((p, i) => {
            const done = completedIds.includes(p.id);
            const isSel = p.id === active.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPassage(p.id)}
                className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer flex items-start gap-2.5 ${
                  isSel ? 'bg-[#1F6F5B]/10 border-[#1F6F5B]/40' : 'border-transparent hover:bg-[#FAF7F2]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                    done ? 'bg-[#1F6F5B] text-white' : isSel ? 'bg-[#C83E2B] text-white' : 'bg-[#F3EDE3] text-[#57534E]'
                  }`}
                >
                  {done ? '✓' : i + 1}
                </span>
                <div>
                  <div className="text-[10px] font-bold uppercase text-[#C83E2B]">
                    HSK {p.level} • {p.topic}
                  </div>
                  <div className="text-xs font-bold text-[#1C1917]">{p.title}</div>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Audio Player + Transcript + Questions */}
        <section className="bg-white rounded-3xl border border-[#EDE5D8] p-5 sm:p-6 space-y-5 animate-pop">
          {/* Audio Player Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#1F2937] to-[#1F4A3E] text-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-white/15 text-[11px] font-bold">
                    HSK {active.level} • {active.topic}
                  </span>
                  {completedIds.includes(active.id) && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                      <Award className="w-3.5 h-3.5" /> Đã hoàn thành
                    </span>
                  )}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold mt-1">{active.title}</h3>
              </div>

              {/* Speed pills */}
              <div className="inline-flex p-1 rounded-xl bg-white/10 text-xs">
                {[
                  [0.6, '0.6x Chậm'],
                  [0.82, '0.8x Vừa'],
                  [1.0, '1.0x Chuẩn'],
                ].map(([spd, lbl]) => (
                  <button
                    key={String(spd)}
                    type="button"
                    onClick={() => setRate(Number(spd))}
                    className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer transition ${
                      rate === spd ? 'bg-white text-[#1C1917]' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePlayPassage}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition cursor-pointer ${
                  playingIdx !== -1 ? 'bg-[#C83E2B] text-white' : 'bg-emerald-500 hover:bg-emerald-400 text-[#1C1917]'
                }`}
              >
                {playingIdx !== -1 ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {playingIdx !== -1
                  ? `Đang đọc câu ${playingIdx + 1}/${active.sentences.length} (Dừng)`
                  : 'Phát đoạn văn'}
              </button>

              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-xs font-bold cursor-pointer"
              >
                {showTranscript ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showTranscript ? 'Ẩn kịch bản' : 'Xem kịch bản văn bản'}
              </button>
            </div>
          </div>

          {/* Collapsible Transcript */}
          {showTranscript && (
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-2.5 animate-pop">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#78716C]">
                  Kịch bản bài nghe (Bấm từng câu để nghe lại)
                </span>
                <button
                  type="button"
                  onClick={() => setShowPinyinVi((v) => !v)}
                  className="text-xs font-bold text-[#1F6F5B] cursor-pointer"
                >
                  {showPinyinVi ? 'Chỉ hiện chữ Hán' : 'Hiện Pinyin & Dịch'}
                </button>
              </div>
              <div className="space-y-2">
                {active.sentences.map((s, i) => (
                  <div
                    key={i}
                    onClick={() => speakChinese(s.zh, rate)}
                    className={`p-3 rounded-xl border transition cursor-pointer flex items-start justify-between gap-2 ${
                      playingIdx === i
                        ? 'bg-amber-50 border-[#C83E2B]'
                        : 'bg-white border-[#EDE5D8] hover:border-[#1F6F5B]/50'
                    }`}
                  >
                    <div>
                      <div className="font-serif-cn text-base font-bold text-[#1C1917]">{s.zh}</div>
                      {showPinyinVi && (
                        <>
                          <div className="text-xs text-[#C83E2B] font-medium mt-0.5">{s.py}</div>
                          <div className="text-xs text-[#57534E] mt-0.5">{s.vi}</div>
                        </>
                      )}
                    </div>
                    <Volume2 className="w-4 h-4 text-[#A8A29E] shrink-0 mt-1" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comprehension Questions */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#1C1917]">
              Câu hỏi nghe hiểu ({active.questions.length} câu)
            </h4>
            {active.questions.map((q, idx) => {
              const key = `${active.id}-${idx}`;
              const userChoice = picked[key];
              return (
                <div key={idx} className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-extrabold text-[#C83E2B] uppercase">
                        Câu {idx + 1} • {q.type === 'tf' ? 'Đúng / Sai' : 'Trắc nghiệm'}
                      </span>
                      <div className="font-serif-cn text-base font-bold text-[#1C1917] mt-0.5">{q.questionZh}</div>
                      <div className="text-xs text-[#57534E]">{q.questionVi}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakChinese(q.questionZh, rate)}
                      className="p-2 rounded-xl bg-white border border-[#E7DDD0] text-[#78716C] hover:text-[#C83E2B] cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className={`grid gap-2 ${q.type === 'tf' ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
                    {q.options.map((opt) => {
                      const selected = userChoice === opt;
                      const isRight = isSubmitted && opt === q.answer;
                      const isWrong = isSubmitted && selected && opt !== q.answer;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isSubmitted}
                          onClick={() => {
                            playSfx('click', soundEnabled);
                            setPicked((prev) => ({ ...prev, [key]: opt }));
                          }}
                          className={`py-2.5 px-3 rounded-xl text-left text-xs sm:text-sm font-bold border-2 transition cursor-pointer ${
                            isRight
                              ? 'bg-[#1F6F5B] text-white border-[#1F6F5B]'
                              : isWrong
                                ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                                : selected
                                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                                  : 'bg-white hover:bg-[#F3EDE3] text-[#1C1917] border-[#E7DDD0]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isSubmitted && (
                    <div
                      className={`text-xs p-2.5 rounded-xl font-medium ${
                        userChoice === q.answer ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'
                      }`}
                    >
                      <strong>{userChoice === q.answer ? '✓ Chính xác: ' : '✗ Chưa đúng: '}</strong>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Submit / Result Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F3EDE3]">
            {isSubmitted ? (
              <>
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#1F6F5B]">
                  <CheckCircle2 className="w-5 h-5" />
                  Kết quả: Đúng {correctCount}/{active.questions.length} câu!
                </div>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAF7F2] border border-[#D6CEC2] text-xs font-bold text-[#1C1917] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Nghe & làm lại
                </button>
              </>
            ) : (
              <button
                type="button"
                disabled={answeredCount < active.questions.length}
                onClick={handleSubmit}
                className="px-6 py-2.5 rounded-xl bg-[#C83E2B] disabled:opacity-40 hover:bg-[#B23422] text-white text-sm font-bold cursor-pointer"
              >
                Nộp bài & Kiểm tra đáp án ({answeredCount}/{active.questions.length})
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
