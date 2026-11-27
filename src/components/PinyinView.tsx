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
import { VOCAB_DATA } from '../data/vocab';
import { speakChinese, playSfx, VOICE_OPTIONS, VoiceId, getVoicePreference, setVoicePreference } from '../utils/audio';
import { TONE_META } from '../utils/tones';
import { UserProgress } from '../utils/storage';

interface PinyinViewProps {
  progress: UserProgress;
  onSkipBasics: (skipped: boolean) => void;
  onCompleteBasics: () => void;
  onCompleteCompoundDrill: (drillId: string) => void;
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
  onSkipBasics,
  onCompleteBasics,
  onCompleteCompoundDrill,
}) => {
  // Automatically start at Step 2 (Compound words) if user previously skipped basics!
  const [stage, setStage] = useState<'singles' | 'matrix' | 'compounds'>(
    progress.skippedPinyinBasics ? 'compounds' : 'singles'
  );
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

  // Mobile Speech Recognition (Mic) state
  const [listeningTarget, setListeningTarget] = useState<string | null>(null);
  const [micResult, setMicResult] = useState<{ target: string; heard: string; ok: boolean } | null>(null);
  const [micSupported] = useState(() => createSpeechRecognition() !== null);
  const recRef = useRef<SpeechRecLike | null>(null);

  const activeDrill = useMemo(
    () => COMPOUND_DRILLS.find((d) => d.id === activeDrillId) || COMPOUND_DRILLS[0],
    [activeDrillId]
  );

  // Map plain pinyin -> matching vocab chars from our 525 deck
  const vocabByPlain = useMemo(() => {
    const map: Record<string, typeof VOCAB_DATA> = {};
    for (const v of VOCAB_DATA) {
      const k = v.pinyinPlain.replace(/v/g, 'ü');
      if (!map[k]) map[k] = [];
      map[k].push(v);
    }
    return map;
  }, []);

  const quizOptions = useMemo(() => {
    const w = activeDrill.words[quizIdx];
    if (!w) return [];
    const arr = [w.py, ...w.distractors];
    // deterministic shuffle per word index
    return arr.sort((a, b) => a.localeCompare(b));
  }, [activeDrill, quizIdx]);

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
      const matched = alts.some((t) => t.includes(targetZh) || targetZh.includes(t) && t.length > 0);
      setMicResult({ target: targetZh, heard: bestHeard, ok: matched });
      playSfx(matched ? 'correct' : 'wrong', progress.soundEnabled);
    };
    rec.onerror = () => {
      setListeningTarget(null);
    };
    rec.onend = () => {
      setListeningTarget(null);
    };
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
    }, 950);
  };

  return (
    <div className="space-y-5 pb-8">
      {/* Top Banner with Skip Option */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] shadow-2xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1F6F5B]/10 text-[#1F6F5B] text-[11px] font-extrabold mb-1">
              <Mic className="w-3.5 h-3.5" /> Tối ưu cho Mobile & Người mới bắt đầu
            </div>
            <h1 className="text-lg sm:text-xl font-extrabold text-[#1C1917]">
              Học viện Phát âm Pinyin — Từ Âm đơn đến Từ ghép
            </h1>
            <p className="text-xs text-[#78716C] mt-0.5">
              Bấm trực tiếp từng ô để nghe chuẩn Bắc Kinh, xem mẹo đặt lưỡi tiếng Việt & bấm Micro để luyện nói.
            </p>
          </div>

          {/* Skip basics button for experienced learners */}
          {stage !== 'compounds' ? (
            <button
              type="button"
              onClick={() => {
                onSkipBasics(true);
                setStage('compounds');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#D6CEC2] text-xs font-bold text-[#1C1917] transition cursor-pointer shrink-0"
            >
              <FastForward className="w-3.5 h-3.5 text-[#C83E2B]" />
              Đã học qua — Bỏ qua vào ghép âm
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onSkipBasics(false);
                setStage('singles');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#E7DDD0] text-xs font-semibold text-[#57534E] cursor-pointer shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Xem lại bảng âm đơn cơ bản
            </button>
          )}
        </div>

        {/* Voice Picker Strip (Real Microsoft Neural Mandarin Voices) */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F3EDE3]">
          <span className="text-xs font-bold text-[#57534E] inline-flex items-center gap-1.5">
            <Volume2 className="w-4 h-4 text-[#C83E2B]" /> Giọng đọc Neural Bắc Kinh:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {VOICE_OPTIONS.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setVoice(v.id);
                  setVoicePreference(v.id);
                  speakChinese('你好，欢迎学习汉语！', 0.88, v.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  voice === v.id
                    ? 'bg-[#1C1917] text-white border-[#1C1917]'
                    : 'bg-[#FAF7F2] text-[#57534E] border-[#E7DDD0] hover:border-[#C83E2B]/50'
                }`}
              >
                {v.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Stage Tabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#F3EDE3]">
          <button
            type="button"
            onClick={() => setStage('singles')}
            className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
              stage === 'singles' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
            }`}
          >
            <span>1. Âm đơn (63 âm)</span>
          </button>
          <button
            type="button"
            onClick={() => setStage('matrix')}
            className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
              stage === 'matrix' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
            }`}
          >
            <span>2. Bảng ghép vần</span>
          </button>
          <button
            type="button"
            onClick={() => setStage('compounds')}
            className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
              stage === 'compounds' ? 'bg-white text-[#1F6F5B] shadow-xs' : 'text-[#57534E]'
            }`}
          >
            <span>3. Luyện chữ ghép ({progress.pinyinCompoundDone.length}/{COMPOUND_DRILLS.length})</span>
          </button>
        </div>
      </div>

      {/* ==================== STAGE 1: 63 SINGLE PINYIN SOUNDS ==================== */}
      {stage === 'singles' && (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-5 items-start">
          <div className="space-y-5">
            {/* 23 Initials */}
            <section className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm sm:text-base font-extrabold text-[#1C1917]">
                  23 Thanh mẫu (Phụ âm đầu — 声母)
                </h2>
                <span className="text-[11px] text-[#78716C]">Chạm từng âm để nghe</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {INITIALS.map((u) => {
                  const active = selectedUnit.symbol === u.symbol && selectedUnit.group === u.group;
                  return (
                    <button
                      key={u.symbol}
                      type="button"
                      onClick={() => handleSelectUnit(u)}
                      className={`py-3 px-2 rounded-2xl border-2 flex flex-col items-center justify-center transition cursor-pointer ${
                        active
                          ? 'bg-[#C83E2B] text-white border-[#C83E2B] shadow-md scale-[1.03]'
                          : 'bg-[#FAF7F2] hover:bg-[#F3EDE3] border-[#EDE5D8] text-[#1C1917]'
                      }`}
                    >
                      <span className="text-xl sm:text-2xl font-extrabold leading-none">{u.symbol}</span>
                      <span className={`text-[10px] mt-1 font-medium ${active ? 'text-amber-200' : 'text-[#78716C]'}`}>
                        {u.speakChar}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 24 Finals */}
            <section className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm sm:text-base font-extrabold text-[#1C1917]">
                  24 Vận mẫu (Nguyên âm đơn, kép & mũi — 韵母)
                </h2>
                <span className="text-[11px] text-[#78716C]">Có sẵn 4 thanh điệu</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {FINALS.map((u) => {
                  const active = selectedUnit.symbol === u.symbol && selectedUnit.group === u.group;
                  return (
                    <button
                      key={u.symbol}
                      type="button"
                      onClick={() => handleSelectUnit(u)}
                      className={`py-3 px-2 rounded-2xl border-2 flex flex-col items-center justify-center transition cursor-pointer ${
                        active
                          ? 'bg-[#1F6F5B] text-white border-[#1F6F5B] shadow-md scale-[1.03]'
                          : 'bg-[#FAF7F2] hover:bg-[#F3EDE3] border-[#EDE5D8] text-[#1C1917]'
                      }`}
                    >
                      <span className="text-lg sm:text-xl font-extrabold leading-none">{u.symbol}</span>
                      <span className={`text-[10px] mt-1 font-medium ${active ? 'text-emerald-200' : 'text-[#78716C]'}`}>
                        {u.speakChar}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 16 Whole Syllables */}
            <section className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm sm:text-base font-extrabold text-[#1C1917]">
                  16 Âm tiết đọc liền đặc biệt (整体认读音节)
                </h2>
                <span className="text-[11px] text-[#78716C]">Đọc liền 1 hơi</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {WHOLE_SYLLABLES.map((u) => {
                  const active = selectedUnit.symbol === u.symbol && selectedUnit.group === u.group;
                  return (
                    <button
                      key={u.symbol}
                      type="button"
                      onClick={() => handleSelectUnit(u)}
                      className={`py-2.5 px-1.5 rounded-2xl border-2 flex flex-col items-center justify-center transition cursor-pointer ${
                        active
                          ? 'bg-[#C98A1C] text-white border-[#C98A1C] shadow-md'
                          : 'bg-[#FAF7F2] hover:bg-[#F3EDE3] border-[#EDE5D8] text-[#1C1917]'
                      }`}
                    >
                      <span className="text-base font-extrabold leading-none">{u.symbol}</span>
                      <span className={`text-[10px] mt-1 ${active ? 'text-amber-100' : 'text-[#78716C]'}`}>
                        {u.speakChar}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Sticky Inspector & Mobile Mic Card */}
          <aside className="bg-white rounded-3xl p-5 border-2 border-[#E7DDD0] shadow-sm space-y-4 lg:sticky lg:top-20">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FAF7F2] text-[#C83E2B] border border-[#EDE5D8]">
                {selectedUnit.group}
              </span>
              <span className="font-hanzi text-2xl text-[#57534E]">{selectedUnit.speakChar}</span>
            </div>

            <div className="text-center py-3 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8]">
              <div className="text-6xl font-black text-[#1C1917] tracking-tight">{selectedUnit.symbol}</div>
              <div className="text-sm font-bold text-[#C83E2B] mt-2">Đọc gần giống: {selectedUnit.readAs}</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-50/75 border border-amber-200/80 text-xs text-amber-950 leading-relaxed">
              <strong>Cách đặt lưỡi & khẩu hình:</strong> {selectedUnit.tip}
            </div>

            {/* Listen & Mic Practice buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => speakChinese(selectedUnit.speakChar, 0.78)}
                className="py-2.5 px-3 rounded-xl bg-[#C83E2B] hover:bg-[#B23422] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" /> Nghe chuẩn
              </button>
              <button
                type="button"
                onClick={() => speakChinese(selectedUnit.speakChar, 0.48)}
                className="py-2.5 px-3 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#E7DDD0] text-[#1C1917] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Snail className="w-4 h-4 text-[#1F6F5B]" /> Nghe chậm
              </button>
            </div>

            {/* 4-tone buttons if Final */}
            {selectedUnit.tones && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-[#78716C]">Bấm nghe đủ 4 thanh điệu:</div>
                <div className="grid grid-cols-4 gap-1.5">
                  {selectedUnit.tones.map((t, idx) => {
                    const toneNum = (idx + 1) as 1 | 2 | 3 | 4;
                    const meta = TONE_META[toneNum];
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => speakChinese(t.zh, 0.72)}
                        className={`py-2 px-1 rounded-xl border text-center cursor-pointer transition hover:scale-105 ${meta.bgClass} ${meta.borderClass}`}
                      >
                        <div className={`text-base font-extrabold ${meta.textClass}`}>{t.py}</div>
                        <div className="text-[10px] text-[#57534E] font-hanzi">{t.zh}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mic Pronunciation Test */}
            <div className="pt-2 border-t border-[#F3EDE3] space-y-2">
              {micSupported ? (
                <button
                  type="button"
                  onClick={() => startMicCheck(selectedUnit.speakChar)}
                  className={`w-full py-3 rounded-2xl font-bold text-xs inline-flex items-center justify-center gap-2 transition cursor-pointer ${
                    listeningTarget === selectedUnit.speakChar
                      ? 'bg-red-600 text-white animate-pulse'
                      : 'bg-[#1F6F5B] hover:bg-[#175746] text-white'
                  }`}
                >
                  {listeningTarget === selectedUnit.speakChar ? (
                    <>
                      <MicOff className="w-4 h-4" /> Đang nghe... hãy đọc "{selectedUnit.symbol}"
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" /> Bấm Micro luyện đọc theo
                    </>
                  )}
                </button>
              ) : (
                <div className="text-[11px] text-[#78716C] text-center">
                  Mở trên Chrome/Edge điện thoại để bật kiểm tra giọng nói bằng Micro.
                </div>
              )}

              {micResult && micResult.target === selectedUnit.speakChar && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-bold text-center animate-pop ${
                    micResult.ok ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-900 border border-amber-200'
                  }`}
                >
                  {micResult.ok
                    ? `Chuẩn rồi! Hệ thống nghe thấy "${micResult.heard}"`
                    : `Hệ thống nghe thấy "${micResult.heard || '...'}" — hãy nghe mẫu rồi đọc lại nhé!`}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onCompleteBasics();
                setStage('compounds');
              }}
              className="w-full py-2.5 rounded-xl bg-[#1C1917] hover:bg-[#332E2A] text-white text-xs font-bold transition cursor-pointer"
            >
              Đã nắm bảng âm đơn → Sang luyện chữ ghép →
            </button>
          </aside>
        </div>
      )}

      {/* ==================== STAGE 2: FULL SINGLE-SYLLABLE MATRIX ==================== */}
      {stage === 'matrix' && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold text-[#1C1917]">
                  Bảng phát âm đơn đầy đủ theo từng nhóm Thanh mẫu
                </h2>
                <p className="text-xs text-[#78716C]">
                  Chọn nhóm phụ âm và thanh điệu (1–4), chạm từng âm tiết đơn để nghe chuẩn & xem chữ Hán tương ứng.
                </p>
              </div>
              {/* Tone selector */}
              <div className="inline-flex p-1 rounded-2xl bg-[#FAF7F2] border border-[#E7DDD0] gap-1">
                {([1, 2, 3, 4] as const).map((t) => {
                  const meta = TONE_META[t];
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setMatrixTone(t)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                        matrixTone === t ? 'bg-[#1C1917] text-white' : `${meta.textClass} hover:bg-white`
                      }`}
                    >
                      Thanh {t} ({meta.symbol})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Family Pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {SYLLABLE_FAMILIES.map((fam, idx) => (
                <button
                  key={fam.initial}
                  type="button"
                  onClick={() => {
                    setMatrixFamilyIdx(idx);
                    setSelectedCell(fam.syllables[0]);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition cursor-pointer ${
                    matrixFamilyIdx === idx
                      ? 'bg-[#C83E2B] text-white shadow-xs'
                      : 'bg-[#FAF7F2] text-[#57534E] hover:bg-[#F3EDE3]'
                  }`}
                >
                  {fam.label}
                </button>
              ))}
            </div>

            {/* Syllable Tiles */}
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-2.5">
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
                    className={`p-3 rounded-2xl border-2 text-center transition cursor-pointer ${
                      active
                        ? 'bg-[#C83E2B] text-white border-[#C83E2B] shadow-md'
                        : 'bg-[#FAF7F2] hover:bg-[#F3EDE3] border-[#EDE5D8] text-[#1C1917]'
                    }`}
                  >
                    <div className="text-lg font-extrabold">{cell.py}</div>
                    <div className={`font-hanzi text-2xl mt-0.5 ${active ? 'text-amber-200' : 'text-[#57534E]'}`}>
                      {spokenChar}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Syllable 4-tone breakdown + matching HSK words */}
            {selectedCell && (
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase text-[#78716C]">
                    Luyện đủ 4 thanh của âm "{selectedCell.py}"
                  </span>
                  <span className="text-xs text-[#1F6F5B] font-semibold">Bấm từng ô để nghe so sánh</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {([1, 2, 3, 4] as const).map((t) => {
                    const ch = selectedCell.chars[t - 1];
                    const meta = TONE_META[t];
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => speakChinese(ch, 0.72)}
                        className="p-3 rounded-xl bg-white border border-[#E7DDD0] hover:border-[#C83E2B] flex items-center justify-between cursor-pointer"
                      >
                        <div className="text-left">
                          <div className={`text-xs font-extrabold ${meta.textClass}`}>Thanh {t} {meta.symbol}</div>
                          <div className="text-sm font-bold text-[#1C1917]">{selectedCell.py}{t}</div>
                        </div>
                        <span className="font-hanzi text-3xl text-[#1C1917]">{ch}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Matching chars from user's 525-word HSK deck */}
                {(vocabByPlain[selectedCell.py] || []).length > 0 && (
                  <div className="pt-2 border-t border-[#E7DDD0]">
                    <div className="text-[11px] font-bold text-[#78716C] mb-1.5">
                      Các chữ trong bộ 525 từ HSK 1–3 có âm "{selectedCell.py}":
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(vocabByPlain[selectedCell.py] || []).map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => speakChinese(v.hanzi, 0.8)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white border border-[#E7DDD0] text-xs cursor-pointer hover:border-[#C83E2B]"
                        >
                          <strong className="font-hanzi text-lg text-[#1C1917]">{v.hanzi}</strong>
                          <span className={`font-bold ${TONE_META[v.tone].textClass}`}>{v.pinyin}</span>
                          <span className="text-[#78716C]">({v.meaning.split(',')[0]})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== STAGE 3: COMPOUND SYLLABLE DRILLS ==================== */}
      {stage === 'compounds' && (
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-5 items-start">
          {/* Drill list */}
          <aside className="bg-white rounded-3xl border border-[#EDE5D8] p-3 space-y-1.5">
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
                  className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer flex items-start gap-2.5 ${
                    active ? 'bg-[#1F6F5B]/10 border-[#1F6F5B]/40' : 'border-transparent hover:bg-[#FAF7F2]'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                      done ? 'bg-[#1F6F5B] text-white' : active ? 'bg-[#C83E2B] text-white' : 'bg-[#F3EDE3] text-[#57534E]'
                    }`}
                  >
                    {done ? '✓' : i + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase text-[#C83E2B]">{d.badge}</div>
                    <div className="text-xs font-bold text-[#1C1917] leading-snug">{d.title}</div>
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Active Compound Drill Panel */}
          <section className="bg-white rounded-3xl border border-[#EDE5D8] p-5 sm:p-6 space-y-5 animate-pop">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F3EDE3] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#1F6F5B]/10 text-[#1F6F5B] text-xs font-bold">
                    {activeDrill.badge}
                  </span>
                  {progress.pinyinCompoundDone.includes(activeDrill.id) && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F6F5B]">
                      <Award className="w-3.5 h-3.5" /> Đã hoàn thành
                    </span>
                  )}
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#1C1917] mt-1">{activeDrill.title}</h2>
                <p className="text-xs text-[#57534E] mt-0.5">{activeDrill.subtitle}</p>
              </div>

              <div className="inline-flex p-1 rounded-2xl bg-[#F3EDE3]">
                <button
                  type="button"
                  onClick={() => setDrillMode('listen-speak')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    drillMode === 'listen-speak' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 inline mr-1" /> Nghe & Đọc ghép
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrillMode('quiz');
                    setQuizIdx(0);
                    setQuizPicked(null);
                    setQuizCorrectCount(0);
                    setQuizDone(false);
                    speakChinese(activeDrill.words[0].zh, 0.8);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    drillMode === 'quiz' ? 'bg-white text-[#1F6F5B] shadow-xs' : 'text-[#57534E]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 inline mr-1" /> Kiểm tra nghe ghép
                </button>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-950">
              <strong>Mẹo luyện nhanh:</strong> {activeDrill.tip}
            </div>

            {drillMode === 'listen-speak' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeDrill.words.map((w) => {
                  const isListening = listeningTarget === w.zh;
                  const resultForThis = micResult?.target === w.zh ? micResult : null;
                  return (
                    <div
                      key={w.zh}
                      className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-2.5 flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="font-hanzi text-3xl font-bold text-[#1C1917]">{w.zh}</span>
                            <span className="text-base font-extrabold text-[#C83E2B]">{w.py}</span>
                          </div>
                          <div className="text-xs font-semibold text-[#57534E] mt-0.5">{w.vi}</div>
                          {w.ruleNote && (
                            <div className="text-[11px] font-bold text-[#1F6F5B] mt-1">{w.ruleNote}</div>
                          )}
                        </div>
                        <div className="flex gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => speakChinese(w.zh, 0.82)}
                            className="p-2.5 rounded-xl bg-white border border-[#E7DDD0] hover:border-[#C83E2B] text-[#C83E2B] cursor-pointer"
                            title="Nghe chuẩn"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => speakChinese(w.zh, 0.5)}
                            className="p-2.5 rounded-xl bg-white border border-[#E7DDD0] hover:border-[#1F6F5B] text-[#1F6F5B] cursor-pointer"
                            title="Nghe chậm"
                          >
                            <Snail className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {micSupported && (
                        <button
                          type="button"
                          onClick={() => startMicCheck(w.zh)}
                          className={`w-full py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${
                            isListening
                              ? 'bg-red-600 text-white animate-pulse'
                              : 'bg-white border border-[#D6CEC2] text-[#1C1917] hover:border-[#1F6F5B] hover:text-[#1F6F5B]'
                          }`}
                        >
                          <Mic className="w-3.5 h-3.5" />
                          {isListening ? 'Đang thu âm... hãy đọc to!' : 'Đọc thử qua Micro'}
                        </button>
                      )}

                      {resultForThis && (
                        <div
                          className={`text-[11px] font-bold px-2.5 py-1.5 rounded-xl text-center ${
                            resultForThis.ok ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {resultForThis.ok ? `✓ Chuẩn xác (${resultForThis.heard})` : `Nghe thành "${resultForThis.heard || '...'}" — thử lại!`}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : quizDone ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#1F6F5B] mx-auto" />
                <h3 className="text-xl font-extrabold text-[#1C1917]">
                  Bạn nghe chuẩn {quizCorrectCount} / {activeDrill.words.length} từ ghép!
                </h3>
                <div className="flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizIdx(0);
                      setQuizPicked(null);
                      setQuizCorrectCount(0);
                      setQuizDone(false);
                      speakChinese(activeDrill.words[0].zh, 0.8);
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C83E2B] text-white text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Làm lại
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrillMode('listen-speak')}
                    className="px-5 py-2.5 rounded-xl bg-[#F3EDE3] text-xs font-bold text-[#1C1917] cursor-pointer"
                  >
                    Xem lại danh sách từ
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4 max-w-lg mx-auto">
                <div className="text-center text-xs font-bold text-[#78716C]">
                  Câu {quizIdx + 1} / {activeDrill.words.length} • Nghe và chọn đúng Pinyin ghép
                </div>
                <div className="p-6 rounded-3xl bg-[#FAF7F2] border border-[#EDE5D8] text-center space-y-3">
                  <div className="font-hanzi text-5xl text-[#1C1917]">{activeDrill.words[quizIdx].zh}</div>
                  <div className="text-sm font-semibold text-[#57534E]">{activeDrill.words[quizIdx].vi}</div>
                  <div className="flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => speakChinese(activeDrill.words[quizIdx].zh, 0.8)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-bold cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" /> Nghe phát âm
                    </button>
                    <button
                      type="button"
                      onClick={() => speakChinese(activeDrill.words[quizIdx].zh, 0.52)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#E7DDD0] text-xs font-bold text-[#57534E] cursor-pointer"
                    >
                      Chậm
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {quizOptions.map((opt) => {
                    const targetPy = activeDrill.words[quizIdx].py;
                    const isRight = quizPicked !== null && opt === targetPy;
                    const isWrong = quizPicked === opt && opt !== targetPy;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handlePickQuiz(opt)}
                        className={`py-3.5 px-3 rounded-2xl border-2 text-base font-extrabold transition cursor-pointer ${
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
