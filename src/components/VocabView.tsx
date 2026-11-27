import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Volume2,
  Layers,
  Grid2x2,
  RotateCcw,
  Eye,
  EyeOff,
  CheckCircle2,
  Sparkles,
  PenTool,
  Filter,
  Shuffle,
  BookMarked,
  Snail,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { VOCAB_DATA, GROUPS, TOPICS, VocabChar } from '../data/vocab';
import { HSK30_WORDS, HSK_WORD_COUNTS, HskWord } from '../data/hskWords';
import { TONE_META, normalizeText } from '../utils/tones';
import { speakChinese, playSfx } from '../utils/audio';
import { UserProgress, isCharMastered } from '../utils/storage';

interface VocabViewProps {
  initialMode?: 'hsk30' | 'explorer' | 'flashcard';
  initialGroupId?: number | null;
  initialTopicId?: string | null;
  progress: UserProgress;
  onRateVocab: (id: number, rating: 'again' | 'hard' | 'good' | 'easy') => void;
  onInspectChar: (item: VocabChar) => void;
  onPracticeWriteChar: (hanzi: string) => void;
  onPracticeWrite: (item: VocabChar) => void;
}

const PAGE_SIZE = 60;

export const VocabView: React.FC<VocabViewProps> = ({
  initialMode = 'hsk30',
  initialGroupId = null,
  initialTopicId = null,
  progress,
  onRateVocab,
  onInspectChar,
  onPracticeWriteChar,
  onPracticeWrite,
}) => {
  const [subMode, setSubMode] = useState<'hsk30' | 'explorer' | 'flashcard'>(
    initialGroupId || initialTopicId ? (initialMode === 'flashcard' ? 'flashcard' : 'explorer') : initialMode
  );
  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState<number | 'all'>(initialGroupId ?? 'all');
  const [topicFilter, setTopicFilter] = useState<string>(initialTopicId ?? 'all');
  const [hskFilter, setHskFilter] = useState<0 | 1 | 2 | 3>(0);
  const [unitFilter, setUnitFilter] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'due' | 'mastered'>('all');
  const [page, setPage] = useState(1);
  const [selectedHskWord, setSelectedHskWord] = useState<HskWord | null>(null);

  // Flashcard source: either full 2,245 HSK 3.0 words (offset IDs 10000+id for SRS) or 525 sheet chars
  const [fcSource, setFcSource] = useState<'hsk30' | 'sheets525'>(initialGroupId ? 'sheets525' : 'hsk30');

  useEffect(() => {
    setSubMode(initialGroupId || initialTopicId ? (initialMode === 'flashcard' ? 'flashcard' : 'explorer') : initialMode);
  }, [initialMode, initialGroupId, initialTopicId]);

  useEffect(() => {
    if (initialGroupId !== null && initialGroupId !== undefined) {
      setGroupFilter(initialGroupId);
      setTopicFilter('all');
      setFcSource('sheets525');
    }
  }, [initialGroupId]);

  useEffect(() => {
    if (initialTopicId) {
      setTopicFilter(initialTopicId);
      setGroupFilter('all');
      setFcSource('sheets525');
    }
  }, [initialTopicId]);

  // Reset pagination when filters change
  useEffect(() => {
    setPage(1);
  }, [search, hskFilter, unitFilter, statusFilter, subMode]);

  // ==================== 2,245 OFFICIAL HSK 3.0 FILTERING ====================
  const filteredHsk30 = useMemo(() => {
    const q = normalizeText(search);
    const now = Date.now();
    return HSK30_WORDS.filter((w) => {
      if (hskFilter !== 0 && w.hsk !== hskFilter) return false;
      if (unitFilter !== 'all' && w.unit !== unitFilter) return false;

      const srsId = 10000 + w.id;
      const vp = progress.vocab[srsId];
      const box = vp?.box ?? 0;
      if (statusFilter === 'new' && box > 0) return false;
      if (statusFilter === 'due' && !(box >= 1 && box < 4 && (vp?.nextReview ?? 0) <= now)) return false;
      if (statusFilter === 'mastered' && box < 4) return false;

      if (q) {
        const hit =
          w.hanzi.includes(search.trim()) ||
          (w.trad && w.trad.includes(search.trim())) ||
          w.pinyinPlain.includes(q) ||
          normalizeText(w.pinyin).includes(q) ||
          normalizeText(w.meaning).includes(q) ||
          (w.hanViet && normalizeText(w.hanViet).includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [search, hskFilter, unitFilter, statusFilter, progress.vocab]);

  const totalPages = Math.max(1, Math.ceil(filteredHsk30.length / PAGE_SIZE));
  const pagedHsk30 = useMemo(
    () => filteredHsk30.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredHsk30, page]
  );

  // ==================== 525 SHEET CHARS FILTERING ====================
  const filtered525 = useMemo(() => {
    const q = normalizeText(search);
    const now = Date.now();
    return VOCAB_DATA.filter((item) => {
      if (groupFilter !== 'all' && item.group !== groupFilter) return false;
      if (topicFilter !== 'all' && item.topic !== topicFilter) return false;
      if (hskFilter !== 0 && item.hsk !== hskFilter) return false;

      const vp = progress.vocab[item.id];
      const box = vp?.box ?? 0;
      if (statusFilter === 'new' && box > 0) return false;
      if (statusFilter === 'due' && !(box >= 1 && box < 4 && (vp?.nextReview ?? 0) <= now)) return false;
      if (statusFilter === 'mastered' && !isCharMastered(vp)) return false;

      if (q) {
        const hit =
          item.hanzi.includes(search.trim()) ||
          item.pinyinPlain.includes(q) ||
          normalizeText(item.pinyin).includes(q) ||
          normalizeText(item.meaning).includes(q) ||
          normalizeText(item.hanViet).includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [search, groupFilter, topicFilter, hskFilter, statusFilter, progress.vocab]);

  // ==================== UNIFIED 3D FLASHCARD DECK ====================
  interface UnifiedCard {
    srsId: number;
    hanzi: string;
    pinyin: string;
    tone: 0 | 1 | 2 | 3 | 4;
    meaning: string;
    hanViet?: string;
    pos?: string;
    hsk: 1 | 2 | 3;
    tag: string;
    example?: { zh: string; py: string; vi: string };
    words?: { zh: string; py: string; vi: string }[];
    sheetItem?: VocabChar;
  }

  const [deck, setDeck] = useState<UnifiedCard[]>([]);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [hidePinyinFront, setHidePinyinFront] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [sessionStats, setSessionStats] = useState({ reviewed: 0, easyGood: 0 });
  const [sessionComplete, setSessionComplete] = useState(false);

  const buildDeck = (shuffle = false) => {
    let base: UnifiedCard[];
    if (fcSource === 'hsk30') {
      const src = filteredHsk30.length > 0 ? filteredHsk30 : HSK30_WORDS.slice(0, 30);
      base = src.map((w) => ({
        srsId: 10000 + w.id,
        hanzi: w.hanzi,
        pinyin: w.pinyin,
        tone: w.tone,
        meaning: w.meaning,
        hanViet: w.hanViet,
        pos: w.pos,
        hsk: w.hsk,
        tag: `HSK ${w.hsk} • Bài ${w.unit} (${w.code})`,
        example: w.example,
      }));
    } else {
      const src = filtered525.length > 0 ? filtered525 : VOCAB_DATA.slice(0, 35);
      base = src.map((c) => ({
        srsId: c.id,
        hanzi: c.hanzi,
        pinyin: c.pinyin,
        tone: c.tone,
        meaning: c.meaning,
        hanViet: c.hanViet,
        hsk: c.hsk,
        tag: `HSK ${c.hsk} • Nhóm ${c.group} (Ảnh gốc)`,
        example: c.example,
        words: c.words,
        sheetItem: c,
      }));
    }

    if (shuffle) {
      for (let i = base.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [base[i], base[j]] = [base[j], base[i]];
      }
    }
    setDeck(base.slice(0, 35));
    setCardIdx(0);
    setFlipped(false);
    setSessionStats({ reviewed: 0, easyGood: 0 });
    setSessionComplete(false);
  };

  useEffect(() => {
    if (subMode === 'flashcard') {
      buildDeck(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subMode, fcSource, groupFilter, topicFilter, hskFilter, unitFilter, statusFilter]);

  const currentCard = deck[cardIdx] || null;

  const handleFlip = () => {
    playSfx('flip', progress.soundEnabled);
    setFlipped((f) => {
      const next = !f;
      if (next && autoSpeak && currentCard) {
        speakChinese(currentCard.hanzi, 0.86);
      }
      return next;
    });
  };

  const handleRate = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    if (!currentCard) return;
    onRateVocab(currentCard.srsId, rating);
    playSfx(rating === 'again' ? 'wrong' : 'correct', progress.soundEnabled);

    setSessionStats((s) => ({
      reviewed: s.reviewed + 1,
      easyGood: s.easyGood + (rating === 'good' || rating === 'easy' ? 1 : 0),
    }));

    if (rating === 'again') {
      setDeck((prev) => {
        const copy = [...prev];
        const insertAt = Math.min(copy.length, cardIdx + 4);
        copy.splice(insertAt, 0, currentCard);
        return copy;
      });
    }

    if (cardIdx + 1 >= deck.length && rating !== 'again') {
      setSessionComplete(true);
      playSfx('complete', progress.soundEnabled);
    } else {
      setFlipped(false);
      setCardIdx((i) => i + 1);
    }
  };

  useEffect(() => {
    if (subMode !== 'flashcard' || sessionComplete || !currentCard) return;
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
  }, [subMode, flipped, cardIdx, deck, sessionComplete]);

  // Unit options based on selected HSK level
  const availableUnits = useMemo(() => {
    if (hskFilter === 1) return Array.from({ length: 10 }, (_, i) => i + 1);
    if (hskFilter === 2) return Array.from({ length: 15 }, (_, i) => i + 11);
    if (hskFilter === 3) return Array.from({ length: 20 }, (_, i) => i + 26);
    return Array.from({ length: 45 }, (_, i) => i + 1);
  }, [hskFilter]);

  return (
    <div className="space-y-5 pb-8">
      {/* Mode Switcher & Filter Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap p-1 rounded-2xl bg-[#F3EDE3] gap-0.5">
            <button
              type="button"
              onClick={() => setSubMode('hsk30')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                subMode === 'hsk30' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <BookMarked className="w-4 h-4" />
              Chuẩn HSK 3.0 ({HSK_WORD_COUNTS.total.toLocaleString('vi-VN')} từ)
            </button>
            <button
              type="button"
              onClick={() => setSubMode('explorer')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                subMode === 'explorer' ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <Grid2x2 className="w-4 h-4" />
              525 chữ (15 ảnh gốc)
            </button>
            <button
              type="button"
              onClick={() => setSubMode('flashcard')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                subMode === 'flashcard' ? 'bg-white text-[#1F6F5B] shadow-xs' : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <Layers className="w-4 h-4" />
              Thẻ 3D (SRS)
            </button>
          </div>

          {subMode !== 'flashcard' && (
            <div className="relative flex-1 min-w-[220px] max-w-md">
              <Search className="w-4 h-4 text-[#A8A29E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm Hán tự, Pinyin (vd: anpai), nghĩa tiếng Việt..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-sm focus:outline-none focus:border-[#C83E2B]"
              />
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#78716C] mr-1">
            <Filter className="w-3.5 h-3.5" /> Lọc:
          </span>

          {subMode === 'flashcard' && (
            <div className="inline-flex rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] p-0.5">
              <button
                type="button"
                onClick={() => setFcSource('hsk30')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  fcSource === 'hsk30' ? 'bg-[#C83E2B] text-white' : 'text-[#57534E]'
                }`}
              >
                2.245 từ HSK 3.0
              </button>
              <button
                type="button"
                onClick={() => setFcSource('sheets525')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  fcSource === 'sheets525' ? 'bg-[#C83E2B] text-white' : 'text-[#57534E]'
                }`}
              >
                525 chữ ảnh gốc
              </button>
            </div>
          )}

          <div className="inline-flex rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] p-0.5">
            {([0, 1, 2, 3] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setHskFilter(lvl);
                  setUnitFilter('all');
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  hskFilter === lvl ? 'bg-[#1C1917] text-white' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {lvl === 0
                  ? 'HSK 1–3'
                  : lvl === 1
                    ? 'HSK 1 (500)'
                    : lvl === 2
                      ? 'HSK 2 (772)'
                      : 'HSK 3 (973)'}
              </button>
            ))}
          </div>

          {(subMode === 'hsk30' || (subMode === 'flashcard' && fcSource === 'hsk30')) && (
            <select
              value={unitFilter}
              onChange={(e) => setUnitFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="px-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-semibold text-[#1C1917] cursor-pointer"
            >
              <option value="all">Tất cả 45 bài (~50 từ/bài)</option>
              {availableUnits.map((u) => (
                <option key={u} value={u}>
                  Bài {u} ({u <= 10 ? 'HSK 1' : u <= 25 ? 'HSK 2' : 'HSK 3'})
                </option>
              ))}
            </select>
          )}

          {(subMode === 'explorer' || (subMode === 'flashcard' && fcSource === 'sheets525')) && (
            <>
              <select
                value={groupFilter}
                onChange={(e) => setGroupFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="px-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-semibold text-[#1C1917] cursor-pointer"
              >
                <option value="all">Tất cả 15 Nhóm (525 chữ)</option>
                {GROUPS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.title}
                  </option>
                ))}
              </select>

              <select
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-semibold text-[#1C1917] cursor-pointer"
              >
                <option value="all">Mọi chủ đề</option>
                {TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.emoji} {t.label}
                  </option>
                ))}
              </select>
            </>
          )}

          <div className="inline-flex rounded-xl bg-[#FAF7F2] border border-[#E7DDD0] p-0.5">
            {(
              [
                ['all', 'Tất cả'],
                ['new', 'Chưa học'],
                ['due', 'Cần ôn'],
                ['mastered', 'Thành thạo'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setStatusFilter(k)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  statusFilter === k ? 'bg-[#1F6F5B] text-white' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <span className="ml-auto text-xs font-semibold text-[#78716C]">
            Hiển thị{' '}
            <strong className="text-[#1C1917]">
              {(subMode === 'hsk30' ? filteredHsk30.length : filtered525.length).toLocaleString('vi-VN')}
            </strong>{' '}
            {subMode === 'hsk30' ? 'từ HSK 3.0' : 'chữ'}
          </span>
        </div>

        {progress.showToneColors && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 border-t border-[#F3EDE3] text-[11px]">
            <span className="font-bold text-[#78716C]">Màu thanh điệu:</span>
            {([1, 2, 3, 4, 0] as const).map((t) => (
              <span key={t} className={`font-semibold ${TONE_META[t].textClass}`}>
                ● {TONE_META[t].name}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ==================== MODE 1: FULL 2,245 OFFICIAL HSK 3.0 EXPLORER ==================== */}
      {subMode === 'hsk30' && (
        <>
          {pagedHsk30.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-[#EDE5D8]">
              <p className="text-base font-bold text-[#1C1917]">Không tìm thấy từ vựng HSK 3.0 nào khớp bộ lọc</p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setHskFilter(0);
                  setUnitFilter('all');
                  setStatusFilter('all');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-bold cursor-pointer"
              >
                Đặt lại bộ lọc
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {pagedHsk30.map((w) => {
                  const toneMeta = TONE_META[w.tone];
                  const vp = progress.vocab[10000 + w.id];
                  const box = vp?.box ?? 0;
                  return (
                    <div
                      key={w.id}
                      onClick={() => setSelectedHskWord(w)}
                      className="bg-white rounded-2xl p-4 border border-[#EDE5D8] hover:border-[#C83E2B]/55 hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-2 group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-[#C83E2B]/10 text-[#C83E2B]">
                            HSK {w.hsk}
                          </span>
                          <span className="text-[10px] font-semibold text-[#78716C] bg-[#FAF7F2] px-2 py-0.5 rounded-md">
                            {w.pos}
                          </span>
                          {box > 0 && (
                            <span
                              className={`w-2 h-2 rounded-full ${
                                box >= 4 ? 'bg-[#1F6F5B]' : box >= 2 ? 'bg-[#C98A1C]' : 'bg-sky-400'
                              }`}
                            />
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakChinese(w.hanzi, 0.86);
                          }}
                          className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#C83E2B] text-[#78716C] hover:text-white transition cursor-pointer shrink-0"
                          title="Nghe phát âm Neural"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div>
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="font-hanzi text-3xl font-bold text-[#1C1917] group-hover:text-[#C83E2B] transition">
                            {w.hanzi}
                          </span>
                          <span
                            className={`text-sm font-bold ${
                              progress.showToneColors ? toneMeta.textClass : 'text-[#57534E]'
                            }`}
                          >
                            {w.pinyin}
                          </span>
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-[#292524] mt-1 line-clamp-2">{w.meaning}</div>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-[#78716C] pt-1.5 border-t border-[#F5EFE6]">
                        <span>
                          Bài {w.unit} • {w.code}
                          {progress.showHanViet && w.hanViet ? ` • ${w.hanViet.toUpperCase()}` : ''}
                        </span>
                        <span className="text-[#1F6F5B] font-bold group-hover:underline">Chi tiết & Viết →</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => {
                      setPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white border border-[#E7DDD0] disabled:opacity-35 text-xs font-bold text-[#1C1917] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Trang trước
                  </button>
                  <span className="text-xs font-bold text-[#57534E] px-3">
                    Trang <strong className="text-[#1C1917]">{page}</strong> / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => {
                      setPage((p) => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#1C1917] disabled:opacity-35 text-xs font-bold text-white cursor-pointer"
                  >
                    Trang sau <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}

      {/* ==================== MODE 2: 525 SHEET CHARS GRID ==================== */}
      {subMode === 'explorer' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {filtered525.map((item) => {
            const toneMeta = TONE_META[item.tone];
            const vp = progress.vocab[item.id];
            const mastered = isCharMastered(vp);
            const box = vp?.box ?? 0;
            return (
              <div
                key={item.id}
                onClick={() => onInspectChar(item)}
                className="relative bg-white rounded-2xl p-3.5 border border-[#EDE5D8] hover:border-[#C83E2B]/55 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-sm font-bold ${
                      progress.showToneColors ? toneMeta.textClass : 'text-[#1C1917]'
                    }`}
                  >
                    {item.pinyin}
                  </span>
                  <div className="flex items-center gap-1">
                    {(mastered || box > 0) && (
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          mastered ? 'bg-[#1F6F5B]' : box >= 2 ? 'bg-[#C98A1C]' : 'bg-sky-400'
                        }`}
                      />
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakChinese(item.hanzi, 0.85);
                      }}
                      className="p-1 rounded-lg text-[#A8A29E] hover:text-[#C83E2B] hover:bg-[#FAF7F2] transition cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="my-2 text-center">
                  <div className="font-hanzi text-5xl text-[#1C1917] group-hover:scale-110 transition-transform leading-tight">
                    {item.hanzi}
                  </div>
                </div>

                <div className="text-center space-y-0.5">
                  <div className="text-xs font-bold text-[#1C1917] line-clamp-1">{item.meaning}</div>
                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#78716C]">
                    {progress.showHanViet && (
                      <span className="font-semibold uppercase text-[#C83E2B]/80">{item.hanViet}</span>
                    )}
                    <span>• HSK {item.hsk}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ==================== MODE 3: 3D SRS FLASHCARDS ==================== */}
      {subMode === 'flashcard' && (
        <div className="max-w-2xl mx-auto space-y-4">
          {sessionComplete ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-[#EDE5D8] shadow-sm space-y-4 animate-pop">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#1F6F5B]/15 text-[#1F6F5B] flex items-center justify-center">
                <Sparkles className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#1C1917]">Tuyệt vời! Bạn đã hoàn thành phiên ôn tập!</h2>
              <p className="text-sm text-[#57534E]">
                Đã ôn <strong>{sessionStats.reviewed}</strong> lượt thẻ • Ghi nhớ tốt{' '}
                <strong className="text-[#1F6F5B]">{sessionStats.easyGood}</strong> từ.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => buildDeck(true)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C83E2B] text-white font-bold text-sm hover:bg-[#B23422] transition cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" />
                  Xáo trộn & học lại
                </button>
                <button
                  type="button"
                  onClick={() => setSubMode('hsk30')}
                  className="px-5 py-2.5 rounded-xl bg-[#F3EDE3] text-[#1C1917] font-bold text-sm hover:bg-[#E7DDD0] transition cursor-pointer"
                >
                  Quay lại Kho 2.245 từ
                </button>
              </div>
            </div>
          ) : currentCard ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#1C1917]">
                    Thẻ {Math.min(cardIdx + 1, deck.length)} / {deck.length}
                  </span>
                  <div className="w-28 sm:w-40 h-2 rounded-full bg-[#EDE5D8] overflow-hidden">
                    <div
                      className="h-full bg-[#C83E2B] rounded-full transition-all duration-300"
                      style={{ width: `${Math.round(((cardIdx + 1) / Math.max(1, deck.length)) * 100)}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setHidePinyinFront((v) => !v)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E7DDD0] font-semibold text-[#57534E] cursor-pointer"
                  >
                    {hidePinyinFront ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {hidePinyinFront ? 'Ẩn Pinyin' : 'Hiện Pinyin'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoSpeak((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                      autoSpeak
                        ? 'bg-[#1F6F5B]/10 border-[#1F6F5B]/30 text-[#1F6F5B]'
                        : 'bg-white border-[#E7DDD0] text-[#78716C]'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Tự đọc
                  </button>
                  <button
                    type="button"
                    onClick={() => buildDeck(true)}
                    className="p-1.5 rounded-lg bg-white border border-[#E7DDD0] text-[#57534E] hover:text-[#C83E2B] cursor-pointer"
                    title="Xáo trộn thẻ"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="perspective-1000 w-full h-[360px] sm:h-[390px]">
                <div
                  onClick={handleFlip}
                  className={`relative w-full h-full transition-transform duration-500 transform-style-3d cursor-pointer ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT */}
                  <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-[#EDE5D8] shadow-md p-6 flex flex-col items-center justify-between">
                    <div className="w-full flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F3EDE3] text-[#57534E]">
                        {currentCard.tag}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakChinese(currentCard.hanzi, 0.85);
                        }}
                        className="p-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] text-[#C83E2B] cursor-pointer"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="text-center space-y-2">
                      {!hidePinyinFront && (
                        <div
                          className={`text-2xl font-bold ${
                            progress.showToneColors ? TONE_META[currentCard.tone].textClass : 'text-[#57534E]'
                          }`}
                        >
                          {currentCard.pinyin}
                        </div>
                      )}
                      <div
                        className={`font-hanzi leading-none text-[#1C1917] select-none ${
                          currentCard.hanzi.length === 1
                            ? 'text-[128px]'
                            : currentCard.hanzi.length === 2
                              ? 'text-7xl sm:text-8xl'
                              : 'text-5xl sm:text-6xl'
                        }`}
                      >
                        {currentCard.hanzi}
                      </div>
                      {currentCard.pos && (
                        <div className="text-xs font-semibold text-[#78716C]">{currentCard.pos}</div>
                      )}
                    </div>

                    <div className="text-xs font-medium text-[#78716C] bg-[#FAF7F2] px-4 py-1.5 rounded-full">
                      Chạm thẻ hoặc nhấn <kbd className="font-bold text-[#1C1917]">Space</kbd> để xem nghĩa
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 bg-white rounded-3xl border-2 border-[#C83E2B]/35 shadow-md p-6 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          <span className="font-hanzi text-4xl font-bold text-[#1C1917]">{currentCard.hanzi}</span>
                          <span
                            className={`text-2xl font-extrabold ${
                              progress.showToneColors ? TONE_META[currentCard.tone].textClass : 'text-[#1C1917]'
                            }`}
                          >
                            {currentCard.pinyin}
                          </span>
                          {currentCard.hanViet && (
                            <span className="text-xs font-bold uppercase px-2 py-0.5 rounded-md bg-[#C83E2B]/10 text-[#C83E2B]">
                              {currentCard.hanViet}
                            </span>
                          )}
                        </div>
                        <div className="text-xl font-bold text-[#1C1917] mt-1">{currentCard.meaning}</div>
                        {currentCard.pos && <div className="text-xs text-[#78716C] mt-0.5">Từ loại: {currentCard.pos}</div>}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakChinese(currentCard.hanzi, 0.85);
                        }}
                        className="p-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] text-[#C83E2B] cursor-pointer shrink-0"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Write individual chars buttons */}
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-bold text-[#78716C]">Bấm vào từng chữ để luyện viết chuẩn nét:</div>
                      <div className="flex flex-wrap gap-2">
                        {Array.from(currentCard.hanzi)
                          .filter((ch) => /[\u4e00-\u9fff]/.test(ch))
                          .map((ch, idx) => (
                            <button
                              key={`${ch}-${idx}`}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (currentCard.sheetItem && currentCard.hanzi.length === 1) {
                                  onPracticeWrite(currentCard.sheetItem);
                                } else {
                                  onPracticeWriteChar(ch);
                                }
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1F6F5B]/10 hover:bg-[#1F6F5B] text-[#1F6F5B] hover:text-white font-bold text-xs transition cursor-pointer"
                            >
                              <PenTool className="w-3.5 h-3.5" />
                              <span className="font-hanzi text-lg leading-none">{ch}</span>
                            </button>
                          ))}
                      </div>
                    </div>

                    {currentCard.example ? (
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          speakChinese(currentCard.example!.zh, 0.84);
                        }}
                        className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] cursor-pointer"
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#1F6F5B] mb-1">
                          <span>Ví dụ (bấm để nghe)</span>
                          <Volume2 className="w-3.5 h-3.5" />
                        </div>
                        <div className="font-serif-cn text-base font-semibold text-[#1C1917]">{currentCard.example.zh}</div>
                        <div className="text-xs text-[#C83E2B]">{currentCard.example.py}</div>
                        <div className="text-xs text-[#57534E] mt-0.5">{currentCard.example.vi}</div>
                      </div>
                    ) : (
                      <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] text-xs text-[#57534E]">
                        Mẹo ghi nhớ: Bấm nút loa nghe phát âm chuẩn Bắc Kinh 2–3 lần và tập viết lại từng chữ Hán bên trên!
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {flipped ? (
                <div className="grid grid-cols-4 gap-2 sm:gap-3 animate-pop">
                  <button
                    type="button"
                    onClick={() => handleRate('again')}
                    className="py-3 px-2 rounded-2xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 flex flex-col items-center cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-extrabold">Quên (1)</span>
                    <span className="text-[10px] opacity-80">Học lại ngay</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('hard')}
                    className="py-3 px-2 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 flex flex-col items-center cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-extrabold">Hơi khó (2)</span>
                    <span className="text-[10px] opacity-80">+6 XP</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('good')}
                    className="py-3 px-2 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 flex flex-col items-center cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-extrabold">Nhớ tốt (3)</span>
                    <span className="text-[10px] opacity-80">+10 XP</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('easy')}
                    className="py-3 px-2 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 flex flex-col items-center cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-extrabold">Rất dễ (4)</span>
                    <span className="text-[10px] opacity-80">+14 XP</span>
                  </button>
                </div>
              ) : (
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={handleFlip}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-bold shadow-sm transition cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Lật thẻ xem nghĩa
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-3xl p-8 text-center border border-[#EDE5D8]">
              <CheckCircle2 className="w-10 h-10 text-[#1F6F5B] mx-auto mb-2" />
              <p className="font-bold text-[#1C1917]">Không có thẻ nào trong bộ lọc hiện tại.</p>
            </div>
          )}
        </div>
      )}

      {/* ==================== HSK 3.0 WORD DETAIL MODAL ==================== */}
      {selectedHskWord && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedHskWord(null)}
        >
          <div
            className="w-full max-w-lg bg-[#FAF7F2] rounded-3xl border border-[#E7DDD0] shadow-2xl overflow-hidden animate-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-[#EDE5D8]">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#C83E2B] text-white text-xs font-extrabold">
                  HSK {selectedHskWord.hsk} (3.0)
                </span>
                <span className="text-xs font-bold text-[#78716C]">
                  Bài {selectedHskWord.unit} • {selectedHskWord.code} • {selectedHskWord.pos}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHskWord(null)}
                className="p-1.5 rounded-xl hover:bg-[#FAF7F2] text-[#78716C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="text-center space-y-1.5 bg-white p-5 rounded-2xl border border-[#EDE5D8]">
                <div className="font-hanzi text-6xl font-bold text-[#1C1917]">{selectedHskWord.hanzi}</div>
                {selectedHskWord.trad && (
                  <div className="text-xs text-[#78716C]">Phồn thể: {selectedHskWord.trad}</div>
                )}
                <div className={`text-2xl font-extrabold ${TONE_META[selectedHskWord.tone].textClass}`}>
                  {selectedHskWord.pinyin}
                </div>
                <div className="text-lg font-bold text-[#1C1917]">{selectedHskWord.meaning}</div>
                {selectedHskWord.hanViet && (
                  <div className="text-xs font-bold uppercase text-[#C83E2B]">
                    Âm Hán Việt: {selectedHskWord.hanViet}
                  </div>
                )}
              </div>

              {/* Audio buttons (Female / Male / Slow) */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => speakChinese(selectedHskWord.hanzi, 0.88, 'xiaoxiao')}
                  className="py-2.5 px-2 rounded-xl bg-[#C83E2B] text-white text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> Giọng Nữ
                </button>
                <button
                  type="button"
                  onClick={() => speakChinese(selectedHskWord.hanzi, 0.88, 'yunxi')}
                  className="py-2.5 px-2 rounded-xl bg-[#1C1917] text-white text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> Giọng Nam
                </button>
                <button
                  type="button"
                  onClick={() => speakChinese(selectedHskWord.hanzi, 0.56)}
                  className="py-2.5 px-2 rounded-xl bg-white border border-[#E7DDD0] text-[#1C1917] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Snail className="w-4 h-4 text-[#1F6F5B]" /> Đọc chậm
                </button>
              </div>

              {/* Write each character in this word! */}
              <div className="bg-white rounded-2xl p-4 border border-[#EDE5D8] space-y-2">
                <div className="text-xs font-extrabold text-[#57534E]">
                  Luyện viết chuẩn nét từng chữ Hán trong từ này:
                </div>
                <div className="flex flex-wrap gap-2">
                  {Array.from(selectedHskWord.hanzi)
                    .filter((ch) => /[\u4e00-\u9fff]/.test(ch))
                    .map((ch, idx) => (
                      <button
                        key={`${ch}-${idx}`}
                        type="button"
                        onClick={() => {
                          setSelectedHskWord(null);
                          onPracticeWriteChar(ch);
                        }}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1F6F5B] hover:bg-[#175746] text-white text-xs font-bold cursor-pointer"
                      >
                        <span className="font-hanzi text-2xl leading-none">{ch}</span>
                        <PenTool className="w-3.5 h-3.5" />
                        <span>Luyện viết</span>
                      </button>
                    ))}
                </div>
              </div>

              {selectedHskWord.example && (
                <div
                  onClick={() => speakChinese(selectedHskWord.example!.zh, 0.84)}
                  className="bg-white rounded-2xl p-4 border border-[#EDE5D8] cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#1F6F5B] mb-1">
                    <span>Câu ví dụ (bấm để nghe)</span>
                    <Volume2 className="w-3.5 h-3.5" />
                  </div>
                  <div className="font-serif-cn text-base font-bold text-[#1C1917]">{selectedHskWord.example.zh}</div>
                  <div className="text-xs text-[#C83E2B]">{selectedHskWord.example.py}</div>
                  <div className="text-xs text-[#57534E] mt-0.5">{selectedHskWord.example.vi}</div>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onRateVocab(10000 + selectedHskWord.id, 'easy');
                    playSfx('correct', progress.soundEnabled);
                    setSelectedHskWord(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1F6F5B]/15 text-[#1F6F5B] text-xs font-bold cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" /> Đánh dấu đã nhớ (+14 XP)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
