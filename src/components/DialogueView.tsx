import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, Square, Eye, EyeOff, CheckCircle2, RotateCcw, Award, Play } from 'lucide-react';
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
    <div className="space-y-4">
      {/* Slim Filter Row */}
      <div className="bg-white rounded-2xl px-4 py-3 border border-[#EDE5D8] flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-0.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0]">
          {([0, 1, 2, 3] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                const list = lvl === 0 ? CLOZE_DIALOGUES : CLOZE_DIALOGUES.filter((d) => d.level === lvl);
                if (list.length && !list.some((x) => x.id === activeId)) handleSelectDialogue(list[0].id);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                levelFilter === lvl ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
              }`}
            >
              {lvl === 0 ? `Tất cả (${CLOZE_DIALOGUES.length})` : `HSK ${lvl}`}
            </button>
          ))}
        </div>
        <span className="text-xs font-bold text-[#1F6F5B]">
          Xong {completedIds.length}/{CLOZE_DIALOGUES.length} · Chọn từ điền chỗ trống
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[265px_1fr] gap-4 items-start">
        <aside className="bg-white rounded-3xl border border-[#EDE5D8] p-2.5 space-y-1">
          {visible.map((d, i) => {
            const done = completedIds.includes(d.id);
            const isSel = d.id === active.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelectDialogue(d.id)}
                className={`w-full text-left p-2.5 rounded-2xl border transition cursor-pointer flex items-center gap-2.5 ${
                  isSel ? 'bg-blue-50/80 border-blue-300' : 'border-transparent hover:bg-[#FAF7F2]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                    done ? 'bg-[#1F6F5B] text-white' : isSel ? 'bg-blue-600 text-white' : 'bg-[#F3EDE3] text-[#57534E]'
                  }`}
                >
                  {done ? '✓' : i + 1}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#1C1917] truncate">
                    {levelFilter === 0 && <span className="text-[#C83E2B] mr-1">H{d.level}</span>}
                    {d.title}
                  </div>
                </div>
              </button>
            );
          })}
        </aside>

        <section className="bg-white rounded-3xl border border-[#EDE5D8] p-4 sm:p-5 space-y-4 animate-pop">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F3EDE3]">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-extrabold text-[#1C1917]">{active.title}</h3>
                <span className="text-xs font-bold text-[#1F6F5B]">
                  {solvedBlanks}/{totalBlanks}
                </span>
                {completedIds.includes(active.id) && <Award className="w-4 h-4 text-[#1F6F5B]" />}
              </div>
              <p className="text-xs text-[#78716C]">{active.scenario}</p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handlePlayAll}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  speakingLineIdx !== -1 ? 'bg-[#C83E2B] text-white' : 'bg-[#1F6F5B] text-white'
                }`}
              >
                {speakingLineIdx !== -1 ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {speakingLineIdx !== -1 ? 'Dừng' : 'Nghe hội thoại'}
              </button>
              <button
                type="button"
                onClick={() => setShowPinyin((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-semibold text-[#57534E] cursor-pointer"
              >
                {showPinyin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />} Pinyin
              </button>
              <button
                type="button"
                onClick={() => setShowVi((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-semibold text-[#57534E] cursor-pointer"
              >
                {showVi ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />} Nghĩa
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="p-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-[#57534E] hover:text-[#C83E2B] cursor-pointer"
                title="Làm lại"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {active.lines.map((line, idx) => {
              const isA = line.speaker === 'A';
              const blankKey = line.blank ? `${active.id}-${line.blank.id}` : '';
              const solved = line.blank ? answers[blankKey] === line.blank.answer : true;
              const isSpeaking = speakingLineIdx === idx;
              const parts = line.templateZh.split('___');

              return (
                <div key={idx} className={`flex ${isA ? 'justify-start' : 'justify-end'}`}>
                  <div
                    className={`max-w-[94%] sm:max-w-[82%] rounded-2xl p-3.5 border-2 transition ${
                      isSpeaking
                        ? 'ring-2 ring-[#C83E2B] border-[#C83E2B] bg-amber-50/60'
                        : isA
                          ? 'bg-[#FAF7F2] border-[#EDE5D8]'
                          : 'bg-emerald-50/50 border-emerald-200/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <span className={`text-[11px] font-extrabold ${isA ? 'text-[#C83E2B]' : 'text-[#1F6F5B]'}`}>
                        {line.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakChinese(line.fullZh, 0.84, isA ? 'xiaoxiao' : 'yunxi')}
                        className="p-1 rounded-lg hover:bg-white text-[#78716C] hover:text-[#C83E2B] cursor-pointer"
                        title="Nghe câu này"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="font-serif-cn text-base sm:text-lg font-bold text-[#1C1917] leading-relaxed">
                      {line.blank ? (
                        <>
                          {parts[0]}
                          <span
                            className={`inline-block mx-1 px-2 py-0.5 rounded-lg border-2 ${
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
                    {showVi && <div className="text-xs text-[#57534E] mt-0.5">{line.vi}</div>}

                    {line.blank && !solved && (
                      <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2 border-t border-[#E7DDD0]/70">
                        {line.blank.options.map((opt) => {
                          const isWrong = wrongFlash === `${blankKey}-${opt}`;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handlePickOption(blankKey, opt, line.blank!.answer, line.fullZh)}
                              className={`px-3 py-1 rounded-xl font-serif-cn text-base font-bold border transition cursor-pointer ${
                                isWrong
                                  ? 'bg-red-500 text-white border-red-500 animate-shake'
                                  : 'bg-white hover:bg-[#1C1917] hover:text-white border-[#D6CEC2] text-[#1C1917]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {line.blank && solved && (
                      <div className="mt-2 text-[11px] font-medium text-[#1F6F5B] bg-white/80 px-2.5 py-1 rounded-lg border border-emerald-200">
                        ✓ {line.blank.explanation}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {allSolved && (
            <div className="p-3.5 rounded-2xl bg-[#1F6F5B]/12 border border-[#1F6F5B]/30 text-[#1F6F5B] flex flex-wrap items-center justify-between gap-2 animate-pop">
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold">
                <CheckCircle2 className="w-4 h-4" /> Hoàn thành hội thoại (+30 XP)!
              </div>
              <button
                type="button"
                onClick={handlePlayAll}
                className="px-3 py-1.5 rounded-xl bg-[#1F6F5B] text-white text-xs font-bold cursor-pointer"
              >
                Nghe lại cả bài
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
