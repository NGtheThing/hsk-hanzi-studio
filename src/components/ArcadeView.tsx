import React, { useEffect, useMemo, useState } from 'react';
import {
  Gamepad2,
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
import { VOCAB_DATA, GROUPS, VocabChar } from '../data/vocab';
import { GRAMMAR_DATA } from '../data/grammar';
import { TONE_META } from '../utils/tones';
import { speakChinese, playSfx } from '../utils/audio';
import { UserProgress } from '../utils/storage';

interface ArcadeViewProps {
  progress: UserProgress;
  onAddXp: (amount: number, highScoreUpdate?: Partial<UserProgress['highScores']>) => void;
}

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ==================== GAME 1: HANZI MATCH ====================
interface MatchTile {
  uid: string;
  charId: number;
  kind: 'hanzi' | 'meaning';
  label: string;
  sub?: string;
}

const MatchGame: React.FC<{
  pool: VocabChar[];
  soundEnabled: boolean;
  bestSec: number | null;
  onExit: () => void;
  onFinish: (xp: number, sec: number) => void;
}> = ({ pool, soundEnabled, bestSec, onExit, onFinish }) => {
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
      created.push({ uid: `h-${c.id}`, charId: c.id, kind: 'hanzi', label: c.hanzi });
      created.push({ uid: `m-${c.id}`, charId: c.id, kind: 'meaning', label: c.meaning.split(',')[0], sub: c.pinyin });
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
    if (done || matchedIds.has(tile.charId) || wrongPair.length > 0) return;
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

    if (selected.charId === tile.charId && selected.kind !== tile.kind) {
      playSfx('correct', soundEnabled);
      const nextMatched = new Set(matchedIds);
      nextMatched.add(tile.charId);
      setMatchedIds(nextMatched);
      setCombo((c) => c + 1);
      setSelected(null);

      if (nextMatched.size >= 6) {
        setDone(true);
        playSfx('complete', soundEnabled);
        const xp = Math.max(20, 45 - Math.floor(elapsed / 2));
        onFinish(xp, elapsed);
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
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#EDE5D8] shadow-sm space-y-5 animate-pop">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#57534E] hover:text-[#1C1917] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Chọn game khác
        </button>
        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="px-3 py-1 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] inline-flex items-center gap-1">
            <Timer className="w-3.5 h-3.5 text-[#C83E2B]" /> {elapsed}s
          </span>
          {combo >= 2 && (
            <span className="px-3 py-1 rounded-xl bg-amber-100 text-amber-800 animate-pop">
              Combo x{combo}!
            </span>
          )}
          {bestSec !== null && (
            <span className="text-[#78716C] hidden sm:inline">Kỷ lục: {bestSec}s</span>
          )}
        </div>
      </div>

      {done ? (
        <div className="py-10 text-center space-y-4">
          <Trophy className="w-14 h-14 text-[#C98A1C] mx-auto" />
          <h2 className="text-2xl font-extrabold text-[#1C1917]">Hoàn thành trong {elapsed} giây!</h2>
          <p className="text-sm text-[#57534E]">Phản xạ mặt chữ cực đỉnh! Chơi ván mới với 6 chữ ngẫu nhiên khác nhé.</p>
          <button
            type="button"
            onClick={startRound}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#C83E2B] hover:bg-[#B23422] text-white font-bold text-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Chơi ván mới
          </button>
        </div>
      ) : (
        <>
          <p className="text-center text-xs text-[#78716C]">
            Ghép từng chữ <strong>Hán tự</strong> với <strong>Pinyin & Nghĩa</strong> tương ứng nhanh nhất có thể!
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {tiles.map((t) => {
              const isMatched = matchedIds.has(t.charId);
              const isSelected = selected?.uid === t.uid;
              const isWrong = wrongPair.includes(t.uid);
              return (
                <button
                  key={t.uid}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleTileClick(t)}
                  className={`h-24 sm:h-28 rounded-2xl p-2 border-2 flex flex-col items-center justify-center text-center transition cursor-pointer ${
                    isMatched
                      ? 'opacity-0 scale-90 pointer-events-none'
                      : isWrong
                        ? 'bg-red-50 border-red-400 animate-shake'
                        : isSelected
                          ? 'bg-[#C83E2B] text-white border-[#C83E2B] shadow-md scale-[1.03]'
                          : 'bg-[#FAF7F2] hover:bg-[#F3EDE3] border-[#E7DDD0] text-[#1C1917]'
                  }`}
                >
                  {t.kind === 'hanzi' ? (
                    <span className="font-hanzi text-4xl sm:text-5xl leading-none">{t.label}</span>
                  ) : (
                    <>
                      <span className={`text-xs font-bold ${isSelected ? 'text-amber-200' : 'text-[#C83E2B]'}`}>
                        {t.sub}
                      </span>
                      <span className="text-xs sm:text-sm font-bold mt-1 line-clamp-2">{t.label}</span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

// ==================== GAME 2: 60s SPEED BLITZ ====================
const BlitzGame: React.FC<{
  pool: VocabChar[];
  soundEnabled: boolean;
  bestScore: number;
  onExit: () => void;
  onFinish: (xp: number, score: number) => void;
}> = ({ pool, soundEnabled, bestScore, onExit, onFinish }) => {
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
    return {
      target,
      mode,
      options: shuffleArr([target, ...distractors]),
    };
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

  const handleAnswer = (opt: VocabChar) => {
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
      }, 520);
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
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#EDE5D8] shadow-sm space-y-5 max-w-2xl mx-auto animate-pop">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#57534E] hover:text-[#1C1917] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Thoát
        </button>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-0.5">
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className={`w-4 h-4 ${i < lives ? 'fill-[#C83E2B] text-[#C83E2B]' : 'text-[#E7DDD0]'}`}
              />
            ))}
          </div>
          <span
            className={`px-2.5 py-1 rounded-xl text-xs font-extrabold ${
              timeLeft <= 10 ? 'bg-red-100 text-red-700' : 'bg-[#FAF7F2] text-[#1C1917]'
            }`}
          >
            ⏱ {timeLeft}s
          </span>
          <span className="px-3 py-1 rounded-xl bg-[#1C1917] text-amber-300 text-xs font-extrabold">
            {score} điểm
          </span>
        </div>
      </div>

      {over ? (
        <div className="py-8 text-center space-y-4">
          <Zap className="w-14 h-14 text-[#C98A1C] mx-auto" />
          <h2 className="text-2xl font-extrabold text-[#1C1917]">Hết giờ! Bạn đạt {score} điểm!</h2>
          <p className="text-sm text-[#57534E]">
            Kỷ lục cao nhất: <strong>{Math.max(bestScore, score)}</strong> điểm • Nhận +{Math.max(10, Math.round(score / 3))} XP!
          </p>
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#C83E2B] text-white font-bold text-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Thử thách lại
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div
            className={`rounded-3xl p-6 text-center border-2 transition ${
              feedback === 'ok'
                ? 'bg-emerald-50 border-emerald-300'
                : feedback === 'bad'
                  ? 'bg-red-50 border-red-300 animate-shake'
                  : 'bg-[#FAF7F2] border-[#EDE5D8]'
            }`}
          >
            {streak >= 3 && (
              <span className="inline-block mb-2 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold">
                🔥 Chuỗi {streak} — Nhân {streak >= 6 ? '3' : '2'} điểm!
              </span>
            )}
            {q.mode === 'hanzi-to-vi' ? (
              <>
                <div className="text-xs font-semibold text-[#78716C] mb-1">Chữ Hán này nghĩa là gì?</div>
                <div className="font-hanzi text-8xl text-[#1C1917] leading-tight">{q.target.hanzi}</div>
                <button
                  type="button"
                  onClick={() => speakChinese(q.target.hanzi, 0.85)}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#C83E2B] cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe phát âm
                </button>
              </>
            ) : (
              <>
                <div className="text-xs font-semibold text-[#78716C] mb-1">Chọn chữ Hán đúng cho nghĩa sau:</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] my-2">{q.target.meaning}</div>
                <div className="text-sm font-bold text-[#C83E2B]">
                  {q.target.pinyin} ({q.target.hanViet})
                </div>
              </>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {q.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleAnswer(opt)}
                className="p-4 rounded-2xl bg-white hover:bg-[#FAF7F2] border-2 border-[#EDE5D8] hover:border-[#C83E2B]/50 transition cursor-pointer text-center"
              >
                {q.mode === 'hanzi-to-vi' ? (
                  <div>
                    <div className="text-sm sm:text-base font-bold text-[#1C1917]">{opt.meaning}</div>
                    <div className="text-xs text-[#78716C] mt-0.5">{opt.pinyin}</div>
                  </div>
                ) : (
                  <div className="font-hanzi text-5xl text-[#1C1917]">{opt.hanzi}</div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== GAME 3: LISTENING & TONE SNIPER ====================
const ToneSniperGame: React.FC<{
  pool: VocabChar[];
  soundEnabled: boolean;
  onExit: () => void;
  onFinish: (xp: number, score: number) => void;
}> = ({ pool, soundEnabled, onExit, onFinish }) => {
  const tonedPool = useMemo(() => pool.filter((v) => v.tone >= 1 && v.tone <= 4), [pool]);
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [target, setTarget] = useState<VocabChar>(() => tonedPool[Math.floor(Math.random() * tonedPool.length)]);
  const [done, setDone] = useState(false);

  const TOTAL_ROUNDS = 10;

  useEffect(() => {
    if (!done && target) {
      speakChinese(target.hanzi, 0.8);
    }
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
    }, 950);
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#EDE5D8] shadow-sm space-y-5 max-w-2xl mx-auto animate-pop">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#57534E] hover:text-[#1C1917] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Chọn game khác
        </button>
        <span className="text-xs font-extrabold text-[#1F6F5B]">
          Câu {round}/{TOTAL_ROUNDS} • Đúng: {score}
        </span>
      </div>

      {done ? (
        <div className="py-8 text-center space-y-4">
          <Headphones className="w-14 h-14 text-[#1F6F5B] mx-auto" />
          <h2 className="text-2xl font-extrabold text-[#1C1917]">
            Bạn nghe chuẩn {score}/{TOTAL_ROUNDS} thanh điệu!
          </h2>
          <p className="text-sm text-[#57534E]">Thính lực tiếng Trung đang lên trình rõ rệt (+{score * 5 + 10} XP).</p>
          <button
            type="button"
            onClick={() => {
              setRound(1);
              setScore(0);
              setPicked(null);
              setDone(false);
              setTarget(tonedPool[Math.floor(Math.random() * tonedPool.length)]);
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1F6F5B] text-white font-bold text-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Luyện tiếp 10 câu mới
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="p-6 rounded-3xl bg-[#FAF7F2] border border-[#EDE5D8] text-center space-y-3">
            <div className="text-xs font-bold text-[#78716C]">Nghe phát âm và chọn đúng Thanh điệu (1, 2, 3 hay 4):</div>
            <div className="font-hanzi text-7xl text-[#1C1917] leading-none">{target.hanzi}</div>
            <div className="text-base font-bold text-[#57534E]">
              Âm gốc: <span className="text-[#1C1917]">{target.pinyinPlain}</span> — {target.meaning}
            </div>
            <div className="flex justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => speakChinese(target.hanzi, 0.85)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-bold hover:bg-[#B23422] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" /> Nghe lại
              </button>
              <button
                type="button"
                onClick={() => speakChinese(target.hanzi, 0.5)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#E2D8C8] text-xs font-bold text-[#57534E] cursor-pointer"
              >
                Nghe chậm
              </button>
            </div>
            {picked !== null && (
              <div className="text-sm font-extrabold text-[#1F6F5B] animate-pop">
                Đáp án chuẩn: {target.pinyin} ({TONE_META[target.tone].name})
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {([1, 2, 3, 4] as const).map((t) => {
              const meta = TONE_META[t];
              const isCorrect = picked !== null && t === target.tone;
              const isWrong = picked === t && t !== target.tone;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => handlePickTone(t)}
                  className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-500'
                      : isWrong
                        ? 'bg-red-50 border-red-400 animate-shake'
                        : 'bg-white hover:bg-[#FAF7F2] border-[#EDE5D8]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-extrabold ${meta.textClass}`}>{meta.name}</span>
                    <span className={`text-2xl font-black ${meta.textClass}`}>{meta.symbol}</span>
                  </div>
                  <div className="text-xs text-[#78716C] mt-1">{meta.contour}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== GAME 4: GRAMMAR SENTENCE ARCHITECT ====================
const SentenceArchitectGame: React.FC<{
  soundEnabled: boolean;
  onExit: () => void;
  onFinish: (xp: number, score: number) => void;
}> = ({ soundEnabled, onExit, onFinish }) => {
  const allOrderExercises = useMemo(() => {
    const list: { promptVi: string; tokens: string[]; answer: string; explanation: string; level: number }[] = [];
    for (const g of GRAMMAR_DATA) {
      for (const ex of g.exercises) {
        if (ex.type === 'order' && ex.tokens) {
          list.push({
            promptVi: ex.promptVi,
            tokens: ex.tokens,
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
      }, 1200);
    } else {
      setState('bad');
      playSfx('wrong', soundEnabled);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#EDE5D8] shadow-sm space-y-5 max-w-2xl mx-auto animate-pop">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#57534E] hover:text-[#1C1917] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Chọn game khác
        </button>
        <span className="text-xs font-extrabold text-[#C83E2B]">
          Câu {Math.min(idx + 1, allOrderExercises.length)}/{allOrderExercises.length} • Đúng: {score}
        </span>
      </div>

      {done ? (
        <div className="py-8 text-center space-y-4">
          <CheckCircle2 className="w-14 h-14 text-[#1F6F5B] mx-auto" />
          <h2 className="text-2xl font-extrabold text-[#1C1917]">
            Bạn đã xây thành công {score}/{allOrderExercises.length} câu ngữ pháp!
          </h2>
          <p className="text-sm text-[#57534E]">Tư duy trật tự câu tiếng Trung của bạn rất sắc bén (+{score * 10} XP).</p>
          <button
            type="button"
            onClick={onExit}
            className="px-6 py-3 rounded-2xl bg-[#1C1917] text-white font-bold text-sm cursor-pointer"
          >
            Quay về Phòng Game
          </button>
        </div>
      ) : (
        cur && (
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8]">
              <span className="px-2 py-0.5 rounded-md bg-[#C83E2B]/10 text-[#C83E2B] text-[10px] font-bold">
                HSK {cur.level}
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-[#1C1917] mt-1.5">{cur.promptVi}</h3>
            </div>

            <div
              className={`min-h-[64px] p-3 rounded-2xl border-2 border-dashed flex flex-wrap items-center gap-2 transition ${
                state === 'ok'
                  ? 'bg-emerald-50 border-emerald-400'
                  : state === 'bad'
                    ? 'bg-red-50 border-red-300 animate-shake'
                    : 'bg-white border-[#D6CEC2]'
              }`}
            >
              {chosen.length === 0 ? (
                <span className="text-xs text-[#A8A29E]">Bấm các mảnh từ bên dưới để ghép thành câu chuẩn...</span>
              ) : (
                chosen.map((tIdx) => (
                  <button
                    key={tIdx}
                    type="button"
                    onClick={() => handleToggle(tIdx)}
                    className="px-3.5 py-2 rounded-xl bg-[#1C1917] text-white font-serif-cn text-lg font-bold cursor-pointer"
                  >
                    {cur.tokens[tIdx]}
                  </button>
                ))
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {cur.tokens.map((tok, i) => {
                const used = chosen.includes(i);
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={used}
                    onClick={() => handleToggle(i)}
                    className={`px-4 py-2.5 rounded-xl font-serif-cn text-lg font-bold border-2 transition cursor-pointer ${
                      used
                        ? 'opacity-30 border-transparent bg-[#F3EDE3]'
                        : 'bg-white hover:bg-[#FAF7F2] border-[#E7DDD0] hover:border-[#C83E2B] shadow-2xs'
                    }`}
                  >
                    {tok}
                  </button>
                );
              })}
            </div>

            {state === 'ok' && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-semibold">
                ✓ Chính xác! {cur.explanation}
              </div>
            )}
            {state === 'bad' && (
              <div className="p-3 rounded-xl bg-red-100 text-red-900 text-xs font-semibold">
                Chưa đúng thứ tự rồi — hãy bấm vào mảnh từ để xếp lại nhé!
              </div>
            )}

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                disabled={chosen.length !== cur.tokens.length || state === 'ok'}
                onClick={handleCheck}
                className="px-5 py-2.5 rounded-xl bg-[#C83E2B] disabled:opacity-40 text-white text-sm font-bold cursor-pointer"
              >
                Kiểm tra
              </button>
              <button
                type="button"
                onClick={() => {
                  setChosen([]);
                  setState('idle');
                }}
                className="px-4 py-2.5 rounded-xl bg-[#F3EDE3] text-xs font-bold text-[#57534E] cursor-pointer"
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
export const ArcadeView: React.FC<ArcadeViewProps> = ({ progress, onAddXp }) => {
  const [activeGame, setActiveGame] = useState<'hub' | 'match' | 'blitz' | 'tone' | 'sentence'>('hub');
  const [scope, setScope] = useState<'all' | 'hsk1' | 'hsk2' | 'hsk3' | number>('all');

  const pool = useMemo(() => {
    if (scope === 'all') return VOCAB_DATA;
    if (scope === 'hsk1') return VOCAB_DATA.filter((v) => v.hsk === 1);
    if (scope === 'hsk2') return VOCAB_DATA.filter((v) => v.hsk === 2);
    if (scope === 'hsk3') return VOCAB_DATA.filter((v) => v.hsk === 3);
    return VOCAB_DATA.filter((v) => v.group === scope);
  }, [scope]);

  if (activeGame === 'match') {
    return (
      <MatchGame
        pool={pool}
        soundEnabled={progress.soundEnabled}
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
        bestScore={progress.highScores.blitzBest}
        onExit={() => setActiveGame('hub')}
        onFinish={(xp, score) => {
          onAddXp(xp, { blitzBest: Math.max(progress.highScores.blitzBest, score) });
        }}
      />
    );
  }

  if (activeGame === 'tone') {
    return (
      <ToneSniperGame
        pool={pool}
        soundEnabled={progress.soundEnabled}
        onExit={() => setActiveGame('hub')}
        onFinish={(xp, score) => {
          onAddXp(xp, { toneBest: Math.max(progress.highScores.toneBest, score) });
        }}
      />
    );
  }

  if (activeGame === 'sentence') {
    return (
      <SentenceArchitectGame
        soundEnabled={progress.soundEnabled}
        onExit={() => setActiveGame('hub')}
        onFinish={(xp, score) => {
          onAddXp(xp, { sentenceBest: Math.max(progress.highScores.sentenceBest, score) });
        }}
      />
    );
  }

  return (
    <div className="space-y-5 pb-8">
      <div className="bg-white rounded-3xl p-5 border border-[#EDE5D8] shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-[#1C1917] flex items-center gap-2">
            <Gamepad2 className="w-5 h-5 text-purple-600" />
            Phòng Game & Thử thách — Học vui không nhàm chán!
          </h1>
          <p className="text-xs text-[#78716C] mt-0.5">
            Chơi 3 phút mỗi ngày giúp tăng gấp đôi phản xạ nhận mặt chữ, nghe thanh điệu và ghép câu ngữ pháp.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#57534E]">Phạm vi từ vựng:</span>
          <select
            value={String(scope)}
            onChange={(e) => {
              const val = e.target.value;
              if (val === 'all' || val === 'hsk1' || val === 'hsk2' || val === 'hsk3') setScope(val);
              else setScope(Number(val));
            }}
            className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-bold text-[#1C1917] cursor-pointer"
          >
            <option value="all">Toàn bộ 525 chữ (HSK 1–3)</option>
            <option value="hsk1">Chỉ HSK 1 (191 chữ)</option>
            <option value="hsk2">Chỉ HSK 2 (202 chữ)</option>
            <option value="hsk3">Chỉ HSK 3 (132 chữ)</option>
            {GROUPS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Game 1 */}
        <div className="bg-white rounded-3xl p-6 border border-[#EDE5D8] hover:border-[#C83E2B]/50 hover:shadow-md transition flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="w-12 h-12 rounded-2xl bg-[#C83E2B]/12 text-[#C83E2B] flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </span>
              {progress.highScores.matchBestSec !== null && (
                <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] text-xs font-bold text-[#C83E2B]">
                  Kỷ lục: {progress.highScores.matchBestSec}s
                </span>
              )}
            </div>
            <h2 className="text-lg font-extrabold text-[#1C1917]">Ghép cặp siêu tốc (Hanzi Match)</h2>
            <p className="text-sm text-[#57534E]">
              Nối nhanh 6 cặp Hán tự ↔ Pinyin & Nghĩa trước khi hết cảm hứng. Rèn tốc độ đọc lướt cực hiệu quả!
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveGame('match')}
            className="w-full py-3 rounded-2xl bg-[#C83E2B] hover:bg-[#B23422] text-white font-bold text-sm transition cursor-pointer"
          >
            Chơi ngay
          </button>
        </div>

        {/* Game 2 */}
        <div className="bg-white rounded-3xl p-6 border border-[#EDE5D8] hover:border-[#C98A1C]/50 hover:shadow-md transition flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] text-xs font-bold text-amber-700">
                Kỷ lục: {progress.highScores.blitzBest} điểm
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-[#1C1917]">Thử thách 60 giây (Speed Blitz)</h2>
            <p className="text-sm text-[#57534E]">
              Trắc nghiệm tốc độ cao 3 mạng tim — trả lời đúng liên tiếp để kích hoạt Combo x2, x3 điểm số!
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveGame('blitz')}
            className="w-full py-3 rounded-2xl bg-[#C98A1C] hover:bg-[#B57B15] text-white font-bold text-sm transition cursor-pointer"
          >
            Chơi ngay
          </button>
        </div>

        {/* Game 3 */}
        <div className="bg-white rounded-3xl p-6 border border-[#EDE5D8] hover:border-[#1F6F5B]/50 hover:shadow-md transition flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="w-12 h-12 rounded-2xl bg-[#1F6F5B]/12 text-[#1F6F5B] flex items-center justify-center">
                <Headphones className="w-6 h-6" />
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] text-xs font-bold text-[#1F6F5B]">
                Kỷ lục: {progress.highScores.toneBest}/10
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-[#1C1917]">Thợ săn Thanh điệu (Tone Sniper)</h2>
            <p className="text-sm text-[#57534E]">
              Nghe phát âm chuẩn Bắc Kinh và đoán chính xác Thanh 1, 2, 3 hay 4 — xóa tan nỗi sợ phát âm sai dấu!
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveGame('tone')}
            className="w-full py-3 rounded-2xl bg-[#1F6F5B] hover:bg-[#175746] text-white font-bold text-sm transition cursor-pointer"
          >
            Chơi ngay
          </button>
        </div>

        {/* Game 4 */}
        <div className="bg-white rounded-3xl p-6 border border-[#EDE5D8] hover:border-purple-400 hover:shadow-md transition flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">
                <Puzzle className="w-6 h-6" />
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] text-xs font-bold text-purple-700">
                Kỷ lục: {progress.highScores.sentenceBest}/8 câu
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-[#1C1917]">Kiến trúc sư Ngữ pháp (Xếp câu)</h2>
            <p className="text-sm text-[#57534E]">
              Sắp xếp các mảnh từ HSK 1–3 thành câu tiếng Trung chuẩn ngữ pháp — luyện phản xạ đặt câu tự nhiên!
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveGame('sentence')}
            className="w-full py-3 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-sm transition cursor-pointer"
          >
            Chơi ngay
          </button>
        </div>
      </div>
    </div>
  );
};
