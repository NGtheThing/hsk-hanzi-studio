import React, { useEffect, useMemo, useState } from 'react';
import {
  Zap,
  Volume2,
  Puzzle,
  Sparkles,
  Heart,
  Timer,
  Trophy,
  RotateCcw,
  ArrowLeft,
  CheckCircle2,
  Headphones,
} from 'lucide-react';
import { HSK30_WORDS, HskWord } from '../data/hskWords';
import { ALL_GRAMMAR_LESSONS } from './GrammarView';
import { TONE_META } from '../utils/tones';
import { speakChinese, playSfx } from '../utils/audio';
import { UserProgress } from '../utils/storage';
import { hidePromptTranslation, shuffleArray, shuffleTokens, zhToPinyin } from '../utils/exerciseHelpers';
import { ExerciseDisplayToggles } from './ExerciseDisplayToggles';

interface ArcadeViewProps {
  progress: UserProgress;
  showPinyin: boolean;
  showVi: boolean;
  onTogglePinyin: () => void;
  onToggleVi: () => void;
  onAddXp: (amount: number, highScoreUpdate?: Partial<UserProgress['highScores']>) => void;
}

const shuffleArr = shuffleArray;

// ==================== GAME 1: HANZI MATCH ====================
interface MatchTile {
  uid: string;
  wordId: number;
  kind: 'hanzi' | 'meaning';
  label: string;
  sub?: string;
}

const MatchGame: React.FC<{
  pool: HskWord[];
  soundEnabled: boolean;
  showPinyin: boolean;
  onTogglePinyin: () => void;
  bestSec: number | null;
  onExit: () => void;
  onFinish: (xp: number, sec: number) => void;
}> = ({ pool, soundEnabled, showPinyin, onTogglePinyin, bestSec, onExit, onFinish }) => {
  const [tiles, setTiles] = useState<MatchTile[]>([]);
  const [selected, setSelected] = useState<MatchTile | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<number>>(new Set());
  const [wrongPair, setWrongPair] = useState<string[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [combo, setCombo] = useState(0);
  const [done, setDone] = useState(false);

  const startRound = () => {
    const chosen = shuffleArr(pool).slice(0, 6);
    const created: MatchTile[] = [];
    for (const c of chosen) {
      created.push({ uid: `h-${c.id}`, wordId: c.id, kind: 'hanzi', label: c.hanzi });
      created.push({ uid: `m-${c.id}`, wordId: c.id, kind: 'meaning', label: c.meaning.split(',')[0], sub: c.pinyin });
    }
    setTiles(shuffleArr(created));
    setSelected(null);
    setMatchedIds(new Set());
    setWrongPair([]);
    setElapsed(0);
    setCombo(0);
    setDone(false);
  };

  useEffect(() => {
    startRound();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool]);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [done]);

  const handleTileClick = (tile: MatchTile) => {
    if (done || matchedIds.has(tile.wordId) || wrongPair.length > 0) return;
    if (selected?.uid === tile.uid) {
      setSelected(null);
      return;
    }
    if (tile.kind === 'hanzi') speakChinese(tile.label, 0.9);

    if (!selected) {
      playSfx('click', soundEnabled);
      setSelected(tile);
      return;
    }

    if (selected.wordId === tile.wordId && selected.kind !== tile.kind) {
      playSfx('correct', soundEnabled);
      const nextMatched = new Set(matchedIds);
      nextMatched.add(tile.wordId);
      setMatchedIds(nextMatched);
      setCombo((c) => c + 1);
      setSelected(null);

      if (nextMatched.size >= 6) {
        setDone(true);
        playSfx('complete', soundEnabled);
        onFinish(Math.max(20, 45 - Math.floor(elapsed / 2)), elapsed);
      }
    } else {
      playSfx('wrong', soundEnabled);
      setCombo(0);
      setWrongPair([selected.uid, tile.uid]);
      setTimeout(() => {
        setWrongPair([]);
        setSelected(null);
      }, 450);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 border border-[#EDE5D8] space-y-4 animate-pop">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#57534E] hover:text-[#1C1917] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Thoát
        </button>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <ExerciseDisplayToggles hideViToggle showPinyin={showPinyin} showVi={false} onTogglePinyin={onTogglePinyin} />
          <span className="px-2.5 py-1 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] inline-flex items-center gap-1">
            <Timer className="w-3.5 h-3.5 text-[#C83E2B]" /> {elapsed}s
          </span>
          {combo >= 2 && <span className="px-2.5 py-1 rounded-xl bg-amber-100 text-amber-800">x{combo}</span>}
          {bestSec !== null && <span className="text-[#78716C] hidden sm:inline">Kỷ lục: {bestSec}s</span>}
        </div>
      </div>

      {done ? (
        <div className="py-8 text-center space-y-3">
          <Trophy className="w-12 h-12 text-[#C98A1C] mx-auto" />
          <h2 className="text-xl font-extrabold text-[#1C1917]">Xong trong {elapsed} giây!</h2>
          <button
            type="button"
            onClick={startRound}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C83E2B] text-white font-bold text-xs cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Ván mới
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
          {tiles.map((t) => {
            const isMatched = matchedIds.has(t.wordId);
            const isSelected = selected?.uid === t.uid;
            const isWrong = wrongPair.includes(t.uid);
            return (
              <button
                key={t.uid}
                type="button"
                disabled={isMatched}
                onClick={() => handleTileClick(t)}
                className={`h-24 rounded-2xl p-2 border-2 flex flex-col items-center justify-center text-center transition cursor-pointer ${
                  isMatched
                    ? 'opacity-0 scale-90 pointer-events-none'
                    : isWrong
                      ? 'bg-red-50 border-red-400 animate-shake'
                      : isSelected
                        ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                        : 'bg-[#FAF7F2] hover:bg-[#F3EDE3] border-[#E7DDD0] text-[#1C1917]'
                }`}
              >
                {t.kind === 'hanzi' ? (
                  <span className={`font-hanzi leading-none ${t.label.length > 2 ? 'text-2xl' : 'text-3xl sm:text-4xl'}`}>
                    {t.label}
                  </span>
                ) : (
                  <>
                    {showPinyin && (
                      <span className={`text-[11px] font-bold ${isSelected ? 'text-amber-200' : 'text-[#C83E2B]'}`}>
                        {t.sub}
                      </span>
                    )}
                    <span className="text-xs font-bold mt-1 line-clamp-2">{t.label}</span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ==================== GAME 2: 60s SPEED BLITZ ====================
const BlitzGame: React.FC<{
  pool: HskWord[];
  soundEnabled: boolean;
  showPinyin: boolean;
  onTogglePinyin: () => void;
  bestScore: number;
  onExit: () => void;
  onFinish: (xp: number, score: number) => void;
}> = ({ pool, soundEnabled, showPinyin, onTogglePinyin, bestScore, onExit, onFinish }) => {
  const [timeLeft, setTimeLeft] = useState(60);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [over, setOver] = useState(false);
  const [feedback, setFeedback] = useState<'idle' | 'ok' | 'bad'>('idle');

  const makeQuestion = () => {
    const target = pool[Math.floor(Math.random() * pool.length)];
    const distractors = shuffleArr(pool.filter((v) => v.id !== target.id && v.meaning !== target.meaning)).slice(0, 3);
    const mode = Math.random() < 0.55 ? 'hanzi-to-vi' : 'vi-to-hanzi';
    return { target, mode, options: shuffleArr([target, ...distractors]) };
  };

  const [q, setQ] = useState(makeQuestion);

  useEffect(() => {
    if (over) return;
    const t = setInterval(() => {
      setTimeLeft((sec) => {
        if (sec <= 1) {
          setOver(true);
          return 0;
        }
        return sec - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [over]);

  useEffect(() => {
    if (over) {
      playSfx('complete', soundEnabled);
      onFinish(Math.max(10, Math.round(score / 3)), score);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [over]);

  const handleAnswer = (opt: HskWord) => {
    if (over || feedback !== 'idle') return;
    if (opt.id === q.target.id) {
      playSfx('correct', soundEnabled);
      speakChinese(q.target.hanzi, 0.95);
      const nextStreak = streak + 1;
      const mult = nextStreak >= 6 ? 3 : nextStreak >= 3 ? 2 : 1;
      setStreak(nextStreak);
      setScore((s) => s + 10 * mult);
      setFeedback('ok');
      setTimeout(() => {
        setFeedback('idle');
        setQ(makeQuestion());
      }, 280);
    } else {
      playSfx('wrong', soundEnabled);
      setStreak(0);
      setFeedback('bad');
      const nextLives = lives - 1;
      setLives(nextLives);
      setTimeout(() => {
        setFeedback('idle');
        if (nextLives <= 0) setOver(true);
        else setQ(makeQuestion());
      }, 500);
    }
  };

  const restart = () => {
    setTimeLeft(60);
    setLives(3);
    setScore(0);
    setStreak(0);
    setOver(false);
    setFeedback('idle');
    setQ(makeQuestion());
  };

  return (
    <div className="bg-white rounded-3xl p-5 border border-[#EDE5D8] space-y-4 max-w-xl mx-auto animate-pop">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#57534E] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Thoát
        </button>
        <div className="flex flex-wrap items-center gap-2">
          <ExerciseDisplayToggles hideViToggle showPinyin={showPinyin} showVi={false} onTogglePinyin={onTogglePinyin} />
          <div className="flex items-center gap-0.5">
            {[0, 1, 2].map((i) => (
              <Heart key={i} className={`w-4 h-4 ${i < lives ? 'fill-[#C83E2B] text-[#C83E2B]' : 'text-[#E7DDD0]'}`} />
            ))}
          </div>
          <span className={`px-2 py-1 rounded-xl text-xs font-extrabold ${timeLeft <= 10 ? 'bg-red-100 text-red-700' : 'bg-[#FAF7F2]'}`}>
            {timeLeft}s
          </span>
          <span className="px-2.5 py-1 rounded-xl bg-[#1C1917] text-amber-300 text-xs font-extrabold">{score}đ</span>
        </div>
      </div>

      {over ? (
        <div className="py-8 text-center space-y-3">
          <Zap className="w-12 h-12 text-[#C98A1C] mx-auto" />
          <h2 className="text-xl font-extrabold text-[#1C1917]">{score} điểm (Kỷ lục: {Math.max(bestScore, score)})</h2>
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C83E2B] text-white font-bold text-xs cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Chơi lại
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div
            className={`rounded-2xl p-5 text-center border-2 transition ${
              feedback === 'ok'
                ? 'bg-emerald-50 border-emerald-300'
                : feedback === 'bad'
                  ? 'bg-red-50 border-red-300 animate-shake'
                  : 'bg-[#FAF7F2] border-[#EDE5D8]'
            }`}
          >
            {streak >= 3 && (
              <span className="inline-block mb-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold">
                Combo x{streak >= 6 ? '3' : '2'}
              </span>
            )}
            {q.mode === 'hanzi-to-vi' ? (
              <>
                <div className={`font-hanzi text-[#1C1917] leading-tight ${q.target.hanzi.length > 2 ? 'text-5xl' : 'text-6xl'}`}>
                  {q.target.hanzi}
                </div>
                <button
                  type="button"
                  onClick={() => speakChinese(q.target.hanzi, 0.85)}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#C83E2B] cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe
                </button>
              </>
            ) : (
              <>
                <div className="text-xl sm:text-2xl font-extrabold text-[#1C1917]">{q.target.meaning}</div>
                {showPinyin && <div className="text-sm font-bold text-[#C83E2B] mt-1">{q.target.pinyin}</div>}
              </>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {q.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleAnswer(opt)}
                className="p-3.5 rounded-2xl bg-white hover:bg-[#FAF7F2] border-2 border-[#EDE5D8] hover:border-[#C83E2B]/50 transition cursor-pointer text-center"
              >
                {q.mode === 'hanzi-to-vi' ? (
                  <div>
                    <div className="text-sm font-bold text-[#1C1917] line-clamp-2">{opt.meaning}</div>
                    {showPinyin && <div className="text-xs text-[#78716C] mt-0.5">{opt.pinyin}</div>}
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <div className={`font-hanzi text-[#1C1917] ${opt.hanzi.length > 2 ? 'text-2xl' : 'text-4xl'}`}>
                      {opt.hanzi}
                    </div>
                    {showPinyin && <div className="text-xs font-semibold text-[#C83E2B] mt-0.5">{opt.pinyin}</div>}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== GAME 3: TONE SNIPER ====================
const ToneSniperGame: React.FC<{
  pool: HskWord[];
  soundEnabled: boolean;
  showVi: boolean;
  onToggleVi: () => void;
  onExit: () => void;
  onFinish: (xp: number, score: number) => void;
}> = ({ pool, soundEnabled, showVi, onToggleVi, onExit, onFinish }) => {
  const tonedPool = useMemo(() => {
    const singles = pool.filter((v) => v.hanzi.length === 1 && v.tone >= 1 && v.tone <= 4);
    if (singles.length >= 6) return singles;
    return HSK30_WORDS.filter((v) => v.hanzi.length === 1 && v.tone >= 1 && v.tone <= 4);
  }, [pool]);

  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [target, setTarget] = useState<HskWord>(() => tonedPool[Math.floor(Math.random() * tonedPool.length)]);
  const [done, setDone] = useState(false);

  const TOTAL_ROUNDS = 10;

  useEffect(() => {
    if (!done && target) speakChinese(target.hanzi, 0.8);
  }, [target, done]);

  const handlePickTone = (toneNum: 1 | 2 | 3 | 4) => {
    if (picked !== null || done) return;
    setPicked(toneNum);
    const correct = toneNum === target.tone;
    const nextScore = correct ? score + 1 : score;
    if (correct) {
      playSfx('correct', soundEnabled);
      setScore(nextScore);
    } else {
      playSfx('wrong', soundEnabled);
    }

    setTimeout(() => {
      if (round >= TOTAL_ROUNDS) {
        setDone(true);
        playSfx('complete', soundEnabled);
        onFinish(nextScore * 5 + 10, nextScore);
      } else {
        setRound((r) => r + 1);
        setPicked(null);
        setTarget(tonedPool[Math.floor(Math.random() * tonedPool.length)]);
      }
    }, 900);
  };

  return (
    <div className="bg-white rounded-3xl p-5 border border-[#EDE5D8] space-y-4 max-w-xl mx-auto animate-pop">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1 font-bold text-[#57534E] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Thoát
        </button>
        <div className="flex items-center gap-2">
          <ExerciseDisplayToggles hidePinyinToggle showPinyin={false} showVi={showVi} onToggleVi={onToggleVi} />
          <span className="font-extrabold text-[#1F6F5B]">
            Câu {round}/{TOTAL_ROUNDS} · Đúng {score}
          </span>
        </div>
      </div>

      {done ? (
        <div className="py-8 text-center space-y-3">
          <Headphones className="w-12 h-12 text-[#1F6F5B] mx-auto" />
          <h2 className="text-xl font-extrabold text-[#1C1917]">
            Đúng {score}/{TOTAL_ROUNDS} thanh điệu!
          </h2>
          <button
            type="button"
            onClick={() => {
              setRound(1);
              setScore(0);
              setPicked(null);
              setDone(false);
              setTarget(tonedPool[Math.floor(Math.random() * tonedPool.length)]);
            }}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1F6F5B] text-white font-bold text-xs cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Chơi lại
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] text-center space-y-2.5">
            <div className="font-hanzi text-7xl text-[#1C1917] leading-none">{target.hanzi}</div>
            <div className="text-sm font-bold text-[#57534E]">
              {target.pinyinPlain}
              {showVi && ` · ${target.meaning.split(',')[0]}`}
            </div>
            <div className="flex justify-center gap-2">
              <button
                type="button"
                onClick={() => speakChinese(target.hanzi, 0.85)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#C83E2B] text-white text-xs font-bold cursor-pointer"
              >
                <Volume2 className="w-4 h-4" /> Nghe
              </button>
              <button
                type="button"
                onClick={() => speakChinese(target.hanzi, 0.5)}
                className="px-3 py-1.5 rounded-xl bg-white border border-[#E2D8C8] text-xs font-bold text-[#57534E] cursor-pointer"
              >
                Chậm
              </button>
            </div>
            {picked !== null && (
              <div className="text-xs font-extrabold text-[#1F6F5B]">
                Đáp án: {target.pinyin} ({TONE_META[target.tone].name})
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {([1, 2, 3, 4] as const).map((t) => {
              const meta = TONE_META[t];
              const isCorrect = picked !== null && t === target.tone;
              const isWrong = picked === t && t !== target.tone;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => handlePickTone(t)}
                  className={`p-3.5 rounded-2xl border-2 text-left transition cursor-pointer ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-500'
                      : isWrong
                        ? 'bg-red-50 border-red-400 animate-shake'
                        : 'bg-white hover:bg-[#FAF7F2] border-[#EDE5D8]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-extrabold ${meta.textClass}`}>{meta.name}</span>
                    <span className={`text-xl font-black ${meta.textClass}`}>{meta.symbol}</span>
                  </div>
                  <div className="text-[11px] text-[#78716C] mt-0.5">{meta.contour}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== GAME 4: SENTENCE ARCHITECT ====================
const SentenceArchitectGame: React.FC<{
  soundEnabled: boolean;
  showPinyin: boolean;
  showVi: boolean;
  onTogglePinyin: () => void;
  onToggleVi: () => void;
  onExit: () => void;
  onFinish: (xp: number, score: number) => void;
}> = ({ soundEnabled, showPinyin, showVi, onTogglePinyin, onToggleVi, onExit, onFinish }) => {
  const allOrderExercises = useMemo(() => {
    const list: { promptVi: string; tokens: string[]; answer: string; explanation: string; level: number }[] = [];
    for (const g of ALL_GRAMMAR_LESSONS) {
      for (const ex of g.exercises) {
        if (ex.type === 'order' && ex.tokens) {
          list.push({
            promptVi: ex.promptVi,
            tokens: shuffleTokens(ex.tokens, ex.answer),
            answer: ex.answer,
            explanation: ex.explanation,
            level: g.level,
          });
        }
      }
    }
    return shuffleArr(list).slice(0, 8);
  }, []);

  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number[]>([]);
  const [state, setState] = useState<'idle' | 'ok' | 'bad'>('idle');
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const cur = allOrderExercises[idx];

  const handleToggle = (tIdx: number) => {
    if (state === 'ok') return;
    setState('idle');
    playSfx('click', soundEnabled);
    setChosen((prev) => (prev.includes(tIdx) ? prev.filter((x) => x !== tIdx) : [...prev, tIdx]));
  };

  const handleCheck = () => {
    if (!cur) return;
    const built = chosen.map((i) => cur.tokens[i]).join('');
    if (built === cur.answer) {
      setState('ok');
      playSfx('correct', soundEnabled);
      speakChinese(cur.answer, 0.85);
      const nextScore = score + 1;
      setScore(nextScore);
      setTimeout(() => {
        if (idx + 1 >= allOrderExercises.length) {
          setDone(true);
          playSfx('complete', soundEnabled);
          onFinish(nextScore * 10, nextScore);
        } else {
          setIdx((i) => i + 1);
          setChosen([]);
          setState('idle');
        }
      }, 1100);
    } else {
      setState('bad');
      playSfx('wrong', soundEnabled);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 border border-[#EDE5D8] space-y-4 max-w-xl mx-auto animate-pop">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1 font-bold text-[#57534E] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Thoát
        </button>
        <div className="flex flex-wrap items-center gap-2">
          <ExerciseDisplayToggles
            showPinyin={showPinyin}
            showVi={showVi}
            onTogglePinyin={onTogglePinyin}
            onToggleVi={onToggleVi}
          />
          <span className="font-extrabold text-[#C83E2B]">
            Câu {Math.min(idx + 1, allOrderExercises.length)}/{allOrderExercises.length} · Đúng {score}
          </span>
        </div>
      </div>

      {done ? (
        <div className="py-8 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-[#1F6F5B] mx-auto" />
          <h2 className="text-xl font-extrabold text-[#1C1917]">
            Đúng {score}/{allOrderExercises.length} câu (+{score * 10} XP)
          </h2>
          <button
            type="button"
            onClick={onExit}
            className="px-5 py-2.5 rounded-xl bg-[#1C1917] text-white font-bold text-xs cursor-pointer"
          >
            Chọn game khác
          </button>
        </div>
      ) : (
        cur && (
          <div className="space-y-3.5">
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8]">
              <span className="text-[10px] font-bold text-[#C83E2B]">HSK {cur.level}</span>
              <h3 className="text-base font-extrabold text-[#1C1917] mt-0.5">
                {showVi ? cur.promptVi : hidePromptTranslation(cur.promptVi)}
              </h3>
            </div>

            <div
              className={`min-h-[56px] p-2.5 rounded-2xl border-2 border-dashed flex flex-wrap items-center gap-1.5 ${
                state === 'ok'
                  ? 'bg-emerald-50 border-emerald-400'
                  : state === 'bad'
                    ? 'bg-red-50 border-red-300 animate-shake'
                    : 'bg-white border-[#D6CEC2]'
              }`}
            >
              {chosen.length === 0 ? (
                <span className="text-xs text-[#A8A29E]">Chạm các mảnh từ để ghép câu...</span>
              ) : (
                chosen.map((tIdx) => (
                  <button
                    key={tIdx}
                    type="button"
                    onClick={() => handleToggle(tIdx)}
                    className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-serif-cn text-base font-bold cursor-pointer"
                  >
                    {cur.tokens[tIdx]}
                  </button>
                ))
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {cur.tokens.map((tok, i) => {
                const used = chosen.includes(i);
                const tokPy = showPinyin ? zhToPinyin(tok) : '';
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={used}
                    onClick={() => handleToggle(i)}
                    className={`px-3.5 py-1.5 rounded-xl border-2 cursor-pointer flex flex-col items-center leading-tight ${
                      used
                        ? 'opacity-30 border-transparent bg-[#F3EDE3]'
                        : 'bg-white border-[#E7DDD0] hover:border-[#C83E2B]'
                    }`}
                  >
                    <span className="font-serif-cn text-base font-bold text-[#1C1917]">{tok}</span>
                    {tokPy && <span className="text-[10px] font-semibold text-[#C83E2B]">{tokPy}</span>}
                  </button>
                );
              })}
            </div>

            {state === 'ok' && (
              <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-semibold">
                ✓ {cur.explanation}
              </div>
            )}
            {state === 'bad' && (
              <div className="p-2.5 rounded-xl bg-red-100 text-red-900 text-xs font-semibold">
                Chưa đúng thứ tự — thử xếp lại nhé!
              </div>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                disabled={chosen.length !== cur.tokens.length || state === 'ok'}
                onClick={handleCheck}
                className="px-4 py-2 rounded-xl bg-[#C83E2B] disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
              >
                Kiểm tra
              </button>
              <button
                type="button"
                onClick={() => {
                  setChosen([]);
                  setState('idle');
                }}
                className="px-3.5 py-2 rounded-xl bg-[#F3EDE3] text-xs font-bold text-[#57534E] cursor-pointer"
              >
                Xếp lại
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};

// ==================== MAIN ARCADE HUB ====================
export const ArcadeView: React.FC<ArcadeViewProps> = ({
  progress,
  showPinyin,
  showVi,
  onTogglePinyin,
  onToggleVi,
  onAddXp,
}) => {
  const [activeGame, setActiveGame] = useState<'hub' | 'match' | 'blitz' | 'tone' | 'sentence'>('hub');
  const [scope, setScope] = useState<'all' | 'hsk1' | 'hsk2' | 'hsk3' | number>('all');

  const pool = useMemo(() => {
    if (scope === 'all') return HSK30_WORDS;
    if (scope === 'hsk1') return HSK30_WORDS.filter((w) => w.hsk === 1);
    if (scope === 'hsk2') return HSK30_WORDS.filter((w) => w.hsk === 2);
    if (scope === 'hsk3') return HSK30_WORDS.filter((w) => w.hsk === 3);
    return HSK30_WORDS.filter((w) => w.unit === scope);
  }, [scope]);

  if (activeGame === 'match') {
    return (
      <MatchGame
        pool={pool}
        soundEnabled={progress.soundEnabled}
        showPinyin={showPinyin}
        onTogglePinyin={onTogglePinyin}
        bestSec={progress.highScores.matchBestSec}
        onExit={() => setActiveGame('hub')}
        onFinish={(xp, sec) => {
          const best =
            progress.highScores.matchBestSec === null ? sec : Math.min(progress.highScores.matchBestSec, sec);
          onAddXp(xp, { matchBestSec: best });
        }}
      />
    );
  }

  if (activeGame === 'blitz') {
    return (
      <BlitzGame
        pool={pool}
        soundEnabled={progress.soundEnabled}
        showPinyin={showPinyin}
        onTogglePinyin={onTogglePinyin}
        bestScore={progress.highScores.blitzBest}
        onExit={() => setActiveGame('hub')}
        onFinish={(xp, score) => onAddXp(xp, { blitzBest: Math.max(progress.highScores.blitzBest, score) })}
      />
    );
  }

  if (activeGame === 'tone') {
    return (
      <ToneSniperGame
        pool={pool}
        soundEnabled={progress.soundEnabled}
        showVi={showVi}
        onToggleVi={onToggleVi}
        onExit={() => setActiveGame('hub')}
        onFinish={(xp, score) => onAddXp(xp, { toneBest: Math.max(progress.highScores.toneBest, score) })}
      />
    );
  }

  if (activeGame === 'sentence') {
    return (
      <SentenceArchitectGame
        soundEnabled={progress.soundEnabled}
        showPinyin={showPinyin}
        showVi={showVi}
        onTogglePinyin={onTogglePinyin}
        onToggleVi={onToggleVi}
        onExit={() => setActiveGame('hub')}
        onFinish={(xp, score) => onAddXp(xp, { sentenceBest: Math.max(progress.highScores.sentenceBest, score) })}
      />
    );
  }

  const games = [
    {
      id: 'match' as const,
      title: 'Ghép cặp siêu tốc',
      desc: 'Nối nhanh 6 cặp Hán tự ↔ Nghĩa.',
      record: progress.highScores.matchBestSec !== null ? `${progress.highScores.matchBestSec}s` : 'Mới',
      icon: <Sparkles className="w-5 h-5" />,
      badge: 'bg-[#C83E2B]/12 text-[#C83E2B]',
      btn: 'bg-[#C83E2B] hover:bg-[#B23422]',
    },
    {
      id: 'blitz' as const,
      title: 'Phản xạ 60 giây',
      desc: 'Trắc nghiệm 3 mạng tim, nhân điểm theo chuỗi.',
      record: `${progress.highScores.blitzBest}đ`,
      icon: <Zap className="w-5 h-5" />,
      badge: 'bg-amber-100 text-amber-700',
      btn: 'bg-[#C98A1C] hover:bg-[#B57B15]',
    },
    {
      id: 'tone' as const,
      title: 'Nghe đoán Thanh điệu',
      desc: 'Nghe phát âm và chọn đúng thanh 1–4.',
      record: `${progress.highScores.toneBest}/10`,
      icon: <Headphones className="w-5 h-5" />,
      badge: 'bg-[#1F6F5B]/12 text-[#1F6F5B]',
      btn: 'bg-[#1F6F5B] hover:bg-[#175746]',
    },
    {
      id: 'sentence' as const,
      title: 'Xếp câu ngữ pháp',
      desc: 'Sắp xếp mảnh từ thành câu chuẩn HSK 1–3.',
      record: `${progress.highScores.sentenceBest}/8`,
      icon: <Puzzle className="w-5 h-5" />,
      badge: 'bg-purple-100 text-purple-700',
      btn: 'bg-purple-700 hover:bg-purple-800',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl px-4 py-3 border border-[#EDE5D8] flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-[#57534E]">Nguồn từ vựng HSK 3.0 ({pool.length} từ):</span>
        <select
          value={String(scope)}
          onChange={(e) => {
            const val = e.target.value;
            if (val === 'all' || val === 'hsk1' || val === 'hsk2' || val === 'hsk3') setScope(val);
            else setScope(Number(val));
          }}
          className="px-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-bold text-[#1C1917] cursor-pointer"
        >
          <option value="all">Toàn bộ 2.245 từ (HSK 1–3)</option>
          <option value="hsk1">HSK 1 (500 từ)</option>
          <option value="hsk2">HSK 2 (772 từ)</option>
          <option value="hsk3">HSK 3 (973 từ)</option>
          {Array.from({ length: 45 }, (_, i) => i + 1).map((u) => (
            <option key={u} value={u}>
              Bài {u} (HSK {u <= 10 ? 1 : u <= 25 ? 2 : 3})
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {games.map((g) => (
          <div
            key={g.id}
            className="bg-white rounded-3xl p-5 border border-[#EDE5D8] hover:border-[#C83E2B]/40 transition flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${g.badge}`}>
                  {g.icon}
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-[#1C1917]">{g.title}</h3>
                  <p className="text-xs text-[#57534E] mt-0.5">{g.desc}</p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FAF7F2] text-[11px] font-bold text-[#57534E] shrink-0">
                {g.record}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveGame(g.id)}
              className={`w-full py-2.5 rounded-xl text-white font-bold text-xs transition cursor-pointer ${g.btn}`}
            >
              Chơi ngay
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
