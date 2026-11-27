import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  MessageSquareText,
  Volume2,
  Square,
  Eye,
  EyeOff,
  CheckCircle2,
  RotateCcw,
  Award,
  Play,
} from 'lucide-react';
import { CLOZE_DIALOGUES, ClozeDialogue } from '../data/dialogues';
import { speakChinese, speakChineseSequence, stopSpeaking, playSfx } from '../utils/audio';

interface DialogueViewProps {
  completedIds: string[];
  soundEnabled: boolean;
  onCompleteDialogue: (id: string) => void;
}

export const DialogueView: React.FC<DialogueViewProps> = ({
  completedIds,
  soundEnabled,
  onCompleteDialogue,
}) => {
  const [levelFilter, setLevelFilter] = useState<0 | 1 | 2 | 3>(0);
  const [activeId, setActiveId] = useState(CLOZE_DIALOGUES[0].id);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showVi, setShowVi] = useState(true);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [speakingLineIdx, setSpeakingLineIdx] = useState(-1);
  const stopSeqRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      stopSeqRef.current?.();
      stopSpeaking();
    };
  }, []);

  const visible = useMemo(
    () => (levelFilter === 0 ? CLOZE_DIALOGUES : CLOZE_DIALOGUES.filter((d) => d.level === levelFilter)),
    [levelFilter]
  );

  const active: ClozeDialogue = visible.find((d) => d.id === activeId) || visible[0] || CLOZE_DIALOGUES[0];

  const totalBlanks = active.lines.filter((l) => l.blank).length;
  const solvedBlanks = active.lines.filter((l) => l.blank && answers[`${active.id}-${l.blank.id}`] === l.blank.answer).length;
  const allSolved = totalBlanks > 0 && solvedBlanks === totalBlanks;

  const handleSelectDialogue = (id: string) => {
    stopSeqRef.current?.();
    setSpeakingLineIdx(-1);
    setActiveId(id);
  };

  const handlePickOption = (blankKey: string, opt: string, correctAnswer: string, lineFullZh: string) => {
    if (answers[blankKey] === correctAnswer) return;
    if (opt === correctAnswer) {
      const nextAnswers = { ...answers, [blankKey]: opt };
      setAnswers(nextAnswers);
      playSfx('correct', soundEnabled);
      speakChinese(lineFullZh, 0.85);

      // Check if all blanks in this dialogue are now solved
      const nowSolved = active.lines.filter(
        (l) => l.blank && nextAnswers[`${active.id}-${l.blank.id}`] === l.blank.answer
      ).length;
      if (nowSolved === totalBlanks && !completedIds.includes(active.id)) {
        onCompleteDialogue(active.id);
        playSfx('complete', soundEnabled);
      }
    } else {
      playSfx('wrong', soundEnabled);
      setWrongFlash(`${blankKey}-${opt}`);
      setTimeout(() => setWrongFlash(null), 500);
    }
  };

  const handlePlayAll = () => {
    if (speakingLineIdx !== -1) {
      stopSeqRef.current?.();
      setSpeakingLineIdx(-1);
      return;
    }
    const items = active.lines.map((l) => ({
      text: l.fullZh,
      voice: (l.speaker === 'A' ? 'xiaoxiao' : 'yunxi') as 'xiaoxiao' | 'yunxi',
    }));
    stopSeqRef.current = speakChineseSequence(
      items,
      0.86,
      (idx) => setSpeakingLineIdx(idx),
      () => setSpeakingLineIdx(-1)
    );
  };

  const handleReset = () => {
    const cleaned = { ...answers };
    active.lines.forEach((l) => {
      if (l.blank) delete cleaned[`${active.id}-${l.blank.id}`];
    });
    setAnswers(cleaned);
  };

  return (
    <div className="space-y-5">
      {/* Filter Header */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#1C1917] flex items-center gap-2">
            <MessageSquareText className="w-5 h-5 text-blue-600" />
            Luyện hội thoại đục lỗ (Cloze Dialogue)
          </h2>
          <p className="text-xs text-[#78716C] mt-0.5">
            Chọn từ chính xác điền vào chỗ trống trong tình huống giao tiếp thực tế HSK 1–3, nghe toàn bài hội thoại hai vai.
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
                  const list = lvl === 0 ? CLOZE_DIALOGUES : CLOZE_DIALOGUES.filter((d) => d.level === lvl);
                  if (list.length && !list.some((x) => x.id === activeId)) handleSelectDialogue(list[0].id);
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
            Xong {completedIds.length}/{CLOZE_DIALOGUES.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-5 items-start">
        {/* Dialogue List */}
        <aside className="bg-white rounded-3xl border border-[#EDE5D8] p-3 space-y-1.5">
          {visible.map((d, i) => {
            const done = completedIds.includes(d.id);
            const isSel = d.id === active.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelectDialogue(d.id)}
                className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer flex items-start gap-2.5 ${
                  isSel ? 'bg-blue-50/80 border-blue-300' : 'border-transparent hover:bg-[#FAF7F2]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                    done ? 'bg-[#1F6F5B] text-white' : isSel ? 'bg-blue-600 text-white' : 'bg-[#F3EDE3] text-[#57534E]'
                  }`}
                >
                  {done ? '✓' : i + 1}
                </span>
                <div>
                  <div className="text-[10px] font-bold uppercase text-[#C83E2B]">HSK {d.level}</div>
                  <div className="text-xs font-bold text-[#1C1917]">{d.title}</div>
                  <div className="text-[11px] text-[#78716C] line-clamp-1">{d.scenario}</div>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Chat-style Interactive Dialogue */}
        <section className="bg-white rounded-3xl border border-[#EDE5D8] p-5 sm:p-6 space-y-5 animate-pop">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F3EDE3]">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">
                  HSK {active.level}
                </span>
                <span className="text-xs font-bold text-[#1F6F5B]">
                  Đã điền {solvedBlanks}/{totalBlanks} chỗ trống
                </span>
                {completedIds.includes(active.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F6F5B]">
                    <Award className="w-3.5 h-3.5" /> Hoàn thành
                  </span>
                )}
              </div>
              <h3 className="text-lg font-extrabold text-[#1C1917] mt-1">{active.title}</h3>
              <p className="text-xs text-[#78716C]">{active.scenario}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePlayAll}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  speakingLineIdx !== -1
                    ? 'bg-[#C83E2B] text-white'
                    : 'bg-[#1F6F5B] hover:bg-[#175746] text-white'
                }`}
              >
                {speakingLineIdx !== -1 ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {speakingLineIdx !== -1 ? 'Dừng phát' : 'Nghe cả hội thoại'}
              </button>
              <button
                type="button"
                onClick={() => setShowPinyin((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-semibold text-[#57534E] cursor-pointer"
              >
                {showPinyin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />} Pinyin
              </button>
              <button
                type="button"
                onClick={() => setShowVi((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-semibold text-[#57534E] cursor-pointer"
              >
                {showVi ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />} Nghĩa
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="p-2 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-[#57534E] hover:text-[#C83E2B] cursor-pointer"
                title="Làm lại bài hội thoại này"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Chat Bubbles */}
          <div className="space-y-4">
            {active.lines.map((line, idx) => {
              const isA = line.speaker === 'A';
              const blankKey = line.blank ? `${active.id}-${line.blank.id}` : '';
              const solved = line.blank ? answers[blankKey] === line.blank.answer : true;
              const isSpeaking = speakingLineIdx === idx;

              const parts = line.templateZh.split('___');

              return (
                <div
                  key={idx}
                  className={`flex gap-3 ${isA ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[92%] sm:max-w-[82%] rounded-2xl p-4 border-2 transition ${
                      isSpeaking
                        ? 'ring-2 ring-[#C83E2B] border-[#C83E2B] bg-amber-50/60'
                        : isA
                          ? 'bg-[#FAF7F2] border-[#EDE5D8]'
                          : 'bg-emerald-50/50 border-emerald-200/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <span className={`text-[11px] font-extrabold uppercase ${isA ? 'text-[#C83E2B]' : 'text-[#1F6F5B]'}`}>
                        {line.speaker} • {line.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakChinese(line.fullZh, 0.84, isA ? 1.05 : 0.92)}
                        className="p-1 rounded-lg hover:bg-white text-[#78716C] hover:text-[#C83E2B] cursor-pointer"
                        title="Nghe câu này"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Chinese line with interactive inline blank */}
                    <div className="font-serif-cn text-lg sm:text-xl font-bold text-[#1C1917] leading-relaxed">
                      {line.blank ? (
                        <>
                          {parts[0]}
                          <span
                            className={`inline-block mx-1 px-2.5 py-0.5 rounded-xl border-2 transition ${
                              solved
                                ? 'bg-[#1F6F5B] text-white border-[#1F6F5B]'
                                : 'bg-white text-[#C83E2B] border-dashed border-[#C83E2B]'
                            }`}
                          >
                            {solved ? line.blank.answer : '____'}
                          </span>
                          {parts[1]}
                        </>
                      ) : (
                        line.fullZh
                      )}
                    </div>

                    {showPinyin && (
                      <div className="text-xs font-medium text-[#C83E2B] mt-1">
                        {solved ? line.py : line.py.replace(/[^\s,.?!]+/, '...')}
                      </div>
                    )}
                    {showVi && <div className="text-xs text-[#57534E] mt-1">{line.vi}</div>}

                    {/* Inline choices for unsolved blank */}
                    {line.blank && !solved && (
                      <div className="flex flex-wrap gap-2 mt-3 pt-2.5 border-t border-[#E7DDD0]/70">
                        {line.blank.options.map((opt) => {
                          const isWrong = wrongFlash === `${blankKey}-${opt}`;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handlePickOption(blankKey, opt, line.blank!.answer, line.fullZh)}
                              className={`px-3.5 py-1.5 rounded-xl font-serif-cn text-base font-bold border transition cursor-pointer ${
                                isWrong
                                  ? 'bg-red-500 text-white border-red-500 animate-shake'
                                  : 'bg-white hover:bg-[#1C1917] hover:text-white border-[#D6CEC2] text-[#1C1917] shadow-2xs'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Explanation once solved */}
                    {line.blank && solved && (
                      <div className="mt-2.5 text-[11px] font-medium text-[#1F6F5B] bg-white/80 px-2.5 py-1.5 rounded-xl border border-emerald-200">
                        ✓ {line.blank.explanation}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {allSolved && (
            <div className="p-4 rounded-2xl bg-[#1F6F5B]/12 border border-[#1F6F5B]/30 text-[#1F6F5B] flex flex-wrap items-center justify-between gap-3 animate-pop">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <CheckCircle2 className="w-5 h-5" />
                Xuất sắc! Bạn đã hoàn thành trọn vẹn bài hội thoại (+30 XP)!
              </div>
              <button
                type="button"
                onClick={handlePlayAll}
                className="px-3.5 py-1.5 rounded-xl bg-[#1F6F5B] text-white text-xs font-bold cursor-pointer"
              >
                Nghe lại toàn bộ hội thoại
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
