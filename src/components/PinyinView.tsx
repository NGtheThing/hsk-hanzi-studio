import React, { useMemo, useRef, useState } from 'react';
import {
  Volume2,
  Mic,
  MicOff,
  FastForward,
  CheckCircle2,
  Sparkles,
  BookOpen,
  RotateCcw,
  Snail,
  Layers,
  Award,
} from 'lucide-react';
import {
  INITIALS,
  FINALS,
  WHOLE_SYLLABLES,
  SYLLABLE_FAMILIES,
  COMPOUND_DRILLS,
  PinyinUnit,
  SyllableCell,
} from '../data/pinyin';
import { HSK30_WORDS, HskWord } from '../data/hskWords';
import { speakChinese, playSfx, VOICE_OPTIONS, VoiceId, getVoicePreference, setVoicePreference } from '../utils/audio';
import { TONE_META } from '../utils/tones';
import { UserProgress } from '../utils/storage';
import { shuffleArray } from '../utils/exerciseHelpers';
import { ExerciseDisplayToggles } from './ExerciseDisplayToggles';

interface PinyinViewProps {
  progress: UserProgress;
  showVi: boolean;
  onToggleVi: () => void;
  onSkipBasics: (skipped: boolean) => void;
  onCompleteBasics: () => void;
  onCompleteCompoundDrill: (drillId: string) => void;
  onInspectWord?: (word: HskWord) => void;
}

interface SpeechRecLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

function createSpeechRecognition(): SpeechRecLike | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecLike;
    webkitSpeechRecognition?: new () => SpeechRecLike;
  };
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Ctor) return null;
  const rec = new Ctor();
  rec.lang = 'zh-CN';
  rec.interimResults = false;
  rec.maxAlternatives = 3;
  return rec;
}

export const PinyinView: React.FC<PinyinViewProps> = ({
  progress,
  showVi,
  onToggleVi,
  onSkipBasics,
  onCompleteBasics,
  onCompleteCompoundDrill,
  onInspectWord,
}) => {
  const [stage, setStage] = useState<'singles' | 'matrix' | 'compounds'>(
    progress.skippedPinyinBasics ? 'compounds' : 'singles'
  );
  const [singleTab, setSingleTab] = useState<'initials' | 'finals' | 'whole'>('initials');
  const [voice, setVoice] = useState<VoiceId>(() => getVoicePreference());
  const [selectedUnit, setSelectedUnit] = useState<PinyinUnit>(INITIALS[0]);
  const [selectedCell, setSelectedCell] = useState<SyllableCell | null>(SYLLABLE_FAMILIES[1].syllables[0]);
  const [matrixTone, setMatrixTone] = useState<1 | 2 | 3 | 4>(1);
  const [matrixFamilyIdx, setMatrixFamilyIdx] = useState(0);

  // Compound drill state
  const [activeDrillId, setActiveDrillId] = useState(COMPOUND_DRILLS[0].id);
  const [drillMode, setDrillMode] = useState<'listen-speak' | 'quiz'>('listen-speak');
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [quizSeed, setQuizSeed] = useState(() => Math.random());

  // Mic recognition
  const [listeningTarget, setListeningTarget] = useState<string | null>(null);
  const [micResult, setMicResult] = useState<{ target: string; heard: string; ok: boolean } | null>(null);
  const [micSupported] = useState(() => createSpeechRecognition() !== null);
  const recRef = useRef<SpeechRecLike | null>(null);

  const activeDrill = useMemo(
    () => COMPOUND_DRILLS.find((d) => d.id === activeDrillId) || COMPOUND_DRILLS[0],
    [activeDrillId]
  );

  // Map plain single-syllable pinyin -> unique official HSK 3.0 single-char words
  const wordsByPlain = useMemo(() => {
    const map: Record<string, HskWord[]> = {};
    for (const w of HSK30_WORDS) {
      if (w.hanzi.length !== 1) continue;
      const k = w.pinyinPlain.replace(/v/g, 'ü');
      if (!map[k]) map[k] = [];
      if (map[k].length < 8 && !map[k].some((x) => x.hanzi === w.hanzi)) {
        map[k].push(w);
      }
    }
    return map;
  }, []);

  const activeSingleList = useMemo(() => {
    if (singleTab === 'initials') return INITIALS;
    if (singleTab === 'finals') return FINALS;
    return WHOLE_SYLLABLES;
  }, [singleTab]);

  const quizOptions = useMemo(() => {
    const w = activeDrill.words[quizIdx];
    if (!w) return [];
    return shuffleArray([w.py, ...w.distractors]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeDrill.id, quizIdx, quizSeed]);

  const startMicCheck = (targetZh: string) => {
    if (!micSupported) return;
    if (listeningTarget === targetZh) {
      recRef.current?.stop();
      setListeningTarget(null);
      return;
    }
    const rec = createSpeechRecognition();
    if (!rec) return;
    recRef.current = rec;
    setListeningTarget(targetZh);
    setMicResult(null);

    rec.onresult = (e) => {
      const alts: string[] = [];
      const firstResult = e.results[0];
      for (let i = 0; i < firstResult.length; i++) {
        alts.push(firstResult[i].transcript.replace(/[。，！？\s]/g, ''));
      }
      const bestHeard = alts[0] || '';
      const matched = alts.some((t) => t.includes(targetZh) || (targetZh.includes(t) && t.length > 0));
      setMicResult({ target: targetZh, heard: bestHeard, ok: matched });
      playSfx(matched ? 'correct' : 'wrong', progress.soundEnabled);
    };
    rec.onerror = () => setListeningTarget(null);
    rec.onend = () => setListeningTarget(null);
    try {
      rec.start();
    } catch {
      setListeningTarget(null);
    }
  };

  const handleSelectUnit = (u: PinyinUnit) => {
    setSelectedUnit(u);
    speakChinese(u.speakChar, 0.72);
  };

  const handlePickQuiz = (py: string) => {
    if (quizPicked !== null) return;
    const w = activeDrill.words[quizIdx];
    setQuizPicked(py);
    const ok = py === w.py;
    const nextCorrect = ok ? quizCorrectCount + 1 : quizCorrectCount;
    if (ok) {
      setQuizCorrectCount(nextCorrect);
      playSfx('correct', progress.soundEnabled);
    } else {
      playSfx('wrong', progress.soundEnabled);
    }

    setTimeout(() => {
      if (quizIdx + 1 >= activeDrill.words.length) {
        setQuizDone(true);
        if (nextCorrect >= Math.ceil(activeDrill.words.length * 0.65)) {
          onCompleteCompoundDrill(activeDrill.id);
          playSfx('complete', progress.soundEnabled);
        }
      } else {
        setQuizIdx((i) => i + 1);
        setQuizPicked(null);
        speakChinese(activeDrill.words[quizIdx + 1].zh, 0.8);
      }
    }, 900);
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Compact Header & Controls */}
      <div className="bg-white rounded-3xl p-4 border border-[#EDE5D8] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <Mic className="w-5 h-5 text-[#1F6F5B]" />
            <h1 className="text-base sm:text-lg font-extrabold text-[#1C1917]">Phát âm Pinyin</h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {VOICE_OPTIONS.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setVoice(v.id);
                  setVoicePreference(v.id);
                  speakChinese('你好！', 0.88, v.id);
                }}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
                  voice === v.id
                    ? 'bg-[#1C1917] text-white border-[#1C1917]'
                    : 'bg-[#FAF7F2] text-[#57534E] border-[#E7DDD0]'
                }`}
              >
                {v.shortLabel}
              </button>
            ))}

            {stage !== 'compounds' ? (
              <button
                type="button"
                onClick={() => {
                  onSkipBasics(true);
                  setStage('compounds');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#C83E2B]/10 hover:bg-[#C83E2B]/15 text-[11px] font-bold text-[#C83E2B] cursor-pointer"
              >
                <FastForward className="w-3.5 h-3.5" /> Bỏ qua
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onSkipBasics(false);
                  setStage('singles');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-[11px] font-semibold text-[#57534E] cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" /> Âm đơn
              </button>
            )}
          </div>
        </div>

        {/* 3 Stage Tabs */}
        <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#F3EDE3]">
          <button
            type="button"
            onClick={() => setStage('singles')}
            className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              stage === 'singles' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
            }`}
          >
            1. Âm đơn (63)
          </button>
          <button
            type="button"
            onClick={() => setStage('matrix')}
            className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              stage === 'matrix' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
            }`}
          >
            2. Bảng ghép vần
          </button>
          <button
            type="button"
            onClick={() => setStage('compounds')}
            className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              stage === 'compounds' ? 'bg-white text-[#1F6F5B] shadow-xs' : 'text-[#57534E]'
            }`}
          >
            3. Chữ ghép ({progress.pinyinCompoundDone.length}/{COMPOUND_DRILLS.length})
          </button>
        </div>
      </div>

      {/* ==================== STAGE 1: SINGLE SOUNDS (TABBED, NO STACKED REPETITION) ==================== */}
      {stage === 'singles' && (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          <section className="bg-white rounded-3xl p-4 border border-[#EDE5D8] space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex p-1 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0]">
                {[
                  { id: 'initials' as const, label: `Thanh mẫu (${INITIALS.length})`, first: INITIALS[0] },
                  { id: 'finals' as const, label: `Vận mẫu (${FINALS.length})`, first: FINALS[0] },
                  { id: 'whole' as const, label: `Đọc liền (${WHOLE_SYLLABLES.length})`, first: WHOLE_SYLLABLES[0] },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setSingleTab(t.id);
                      setSelectedUnit(t.first);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                      singleTab === t.id ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-[#78716C]">Chạm từng ô để nghe</span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {activeSingleList.map((u) => {
                const active = selectedUnit.symbol === u.symbol && selectedUnit.group === u.group;
                const activeBg =
                  singleTab === 'initials'
                    ? 'bg-[#C83E2B] border-[#C83E2B]'
                    : singleTab === 'finals'
                      ? 'bg-[#1F6F5B] border-[#1F6F5B]'
                      : 'bg-[#C98A1C] border-[#C98A1C]';
                return (
                  <button
                    key={u.symbol}
                    type="button"
                    onClick={() => handleSelectUnit(u)}
                    className={`py-3 px-2 rounded-2xl border-2 flex flex-col items-center justify-center transition cursor-pointer ${
                      active
                        ? `${activeBg} text-white shadow-sm scale-[1.03]`
                        : 'bg-[#FAF7F2] hover:bg-[#F3EDE3] border-[#EDE5D8] text-[#1C1917]'
                    }`}
                  >
                    <span className="text-xl font-extrabold leading-none">{u.symbol}</span>
                    <span className={`text-[10px] mt-1 font-medium ${active ? 'text-white/80' : 'text-[#78716C]'}`}>
                      {u.speakChar}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Compact Inspector */}
          <aside className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] space-y-3.5 lg:sticky lg:top-20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#C83E2B]">{selectedUnit.group}</span>
              <span className="font-hanzi text-2xl text-[#57534E]">{selectedUnit.speakChar}</span>
            </div>

            <div className="text-center py-3 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8]">
              <div className="text-5xl font-black text-[#1C1917]">{selectedUnit.symbol}</div>
              <div className="text-xs font-bold text-[#C83E2B] mt-1.5">Đọc như: {selectedUnit.readAs}</div>
            </div>

            <p className="p-3 rounded-2xl bg-amber-50/75 border border-amber-200/70 text-xs text-amber-950 leading-relaxed">
              {selectedUnit.tip}
            </p>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => speakChinese(selectedUnit.speakChar, 0.78)}
                className="py-2 rounded-xl bg-[#C83E2B] hover:bg-[#B23422] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" /> Nghe chuẩn
              </button>
              <button
                type="button"
                onClick={() => speakChinese(selectedUnit.speakChar, 0.48)}
                className="py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#E7DDD0] text-[#1C1917] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Snail className="w-4 h-4 text-[#1F6F5B]" /> Chậm
              </button>
            </div>

            {selectedUnit.tones && (
              <div className="grid grid-cols-4 gap-1.5">
                {selectedUnit.tones.map((t, idx) => {
                  const meta = TONE_META[(idx + 1) as 1 | 2 | 3 | 4];
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => speakChinese(t.zh, 0.72)}
                      className={`py-2 px-1 rounded-xl border text-center cursor-pointer ${meta.bgClass} ${meta.borderClass}`}
                    >
                      <div className={`text-sm font-extrabold ${meta.textClass}`}>{t.py}</div>
                      <div className="text-[10px] text-[#57534E] font-hanzi">{t.zh}</div>
                    </button>
                  );
                })}
              </div>
            )}

            {micSupported && (
              <div className="space-y-2 pt-1 border-t border-[#F3EDE3]">
                <button
                  type="button"
                  onClick={() => startMicCheck(selectedUnit.speakChar)}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                    listeningTarget === selectedUnit.speakChar
                      ? 'bg-red-600 text-white animate-pulse'
                      : 'bg-[#1F6F5B] hover:bg-[#175746] text-white'
                  }`}
                >
                  {listeningTarget === selectedUnit.speakChar ? (
                    <>
                      <MicOff className="w-4 h-4" /> Đang nghe "{selectedUnit.symbol}"...
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" /> Đọc thử qua Micro
                    </>
                  )}
                </button>
                {micResult && micResult.target === selectedUnit.speakChar && (
                  <div
                    className={`p-2 rounded-xl text-xs font-bold text-center ${
                      micResult.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-900'
                    }`}
                  >
                    {micResult.ok ? `✓ Chuẩn ("${micResult.heard}")` : `Nghe thành "${micResult.heard || '...'}" — thử lại`}
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onCompleteBasics();
                setStage('compounds');
              }}
              className="w-full py-2 rounded-xl bg-[#1C1917] hover:bg-[#332E2A] text-white text-xs font-bold cursor-pointer"
            >
              Xong âm đơn → Luyện chữ ghép →
            </button>
          </aside>
        </div>
      )}

      {/* ==================== STAGE 2: FULL SYLLABLE MATRIX ==================== */}
      {stage === 'matrix' && (
        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#57534E]">Chọn thanh mẫu & thanh điệu, chạm ô để nghe</span>
            <div className="inline-flex p-0.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] gap-0.5">
              {([1, 2, 3, 4] as const).map((t) => {
                const meta = TONE_META[t];
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setMatrixTone(t)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${
                      matrixTone === t ? 'bg-[#1C1917] text-white' : `${meta.textClass} hover:bg-white`
                    }`}
                  >
                    T{t} {meta.symbol}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {SYLLABLE_FAMILIES.map((fam, idx) => (
              <button
                key={fam.initial}
                type="button"
                onClick={() => {
                  setMatrixFamilyIdx(idx);
                  setSelectedCell(fam.syllables[0]);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 cursor-pointer ${
                  matrixFamilyIdx === idx
                    ? 'bg-[#C83E2B] text-white'
                    : 'bg-[#FAF7F2] text-[#57534E] hover:bg-[#F3EDE3]'
                }`}
              >
                {fam.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
            {SYLLABLE_FAMILIES[matrixFamilyIdx].syllables.map((cell) => {
              const spokenChar = cell.chars[matrixTone - 1];
              const active = selectedCell?.py === cell.py;
              return (
                <button
                  key={cell.py}
                  type="button"
                  onClick={() => {
                    setSelectedCell(cell);
                    speakChinese(spokenChar, 0.78);
                  }}
                  className={`p-2.5 rounded-2xl border-2 text-center transition cursor-pointer ${
                    active
                      ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                      : 'bg-[#FAF7F2] hover:bg-[#F3EDE3] border-[#EDE5D8] text-[#1C1917]'
                  }`}
                >
                  <div className="text-base font-extrabold leading-tight">{cell.py}</div>
                  <div className={`font-hanzi text-xl mt-0.5 ${active ? 'text-amber-200' : 'text-[#57534E]'}`}>
                    {spokenChar}
                  </div>
                </button>
              );
            })}
          </div>

          {selectedCell && (
            <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {([1, 2, 3, 4] as const).map((t) => {
                  const ch = selectedCell.chars[t - 1];
                  const meta = TONE_META[t];
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => speakChinese(ch, 0.72)}
                      className="p-2.5 rounded-xl bg-white border border-[#E7DDD0] hover:border-[#C83E2B] flex items-center justify-between cursor-pointer"
                    >
                      <div className="text-left">
                        <div className={`text-[11px] font-extrabold ${meta.textClass}`}>T{t} {meta.symbol}</div>
                        <div className="text-xs font-bold text-[#1C1917]">{selectedCell.py}{t}</div>
                      </div>
                      <span className="font-hanzi text-2xl text-[#1C1917]">{ch}</span>
                    </button>
                  );
                })}
              </div>

              {(wordsByPlain[selectedCell.py] || []).length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#E7DDD0]">
                  <span className="text-[11px] font-bold text-[#78716C] mr-1">HSK 3.0:</span>
                  {(wordsByPlain[selectedCell.py] || []).map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => {
                        speakChinese(w.hanzi, 0.8);
                        onInspectWord?.(w);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-[#E7DDD0] text-xs cursor-pointer hover:border-[#C83E2B]"
                    >
                      <strong className="font-hanzi text-base text-[#1C1917]">{w.hanzi}</strong>
                      <span className={`font-bold ${TONE_META[w.tone].textClass}`}>{w.pinyin}</span>
                      <span className="text-[#78716C]">{w.meaning.split(',')[0]}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== STAGE 3: COMPOUND SYLLABLE DRILLS ==================== */}
      {stage === 'compounds' && (
        <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-4 items-start">
          <aside className="bg-white rounded-3xl border border-[#EDE5D8] p-2.5 space-y-1">
            {COMPOUND_DRILLS.map((d, i) => {
              const done = progress.pinyinCompoundDone.includes(d.id);
              const active = d.id === activeDrill.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setActiveDrillId(d.id);
                    setQuizIdx(0);
                    setQuizPicked(null);
                    setQuizCorrectCount(0);
                    setQuizDone(false);
                    setMicResult(null);
                  }}
                  className={`w-full text-left p-2.5 rounded-2xl border transition cursor-pointer flex items-center gap-2.5 ${
                    active ? 'bg-[#1F6F5B]/10 border-[#1F6F5B]/40' : 'border-transparent hover:bg-[#FAF7F2]'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                      done ? 'bg-[#1F6F5B] text-white' : active ? 'bg-[#C83E2B] text-white' : 'bg-[#F3EDE3] text-[#57534E]'
                    }`}
                  >
                    {done ? '✓' : i + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#1C1917] truncate">{d.title}</div>
                    <div className="text-[10px] font-semibold text-[#78716C]">{d.badge}</div>
                  </div>
                </button>
              );
            })}
          </aside>

          <section className="bg-white rounded-3xl border border-[#EDE5D8] p-4 sm:p-5 space-y-4 animate-pop">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F3EDE3]">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base sm:text-lg font-extrabold text-[#1C1917]">{activeDrill.title}</h2>
                  {progress.pinyinCompoundDone.includes(activeDrill.id) && (
                    <Award className="w-4 h-4 text-[#1F6F5B]" />
                  )}
                </div>
                <p className="text-xs text-[#78716C]">{activeDrill.tip}</p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <ExerciseDisplayToggles
                  hidePinyinToggle
                  showPinyin={false}
                  showVi={showVi}
                  onToggleVi={onToggleVi}
                />
                <div className="inline-flex p-1 rounded-xl bg-[#F3EDE3]">
                  <button
                    type="button"
                    onClick={() => setDrillMode('listen-speak')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      drillMode === 'listen-speak' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5 inline mr-1" /> Luyện đọc
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDrillMode('quiz');
                      setQuizIdx(0);
                      setQuizPicked(null);
                      setQuizCorrectCount(0);
                      setQuizDone(false);
                      setQuizSeed(Math.random());
                      speakChinese(activeDrill.words[0].zh, 0.8);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      drillMode === 'quiz' ? 'bg-white text-[#1F6F5B] shadow-xs' : 'text-[#57534E]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 inline mr-1" /> Kiểm tra
                  </button>
                </div>
              </div>
            </div>

            {drillMode === 'listen-speak' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeDrill.words.map((w) => {
                  const isListening = listeningTarget === w.zh;
                  const resultForThis = micResult?.target === w.zh ? micResult : null;
                  return (
                    <div
                      key={w.zh}
                      className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="font-hanzi text-2xl sm:text-3xl font-bold text-[#1C1917]">{w.zh}</span>
                            <span className="text-sm font-extrabold text-[#C83E2B]">{w.py}</span>
                          </div>
                          {showVi && <div className="text-xs text-[#57534E]">{w.vi}</div>}
                          {w.ruleNote && (
                            <div className="text-[11px] font-bold text-[#1F6F5B] mt-0.5">{w.ruleNote}</div>
                          )}
                        </div>
                        <div className="flex gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => speakChinese(w.zh, 0.82)}
                            className="p-2 rounded-xl bg-white border border-[#E7DDD0] hover:border-[#C83E2B] text-[#C83E2B] cursor-pointer"
                            title="Nghe"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => speakChinese(w.zh, 0.5)}
                            className="p-2 rounded-xl bg-white border border-[#E7DDD0] hover:border-[#1F6F5B] text-[#1F6F5B] cursor-pointer"
                            title="Chậm"
                          >
                            <Snail className="w-4 h-4" />
                          </button>
                          {micSupported && (
                            <button
                              type="button"
                              onClick={() => startMicCheck(w.zh)}
                              className={`p-2 rounded-xl border cursor-pointer ${
                                isListening
                                  ? 'bg-red-600 text-white border-red-600 animate-pulse'
                                  : 'bg-white border-[#E7DDD0] text-[#1C1917] hover:border-[#1F6F5B]'
                              }`}
                              title="Đọc qua Micro"
                            >
                              <Mic className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      {resultForThis && (
                        <div
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-lg text-center ${
                            resultForThis.ok ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {resultForThis.ok ? `✓ Chuẩn (${resultForThis.heard})` : `Nghe "${resultForThis.heard || '...'}" — thử lại`}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : quizDone ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#1F6F5B] mx-auto" />
                <h3 className="text-lg font-extrabold text-[#1C1917]">
                  Đúng {quizCorrectCount} / {activeDrill.words.length} câu
                </h3>
                <div className="flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizIdx(0);
                      setQuizPicked(null);
                      setQuizCorrectCount(0);
                      setQuizDone(false);
                      setQuizSeed(Math.random());
                      speakChinese(activeDrill.words[0].zh, 0.8);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Làm lại
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrillMode('listen-speak')}
                    className="px-4 py-2 rounded-xl bg-[#F3EDE3] text-xs font-bold text-[#1C1917] cursor-pointer"
                  >
                    Xem danh sách
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4 max-w-md mx-auto">
                <div className="text-center text-xs font-bold text-[#78716C]">
                  Câu {quizIdx + 1}/{activeDrill.words.length} · Chọn Pinyin đúng
                </div>
                <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] text-center space-y-2.5">
                  <div className="font-hanzi text-5xl text-[#1C1917]">{activeDrill.words[quizIdx].zh}</div>
                  {showVi && <div className="text-xs font-semibold text-[#57534E]">{activeDrill.words[quizIdx].vi}</div>}
                  <div className="flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => speakChinese(activeDrill.words[quizIdx].zh, 0.8)}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#C83E2B] text-white text-xs font-bold cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" /> Nghe
                    </button>
                    <button
                      type="button"
                      onClick={() => speakChinese(activeDrill.words[quizIdx].zh, 0.52)}
                      className="px-3 py-1.5 rounded-xl bg-white border border-[#E7DDD0] text-xs font-bold text-[#57534E] cursor-pointer"
                    >
                      Chậm
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {quizOptions.map((opt) => {
                    const targetPy = activeDrill.words[quizIdx].py;
                    const isRight = quizPicked !== null && opt === targetPy;
                    const isWrong = quizPicked === opt && opt !== targetPy;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handlePickQuiz(opt)}
                        className={`py-3 px-3 rounded-2xl border-2 text-sm font-extrabold transition cursor-pointer ${
                          isRight
                            ? 'bg-[#1F6F5B] text-white border-[#1F6F5B]'
                            : isWrong
                              ? 'bg-[#C83E2B] text-white border-[#C83E2B] animate-shake'
                              : 'bg-white hover:bg-[#FAF7F2] border-[#E7DDD0] text-[#1C1917]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
