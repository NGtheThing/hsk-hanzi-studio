import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Volume2,
  Layers,
  BookMarked,
  RotateCcw,
  Eye,
  EyeOff,
  CheckCircle2,
  Sparkles,
  PenTool,
  Shuffle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { HSK30_WORDS, HSK_WORD_COUNTS, HskWord } from '../data/hskWords';
import { TONE_META, normalizeText } from '../utils/tones';
import { speakChinese, playSfx } from '../utils/audio';
import { UserProgress, isCharMastered } from '../utils/storage';

interface VocabViewProps {
  initialMode?: 'list' | 'flashcard';
  initialHsk?: 0 | 1 | 2 | 3;
  initialUnit?: number | 'all';
  progress: UserProgress;
  onRateVocab: (wordId: number, rating: 'again' | 'hard' | 'good' | 'easy') => void;
  onInspectWord: (word: HskWord) => void;
  onPracticeWriteChar: (hanzi: string) => void;
}

const PAGE_SIZE = 48;

export const VocabView: React.FC<VocabViewProps> = ({
  initialMode = 'list',
  initialHsk = 0,
  initialUnit = 'all',
  progress,
  onRateVocab,
  onInspectWord,
  onPracticeWriteChar,
}) => {
  const [subMode, setSubMode] = useState<'list' | 'flashcard'>(initialMode);
  const [search, setSearch] = useState('');
  const [hskFilter, setHskFilter] = useState<0 | 1 | 2 | 3>(initialHsk);
  const [unitFilter, setUnitFilter] = useState<number | 'all'>(initialUnit);
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'due' | 'mastered'>('all');
  const [page, setPage] = useState(1);

  useEffect(() => {
    setSubMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setHskFilter(initialHsk);
  }, [initialHsk]);

  useEffect(() => {
    setUnitFilter(initialUnit);
  }, [initialUnit]);

  useEffect(() => {
    setPage(1);
  }, [search, hskFilter, unitFilter, statusFilter, subMode]);

  const filtered = useMemo(() => {
    const q = normalizeText(search);
    const now = Date.now();
    return HSK30_WORDS.filter((w) => {
      if (hskFilter !== 0 && w.hsk !== hskFilter) return false;
      if (unitFilter !== 'all' && w.unit !== unitFilter) return false;

      const vp = progress.vocab[10000 + w.id];
      const box = vp?.box ?? 0;
      if (statusFilter === 'new' && box > 0) return false;
      if (statusFilter === 'due' && !(box >= 1 && box < 4 && (vp?.nextReview ?? 0) <= now)) return false;
      if (statusFilter === 'mastered' && !isCharMastered(vp)) return false;

      if (q) {
        return (
          w.hanzi.includes(search.trim()) ||
          (w.trad && w.trad.includes(search.trim())) ||
          w.pinyinPlain.includes(q) ||
          normalizeText(w.pinyin).includes(q) ||
          normalizeText(w.meaning).includes(q) ||
          (w.hanViet && normalizeText(w.hanViet).includes(q))
        );
      }
      return true;
    });
  }, [search, hskFilter, unitFilter, statusFilter, progress.vocab]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = useMemo(() => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [filtered, page]);

  const availableUnits = useMemo(() => {
    if (hskFilter === 1) return Array.from({ length: 10 }, (_, i) => i + 1);
    if (hskFilter === 2) return Array.from({ length: 15 }, (_, i) => i + 11);
    if (hskFilter === 3) return Array.from({ length: 20 }, (_, i) => i + 26);
    return Array.from({ length: 45 }, (_, i) => i + 1);
  }, [hskFilter]);

  // ==================== 3D FLASHCARD STATE ====================
  const [deck, setDeck] = useState<HskWord[]>([]);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [hidePinyinFront, setHidePinyinFront] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [stats, setStats] = useState({ reviewed: 0, ok: 0 });
  const [done, setDone] = useState(false);

  const buildDeck = (shuffle = false) => {
    const base = filtered.length > 0 ? [...filtered] : HSK30_WORDS.slice(0, 30);
    if (shuffle) {
      for (let i = base.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [base[i], base[j]] = [base[j], base[i]];
      }
    }
    setDeck(base.slice(0, 30));
    setCardIdx(0);
    setFlipped(false);
    setStats({ reviewed: 0, ok: 0 });
    setDone(false);
  };

  useEffect(() => {
    if (subMode === 'flashcard') buildDeck(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subMode, hskFilter, unitFilter, statusFilter]);

  const currentCard = deck[cardIdx] || null;

  const handleFlip = () => {
    playSfx('flip', progress.soundEnabled);
    setFlipped((f) => {
      const next = !f;
      if (next && autoSpeak && currentCard) speakChinese(currentCard.hanzi, 0.86);
      return next;
    });
  };

  const handleRate = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    if (!currentCard) return;
    onRateVocab(currentCard.id, rating);
    playSfx(rating === 'again' ? 'wrong' : 'correct', progress.soundEnabled);

    setStats((s) => ({
      reviewed: s.reviewed + 1,
      ok: s.ok + (rating === 'good' || rating === 'easy' ? 1 : 0),
    }));

    if (rating === 'again') {
      setDeck((prev) => {
        const copy = [...prev];
        copy.splice(Math.min(copy.length, cardIdx + 4), 0, currentCard);
        return copy;
      });
    }

    if (cardIdx + 1 >= deck.length && rating !== 'again') {
      setDone(true);
      playSfx('complete', progress.soundEnabled);
    } else {
      setFlipped(false);
      setCardIdx((i) => i + 1);
    }
  };

  useEffect(() => {
    if (subMode !== 'flashcard' || done || !currentCard) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleFlip();
      } else if (e.key.toLowerCase() === 'a') {
        speakChinese(currentCard.hanzi, 0.86);
      } else if (flipped) {
        if (e.key === '1') handleRate('again');
        else if (e.key === '2') handleRate('hard');
        else if (e.key === '3') handleRate('good');
        else if (e.key === '4') handleRate('easy');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subMode, flipped, cardIdx, deck, done]);

  return (
    <div className="space-y-4 pb-6">
      {/* Compact Toolbar */}
      <div className="bg-white rounded-3xl p-4 border border-[#EDE5D8] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex p-1 rounded-2xl bg-[#F3EDE3]">
            <button
              type="button"
              onClick={() => setSubMode('list')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                subMode === 'list' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
              }`}
            >
              <BookMarked className="w-3.5 h-3.5" /> Từ điển ({HSK_WORD_COUNTS.total.toLocaleString('vi-VN')})
            </button>
            <button
              type="button"
              onClick={() => setSubMode('flashcard')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                subMode === 'flashcard' ? 'bg-white text-[#1F6F5B] shadow-xs' : 'text-[#57534E]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> Thẻ 3D (SRS)
            </button>
          </div>

          {subMode === 'list' && (
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="w-4 h-4 text-[#A8A29E] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm Hán tự, Pinyin, nghĩa..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-sm focus:outline-none focus:border-[#C83E2B]"
              />
            </div>
          )}
        </div>

        {/* Single Clean Filter Row */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] p-0.5">
            {([0, 1, 2, 3] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setHskFilter(lvl);
                  setUnitFilter('all');
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  hskFilter === lvl ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
                }`}
              >
                {lvl === 0 ? 'HSK 1–3' : `HSK ${lvl}`}
              </button>
            ))}
          </div>

          <select
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="px-2.5 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-bold text-[#1C1917] cursor-pointer"
          >
            <option value="all">Tất cả bài</option>
            {availableUnits.map((u) => (
              <option key={u} value={u}>
                Bài {u}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'new' | 'due' | 'mastered')}
            className="px-2.5 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-bold text-[#1C1917] cursor-pointer"
          >
            <option value="all">Mọi trạng thái</option>
            <option value="new">Chưa học</option>
            <option value="due">Cần ôn</option>
            <option value="mastered">Đã thuộc</option>
          </select>

          {progress.showToneColors && (
            <div className="hidden md:flex items-center gap-2 ml-auto text-[11px] font-bold">
              {([1, 2, 3, 4] as const).map((t) => (
                <span key={t} className={TONE_META[t].textClass}>
                  ●{t}
                  {TONE_META[t].symbol}
                </span>
              ))}
            </div>
          )}

          <span className="text-xs font-bold text-[#78716C] md:ml-2 ml-auto">
            {filtered.length.toLocaleString('vi-VN')} từ
          </span>
        </div>
      </div>

      {/* ==================== LIST VIEW ==================== */}
      {subMode === 'list' && (
        <>
          {paged.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-[#EDE5D8] space-y-3">
              <p className="text-sm font-bold text-[#1C1917]">Không có từ nào khớp bộ lọc.</p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setHskFilter(0);
                  setUnitFilter('all');
                  setStatusFilter('all');
                }}
                className="px-4 py-1.5 rounded-xl bg-[#C83E2B] text-white text-xs font-bold cursor-pointer"
              >
                Xóa bộ lọc
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                {paged.map((w) => {
                  const toneMeta = TONE_META[w.tone];
                  const vp = progress.vocab[10000 + w.id];
                  const box = vp?.box ?? 0;
                  return (
                    <div
                      key={w.id}
                      onClick={() => onInspectWord(w)}
                      className="bg-white rounded-2xl p-3.5 border border-[#EDE5D8] hover:border-[#C83E2B]/55 hover:shadow-sm transition cursor-pointer flex flex-col justify-between gap-1.5 group"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5 min-w-0">
                          {hskFilter === 0 && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-[#FAF7F2] text-[#C83E2B] shrink-0">
                              H{w.hsk}
                            </span>
                          )}
                          <span
                            className={`text-xs font-bold truncate ${
                              progress.showToneColors ? toneMeta.textClass : 'text-[#57534E]'
                            }`}
                          >
                            {w.pinyin}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {box > 0 && (
                            <span
                              className={`w-2 h-2 rounded-full ${
                                box >= 4 ? 'bg-[#1F6F5B]' : box >= 2 ? 'bg-[#C98A1C]' : 'bg-sky-400'
                              }`}
                            />
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakChinese(w.hanzi, 0.86);
                            }}
                            className="p-1 rounded-lg text-[#A8A29E] hover:text-[#C83E2B] hover:bg-[#FAF7F2] cursor-pointer"
                            aria-label={`Đọc ${w.hanzi}`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="font-hanzi text-3xl font-bold text-[#1C1917] group-hover:text-[#C83E2B] transition leading-snug">
                        {w.hanzi}
                      </div>

                      <div className="text-xs font-semibold text-[#44403C] line-clamp-1">{w.meaning}</div>
                    </div>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => {
                      setPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-2 rounded-xl bg-white border border-[#E7DDD0] disabled:opacity-35 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-bold text-[#57534E] px-2">
                    Trang {page} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => {
                      setPage((p) => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-2 rounded-xl bg-[#1C1917] text-white disabled:opacity-35 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}

      {/* ==================== 3D FLASHCARDS ==================== */}
      {subMode === 'flashcard' && (
        <div className="max-w-xl mx-auto space-y-4">
          {done ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-[#EDE5D8] space-y-4 animate-pop">
              <Sparkles className="w-12 h-12 text-[#1F6F5B] mx-auto" />
              <h2 className="text-xl font-extrabold text-[#1C1917]">
                Xong phiên ôn! Nhớ tốt {stats.ok}/{stats.reviewed} thẻ
              </h2>
              <div className="flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => buildDeck(true)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C83E2B] text-white text-xs font-bold cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" /> Xáo trộn học tiếp
                </button>
                <button
                  type="button"
                  onClick={() => setSubMode('list')}
                  className="px-5 py-2.5 rounded-xl bg-[#F3EDE3] text-[#1C1917] text-xs font-bold cursor-pointer"
                >
                  Về danh sách
                </button>
              </div>
            </div>
          ) : currentCard ? (
            <>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#1C1917]">
                  {Math.min(cardIdx + 1, deck.length)} / {deck.length}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setHidePinyinFront((v) => !v)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E7DDD0] font-semibold text-[#57534E] cursor-pointer"
                  >
                    {hidePinyinFront ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    Pinyin
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoSpeak((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                      autoSpeak ? 'bg-[#1F6F5B]/10 border-[#1F6F5B]/30 text-[#1F6F5B]' : 'bg-white border-[#E7DDD0] text-[#78716C]'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Tự đọc
                  </button>
                  <button
                    type="button"
                    onClick={() => buildDeck(true)}
                    className="p-1.5 rounded-lg bg-white border border-[#E7DDD0] text-[#57534E] cursor-pointer"
                    title="Xáo trộn"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="perspective-1000 w-full h-[330px] sm:h-[360px]">
                <div
                  onClick={handleFlip}
                  className={`relative w-full h-full transition-transform duration-500 transform-style-3d cursor-pointer ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT */}
                  <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-[#EDE5D8] shadow-sm p-6 flex flex-col items-center justify-between">
                    <div className="w-full flex items-center justify-between">
                      <span className="text-xs font-bold text-[#78716C]">
                        HSK {currentCard.hsk} · Bài {currentCard.unit}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakChinese(currentCard.hanzi, 0.86);
                        }}
                        className="p-2 rounded-xl bg-[#FAF7F2] text-[#C83E2B] cursor-pointer"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="text-center space-y-1">
                      {!hidePinyinFront && (
                        <div className={`text-xl font-bold ${TONE_META[currentCard.tone].textClass}`}>
                          {currentCard.pinyin}
                        </div>
                      )}
                      <div
                        className={`font-hanzi leading-none text-[#1C1917] select-none ${
                          currentCard.hanzi.length === 1
                            ? 'text-[116px]'
                            : currentCard.hanzi.length === 2
                              ? 'text-7xl'
                              : 'text-5xl'
                        }`}
                      >
                        {currentCard.hanzi}
                      </div>
                    </div>

                    <span className="text-xs text-[#A8A29E]">Chạm thẻ hoặc Space để lật</span>
                  </div>

                  {/* BACK */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 bg-white rounded-3xl border-2 border-[#C83E2B]/35 shadow-sm p-6 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          <span className="font-hanzi text-4xl font-bold text-[#1C1917]">{currentCard.hanzi}</span>
                          <span className={`text-2xl font-extrabold ${TONE_META[currentCard.tone].textClass}`}>
                            {currentCard.pinyin}
                          </span>
                        </div>
                        <div className="text-xl font-bold text-[#1C1917] mt-1">{currentCard.meaning}</div>
                        <div className="text-xs text-[#78716C] mt-0.5">{currentCard.pos}</div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakChinese(currentCard.hanzi, 0.86);
                        }}
                        className="p-2.5 rounded-xl bg-[#FAF7F2] text-[#C83E2B] cursor-pointer"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>

                    {currentCard.example && (
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          speakChinese(currentCard.example!.zh, 0.84);
                        }}
                        className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] cursor-pointer"
                      >
                        <div className="font-serif-cn text-base font-bold text-[#1C1917]">{currentCard.example.zh}</div>
                        <div className="text-xs text-[#C83E2B]">{currentCard.example.py}</div>
                        <div className="text-xs text-[#57534E]">{currentCard.example.vi}</div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {Array.from(currentCard.hanzi)
                        .filter((ch) => /[\u4e00-\u9fff]/.test(ch))
                        .map((ch, idx) => (
                          <button
                            key={`${ch}-${idx}`}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onPracticeWriteChar(ch);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#1F6F5B]/10 hover:bg-[#1F6F5B] text-[#1F6F5B] hover:text-white text-xs font-bold cursor-pointer"
                          >
                            <PenTool className="w-3 h-3" /> Viết <span className="font-hanzi text-base">{ch}</span>
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              </div>

              {flipped ? (
                <div className="grid grid-cols-4 gap-2 animate-pop">
                  <button
                    type="button"
                    onClick={() => handleRate('again')}
                    className="py-2.5 rounded-2xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-extrabold cursor-pointer"
                  >
                    Quên (1)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('hard')}
                    className="py-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-extrabold cursor-pointer"
                  >
                    Khó (2)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('good')}
                    className="py-2.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-extrabold cursor-pointer"
                  >
                    Tốt (3)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('easy')}
                    className="py-2.5 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 text-xs font-extrabold cursor-pointer"
                  >
                    Dễ (4)
                  </button>
                </div>
              ) : (
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={handleFlip}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#1C1917] text-white text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Lật thẻ
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-3xl p-8 text-center border border-[#EDE5D8]">
              <CheckCircle2 className="w-10 h-10 text-[#1F6F5B] mx-auto mb-2" />
              <p className="text-sm font-bold text-[#1C1917]">Không có thẻ nào khớp bộ lọc.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
