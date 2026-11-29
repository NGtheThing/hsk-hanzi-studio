import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, Square, CheckCircle2, RotateCcw, Award, Play } from 'lucide-react';
import { CLOZE_DIALOGUES, ClozeDialogue } from '../data/dialogues';
import { speakChinese, speakChineseSequence, stopSpeaking, playSfx } from '../utils/audio';
import { shuffleArray, zhToPinyin } from '../utils/exerciseHelpers';
import { ExerciseDisplayToggles } from './ExerciseDisplayToggles';

interface DialogueViewProps {
  completedIds: string[];
  soundEnabled: boolean;
  showPinyin: boolean;
  showVi: boolean;
  onTogglePinyin: () => void;
  onToggleVi: () => void;
  onCompleteDialogue: (id: string) => void;
}

export const DialogueView: React.FC<DialogueViewProps> = ({
  completedIds,
  soundEnabled,
  showPinyin,
  showVi,
  onTogglePinyin,
  onToggleVi,
  onCompleteDialogue,
}) => {
  const [levelFilter, setLevelFilter] = useState<0 | 1 | 2 | 3>(0);
  const [activeId, setActiveId] = useState(CLOZE_DIALOGUES[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [speakingLineIdx, setSpeakingLineIdx] = useState(-1);
  // Fresh random seed per mount, dialogue switch, or reset -> options are ALWAYS randomly ordered!
  const [shuffleSeed, setShuffleSeed] = useState(() => Math.random());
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

  // Randomly shuffle options for every blank in the active dialogue on every load/switch/reset
  const shuffledOptionsMap = useMemo(() => {
    const map: Record<string, string[]> = {};
    for (const line of active.lines) {
      if (line.blank) {
        map[`${active.id}-${line.blank.id}`] = shuffleArray(line.blank.options);
      }
    }
    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active.id, shuffleSeed]);

  const totalBlanks = active.lines.filter((l) => l.blank).length;
  const solvedBlanks = active.lines.filter(
    (l) => l.blank && answers[`${active.id}-${l.blank.id}`] === l.blank.answer
  ).length;
  const allSolved = totalBlanks > 0 && solvedBlanks === totalBlanks;

  const handleSelectDialogue = (id: string) => {
    stopSeqRef.current?.();
    setSpeakingLineIdx(-1);
    setActiveId(id);
    setShuffleSeed(Math.random());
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
    setShuffleSeed(Math.random());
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
          Xong {completedIds.length}/{CLOZE_DIALOGUES.length} · Chọn từ điền vào chỗ trống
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

              <ExerciseDisplayToggles
                showPinyin={showPinyin}
                showVi={showVi}
                onTogglePinyin={onTogglePinyin}
                onToggleVi={onToggleVi}
              />

              <button
                type="button"
                onClick={handleReset}
                className="p-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-[#57534E] hover:text-[#C83E2B] cursor-pointer"
                title="Làm lại & xáo trộn đáp án"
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
              const zhParts = line.templateZh.split('___');
              const pyParts = line.blank && line.templatePy ? line.templatePy.split('___') : null;
              const options = line.blank ? shuffledOptionsMap[blankKey] || line.blank.options : [];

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

                    {/* Hanzi line with exact inline blank */}
                    <div className="font-serif-cn text-base sm:text-lg font-bold text-[#1C1917] leading-relaxed">
                      {line.blank ? (
                        <>
                          {zhParts[0]}
                          <span
                            className={`inline-block mx-1 px-2 py-0.5 rounded-lg border-2 transition ${
                              solved
                                ? 'bg-[#1F6F5B] text-white border-[#1F6F5B]'
                                : 'bg-white text-[#C83E2B] border-dashed border-[#C83E2B]'
                            }`}
                          >
                            {solved ? line.blank.answer : '____'}
                          </span>
                          {zhParts[1]}
                        </>
                      ) : (
                        line.fullZh
                      )}
                    </div>

                    {/* Pinyin line — blank sits at the EXACT matching slot! */}
                    {showPinyin && (
                      <div className="text-xs font-medium text-[#C83E2B] mt-1 leading-relaxed">
                        {pyParts && pyParts.length === 2 ? (
                          <>
                            {pyParts[0]}
                            <span
                              className={`inline-block mx-0.5 px-1.5 rounded font-extrabold ${
                                solved
                                  ? 'bg-[#1F6F5B]/15 text-[#1F6F5B]'
                                  : 'bg-white text-[#C83E2B] border border-dashed border-[#C83E2B]/60'
                              }`}
                            >
                              {solved ? line.answerPy || zhToPinyin(line.blank!.answer) : '___'}
                            </span>
                            {pyParts[1]}
                          </>
                        ) : (
                          line.py
                        )}
                      </div>
                    )}

                    {showVi && <div className="text-xs text-[#57534E] mt-0.5">{line.vi}</div>}

                    {/* Randomly shuffled options for unsolved blank */}
                    {line.blank && !solved && (
                      <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2 border-t border-[#E7DDD0]/70">
                        {options.map((opt) => {
                          const isWrong = wrongFlash === `${blankKey}-${opt}`;
                          const optPy = showPinyin ? zhToPinyin(opt) : '';
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handlePickOption(blankKey, opt, line.blank!.answer, line.fullZh)}
                              className={`px-3 py-1.5 rounded-xl border transition cursor-pointer flex flex-col items-center leading-tight ${
                                isWrong
                                  ? 'bg-red-500 text-white border-red-500 animate-shake'
                                  : 'bg-white hover:bg-[#1C1917] hover:text-white border-[#D6CEC2] text-[#1C1917] group'
                              }`}
                            >
                              <span className="font-serif-cn text-base font-bold">{opt}</span>
                              {optPy && (
                                <span
                                  className={`text-[10px] font-semibold ${
                                    isWrong ? 'text-white/90' : 'text-[#C83E2B] group-hover:text-amber-200'
                                  }`}
                                >
                                  {optPy}
                                </span>
                              )}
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
