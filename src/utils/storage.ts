export interface VocabProgressItem {
  /** Leitner SRS box: 0=Chưa học, 1=Mới học, 2=Đang nhớ, 3=Khá vững, 4=Thành thạo */
  box: number;
  nextReview: number; // timestamp ms
  correct: number;
  wrong: number;
  /** Number of completed writing repetitions (3+ = Thành thạo viết) */
  writtenCount: number;
}

export interface ExamResultRecord {
  bestScore: number;
  maxScore: number;
  passed: boolean;
  attempts: number;
  lastDate: string;
}

export interface UserProgress {
  xp: number;
  streak: number;
  lastActiveDate: string; // YYYY-MM-DD
  dailyGoal: number;
  todayCount: number;
  soundEnabled: boolean;
  showToneColors: boolean;
  showHanViet: boolean;
  exerciseShowPinyin: boolean;
  exerciseShowVi: boolean;
  skippedPinyinBasics: boolean;
  pinyinBasicsDone: boolean;
  pinyinCompoundDone: string[];
  dialoguesDone: string[];
  passagesDone: string[];
  examResults: Record<string, ExamResultRecord>;
  vocab: Record<number, VocabProgressItem>;
  grammarDone: string[];
  highScores: {
    matchBestSec: number | null;
    blitzBest: number;
    toneBest: number;
    sentenceBest: number;
  };
}

/** Số lần vẽ chuẩn cần đạt để chữ Hán được công nhận thành thạo và tính vào % hoàn thành nhóm */
export const WRITING_MASTERY_TARGET = 3;

const STORAGE_KEY = 'hanzi-studio-hsk3-progress-v1';

export function getTodayStr(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  streak: 1,
  lastActiveDate: getTodayStr(),
  dailyGoal: 15,
  todayCount: 0,
  soundEnabled: true,
  showToneColors: true,
  showHanViet: true,
  exerciseShowPinyin: true,
  exerciseShowVi: true,
  skippedPinyinBasics: false,
  pinyinBasicsDone: false,
  pinyinCompoundDone: [],
  dialoguesDone: [],
  passagesDone: [],
  examResults: {},
  vocab: {},
  grammarDone: [],
  highScores: {
    matchBestSec: null,
    blitzBest: 0,
    toneBest: 0,
    sentenceBest: 0,
  },
};

export function isCharMastered(vp?: VocabProgressItem): boolean {
  if (!vp) return false;
  return vp.writtenCount >= WRITING_MASTERY_TARGET || vp.box >= 4;
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS, lastActiveDate: getTodayStr() };
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = getTodayStr();
    const yesterday = getYesterdayStr();
    let streak = parsed.streak ?? 1;
    let todayCount = parsed.todayCount ?? 0;

    if (parsed.lastActiveDate !== today) {
      todayCount = 0;
      if (parsed.lastActiveDate === yesterday) {
        streak = (parsed.streak ?? 0) + 1;
      } else if (parsed.lastActiveDate) {
        streak = 1;
      }
    }

    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      highScores: { ...DEFAULT_PROGRESS.highScores, ...(parsed.highScores || {}) },
      vocab: parsed.vocab || {},
      grammarDone: parsed.grammarDone || [],
      pinyinCompoundDone: parsed.pinyinCompoundDone || [],
      dialoguesDone: parsed.dialoguesDone || [],
      passagesDone: parsed.passagesDone || [],
      examResults: parsed.examResults || {},
      streak,
      todayCount,
      lastActiveDate: today,
    };
  } catch {
    return { ...DEFAULT_PROGRESS, lastActiveDate: getTodayStr() };
  }
}

export function saveProgress(p: UserProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    // ignore quota errors
  }
}

// SRS intervals in hours per box
const BOX_HOURS = [0, 4, 24, 72, 168];

export function applyVocabRating(
  prev: UserProgress,
  vocabId: number,
  rating: 'again' | 'hard' | 'good' | 'easy'
): UserProgress {
  const existing: VocabProgressItem = prev.vocab[vocabId] || {
    box: 0,
    nextReview: 0,
    correct: 0,
    wrong: 0,
    writtenCount: 0,
  };

  let nextBox = existing.box;
  let xpGain = 5;
  if (rating === 'again') {
    nextBox = 1;
    xpGain = 2;
  } else if (rating === 'hard') {
    nextBox = Math.max(1, existing.box);
    xpGain = 6;
  } else if (rating === 'good') {
    nextBox = Math.min(4, Math.max(1, existing.box + 1));
    xpGain = 10;
  } else {
    nextBox = Math.min(4, existing.box + 2);
    xpGain = 14;
  }

  const hours = BOX_HOURS[nextBox] || 24;
  const updated: VocabProgressItem = {
    ...existing,
    box: nextBox,
    nextReview: Date.now() + hours * 3600 * 1000,
    correct: rating === 'again' ? existing.correct : existing.correct + 1,
    wrong: rating === 'again' ? existing.wrong + 1 : existing.wrong,
  };

  return {
    ...prev,
    xp: prev.xp + xpGain,
    todayCount: prev.todayCount + 1,
    lastActiveDate: getTodayStr(),
    vocab: {
      ...prev.vocab,
      [vocabId]: updated,
    },
  };
}

export function applyWritingSuccess(prev: UserProgress, vocabId: number, mistakes: number): UserProgress {
  const existing: VocabProgressItem = prev.vocab[vocabId] || {
    box: 0,
    nextReview: 0,
    correct: 0,
    wrong: 0,
    writtenCount: 0,
  };

  // Only count as a clean mastery rep if mistakes <= 3; always reward effort XP
  const qualifiedRep = mistakes <= 3 ? 1 : 0;
  const nextWrittenCount = existing.writtenCount + qualifiedRep;
  const reachedMasteryNow = existing.writtenCount < WRITING_MASTERY_TARGET && nextWrittenCount >= WRITING_MASTERY_TARGET;

  const xpGain = reachedMasteryNow ? 25 : mistakes === 0 ? 12 : mistakes <= 2 ? 8 : 5;
  // Only promote to box 4 (Thành thạo) once the character reaches WRITING_MASTERY_TARGET reps
  const nextBox =
    nextWrittenCount >= WRITING_MASTERY_TARGET
      ? 4
      : Math.min(3, Math.max(1, existing.box, nextWrittenCount));

  return {
    ...prev,
    xp: prev.xp + xpGain,
    todayCount: prev.todayCount + 1,
    lastActiveDate: getTodayStr(),
    vocab: {
      ...prev.vocab,
      [vocabId]: {
        ...existing,
        box: nextBox,
        nextReview: Date.now() + (BOX_HOURS[nextBox] || 24) * 3600 * 1000,
        correct: existing.correct + 1,
        writtenCount: nextWrittenCount,
      },
    },
  };
}

export function getLevelInfo(xp: number): { level: number; title: string; nextXp: number; pct: number } {
  const levels = [
    { min: 0, title: 'Khởi hành (Nhập môn)' },
    { min: 150, title: 'Tân binh HSK 1' },
    { min: 400, title: 'Học giả cần mẫn' },
    { min: 800, title: 'Sứ giả Hán tự' },
    { min: 1400, title: 'Chinh phục HSK 2' },
    { min: 2200, title: 'Thư pháp gia trẻ' },
    { min: 3200, title: 'Tinh thông HSK 3' },
    { min: 4500, title: 'Đại sư Hán Ngữ 3.0' },
  ];
  let idx = 0;
  for (let i = 0; i < levels.length; i++) {
    if (xp >= levels[i].min) idx = i;
  }
  const cur = levels[idx];
  const next = levels[idx + 1];
  if (!next) return { level: idx + 1, title: cur.title, nextXp: cur.min, pct: 100 };
  const pct = Math.min(100, Math.round(((xp - cur.min) / (next.min - cur.min)) * 100));
  return { level: idx + 1, title: cur.title, nextXp: next.min, pct };
}
