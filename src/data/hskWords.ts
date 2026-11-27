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
