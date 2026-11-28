import rawWords from './hskWordsData.json';

export interface HskWord {
  id: number;
  code: string;
  hanzi: string;
  alt?: string;
  trad?: string;
  pinyin: string;
  pinyinPlain: string;
  tone: 0 | 1 | 2 | 3 | 4;
  pos: string;
  hsk: 1 | 2 | 3;
  unit: number;
  meaning: string;
  hanViet?: string;
  sheetGroup?: number;
  example?: { zh: string; py: string; vi: string };
}

export const HSK_WORD_COUNTS = {
  hsk1: 500,
  hsk2: 772,
  hsk3: 973,
  total: 2245,
} as const;

export const HSK30_WORDS: HskWord[] = rawWords as HskWord[];

export interface HskWritableChar {
  id: number;
  hanzi: string;
  pinyin: string;
  pinyinPlain: string;
  tone: 0 | 1 | 2 | 3 | 4;
  meaning: string;
  hanViet?: string;
  hsk: 1 | 2 | 3;
  unit: number;
  sampleWords: { zh: string; py: string; vi: string }[];
  example?: { zh: string; py: string; vi: string };
}

/** Unified catalog of all 899 unique Chinese characters across the 2,245 HSK 3.0 (Level 1–3) words */
export const HSK30_CHARS: HskWritableChar[] = (() => {
  const map = new Map<string, HskWritableChar>();
  let nextId = 20001;

  // First pass: single-character entries get exact pinyin & meaning
  for (const w of HSK30_WORDS) {
    const cleanChars = Array.from(w.hanzi).filter((ch) => /[\u4e00-\u9fff]/.test(ch));
    if (cleanChars.length === 1 && w.hanzi === cleanChars[0] && !map.has(cleanChars[0])) {
      map.set(cleanChars[0], {
        id: nextId++,
        hanzi: cleanChars[0],
        pinyin: w.pinyin,
        pinyinPlain: w.pinyinPlain,
        tone: w.tone,
        meaning: w.meaning,
        hanViet: w.hanViet,
        hsk: w.hsk,
        unit: w.unit,
        sampleWords: [{ zh: w.hanzi, py: w.pinyin, vi: w.meaning }],
        example: w.example,
      });
    }
  }

  // Second pass: characters appearing inside multi-character words + attach compound word samples
  for (const w of HSK30_WORDS) {
    const cleanChars = Array.from(w.hanzi).filter((ch) => /[\u4e00-\u9fff]/.test(ch));
    for (const ch of cleanChars) {
      const existing = map.get(ch);
      if (!existing) {
        map.set(ch, {
          id: nextId++,
          hanzi: ch,
          pinyin: w.pinyin,
          pinyinPlain: w.pinyinPlain,
          tone: w.tone,
          meaning: `Trong từ「${w.hanzi}」(${w.meaning})`,
          hanViet: w.hanViet,
          hsk: w.hsk,
          unit: w.unit,
          sampleWords: [{ zh: w.hanzi, py: w.pinyin, vi: w.meaning }],
          example: w.example,
        });
      } else if (w.hanzi.length > 1 && existing.sampleWords.length < 3) {
        if (!existing.sampleWords.some((s) => s.zh === w.hanzi)) {
          existing.sampleWords.push({ zh: w.hanzi, py: w.pinyin, vi: w.meaning });
        }
      }
    }
  }

  return Array.from(map.values()).sort((a, b) => a.hsk - b.hsk || a.unit - b.unit || a.id - b.id);
})();

export const HSK30_UNITS: { unit: number; hsk: 1 | 2 | 3; wordCount: number; charCount: number; preview: string }[] = (() => {
  const list = [];
  for (let u = 1; u <= 45; u++) {
    const hsk: 1 | 2 | 3 = u <= 10 ? 1 : u <= 25 ? 2 : 3;
    const words = HSK30_WORDS.filter((w) => w.unit === u);
    const chars = HSK30_CHARS.filter((c) => c.unit === u);
    list.push({
      unit: u,
      hsk,
      wordCount: words.length,
      charCount: chars.length,
      preview: words.slice(0, 5).map((w) => w.hanzi).join(' · '),
    });
  }
  return list;
})();
