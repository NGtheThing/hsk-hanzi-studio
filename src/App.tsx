import React, { useEffect, useState } from 'react';
import {
  Home,
  Mic,
  Layers,
  BookOpen,
  PenTool,
  ClipboardCheck,
  Flame,
  Volume2,
  VolumeX,
  Settings,
  Download,
  RotateCcw,
  X,
} from 'lucide-react';
import { HskWord } from './data/hskWords';
import {
  UserProgress,
  loadProgress,
  saveProgress,
  applyVocabRating,
  applyWritingSuccess,
  DEFAULT_PROGRESS,
  getTodayStr,
} from './utils/storage';
import { DashboardView } from './components/DashboardView';
import { PinyinView } from './components/PinyinView';
import { VocabView } from './components/VocabView';
import { GrammarView } from './components/GrammarView';
import { WritingView } from './components/WritingView';
import { PracticeHubView, PracticeSubTab } from './components/PracticeHubView';
import { CharDetailModal } from './components/CharDetailModal';
import { VOICE_OPTIONS, VoiceId, getVoicePreference, setVoicePreference, speakChinese } from './utils/audio';

type TabKey = 'home' | 'pinyin' | 'vocab' | 'grammar' | 'writing' | 'practice';

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [tab, setTab] = useState<TabKey>('home');

  // Navigation context
  const [vocabMode, setVocabMode] = useState<'list' | 'flashcard'>('list');
  const [selectedHsk, setSelectedHsk] = useState<0 | 1 | 2 | 3>(0);
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');
  const [writingHsk, setWritingHsk] = useState<1 | 2 | 3>(1);
  const [writingUnit, setWritingUnit] = useState<number | null>(null);
  const [writingHanzi, setWritingHanzi] = useState<string | null>(null);
  const [practiceSubTab, setPracticeSubTab] = useState<PracticeSubTab>('dialogues');
  const [voicePref, setVoicePref] = useState<VoiceId>(() => getVoicePreference());

  // Modals
  const [inspectedWord, setInspectedWord] = useState<HskWord | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleNavigate = (
    dest: 'pinyin' | 'vocab' | 'flashcard' | 'grammar' | 'writing' | 'dialogues' | 'listening' | 'exams' | 'arcade',
    opts?: { hsk?: 1 | 2 | 3; unit?: number }
  ) => {
    if (dest === 'flashcard' || dest === 'vocab') {
      setVocabMode(dest === 'flashcard' ? 'flashcard' : 'list');
      setSelectedHsk(opts?.hsk ?? 0);
      setSelectedUnit(opts?.unit ?? 'all');
      setTab('vocab');
    } else if (dest === 'writing') {
      setWritingHsk(opts?.hsk ?? 1);
      setWritingUnit(opts?.unit ?? null);
      setWritingHanzi(null);
      setTab('writing');
    } else if (dest === 'dialogues' || dest === 'listening' || dest === 'exams' || dest === 'arcade') {
      setPracticeSubTab(dest);
      setTab('practice');
    } else {
      setTab(dest);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // All 2,245 official HSK 3.0 word SRS records live under key 10000 + word.id
  const handleRateVocab = (wordId: number, rating: 'again' | 'hard' | 'good' | 'easy') => {
    setProgress((prev) => applyVocabRating(prev, 10000 + wordId, rating));
  };

  // All 899 writable HSK 3.0 characters live under IDs 20001+
  const handleWritingComplete = (charId: number, mistakes: number) => {
    setProgress((prev) => applyWritingSuccess(prev, charId, mistakes));
  };

  const handleCompleteGrammar = (grammarId: string) => {
    setProgress((prev) => {
      if (prev.grammarDone.includes(grammarId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 30,
        todayCount: prev.todayCount + 1,
        lastActiveDate: getTodayStr(),
        grammarDone: [...prev.grammarDone, grammarId],
      };
    });
  };

  const handleCompleteDialogue = (id: string) => {
    setProgress((prev) => {
      if (prev.dialoguesDone.includes(id)) return prev;
      return {
        ...prev,
        xp: prev.xp + 30,
        todayCount: prev.todayCount + 1,
        lastActiveDate: getTodayStr(),
        dialoguesDone: [...prev.dialoguesDone, id],
      };
    });
  };

  const handleCompletePassage = (id: string) => {
    setProgress((prev) => {
      if (prev.passagesDone.includes(id)) return prev;
      return {
        ...prev,
        xp: prev.xp + 35,
        todayCount: prev.todayCount + 1,
        lastActiveDate: getTodayStr(),
        passagesDone: [...prev.passagesDone, id],
      };
    });
  };

  const handleFinishExam = (examId: string, score: number, maxScore: number, passed: boolean) => {
    setProgress((prev) => {
      const old = prev.examResults[examId];
      return {
        ...prev,
        xp: prev.xp + (passed ? 60 : 25),
        todayCount: prev.todayCount + 3,
        lastActiveDate: getTodayStr(),
        examResults: {
          ...prev.examResults,
          [examId]: {
            bestScore: Math.max(old?.bestScore ?? 0, score),
            maxScore,
            passed: (old?.passed ?? false) || passed,
            attempts: (old?.attempts ?? 0) + 1,
            lastDate: getTodayStr(),
          },
        },
      };
    });
  };

  const handleCompleteCompoundDrill = (drillId: string) => {
    setProgress((prev) => {
      if (prev.pinyinCompoundDone.includes(drillId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 25,
        todayCount: prev.todayCount + 1,
        lastActiveDate: getTodayStr(),
        pinyinCompoundDone: [...prev.pinyinCompoundDone, drillId],
      };
    });
  };

  const handleAddXp = (amount: number, highScoreUpdate?: Partial<UserProgress['highScores']>) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + amount,
      todayCount: prev.todayCount + 1,
      lastActiveDate: getTodayStr(),
      highScores: highScoreUpdate ? { ...prev.highScores, ...highScoreUpdate } : prev.highScores,
    }));
  };

  const handlePracticeWriteChar = (hanzi: string) => {
    setWritingHanzi(hanzi);
    setTab('writing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExportProgress = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hanngu-hsk3-backup-${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const navItems: { id: TabKey; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Lộ trình', shortLabel: 'Lộ trình', icon: <Home className="w-4 h-4 shrink-0" /> },
    { id: 'pinyin', label: 'Phát âm', shortLabel: 'Phát âm', icon: <Mic className="w-4 h-4 shrink-0" /> },
    { id: 'vocab', label: 'Từ vựng', shortLabel: 'Từ vựng', icon: <Layers className="w-4 h-4 shrink-0" /> },
    { id: 'grammar', label: 'Ngữ pháp', shortLabel: 'Ngữ pháp', icon: <BookOpen className="w-4 h-4 shrink-0" /> },
    { id: 'writing', label: 'Luyện viết', shortLabel: 'Viết', icon: <PenTool className="w-4 h-4 shrink-0" /> },
    { id: 'practice', label: 'Thi & Nghe', shortLabel: 'Thi/Nghe', icon: <ClipboardCheck className="w-4 h-4 shrink-0" /> },
  ];

  const switchTab = (nextTab: TabKey) => {
    if (nextTab === 'vocab') {
      setSelectedHsk(0);
      setSelectedUnit('all');
    }
    setTab(nextTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-rice-paper flex flex-col">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => switchTab('home')}
            className="flex items-center gap-2 cursor-pointer group shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-[#C83E2B] text-[#FAF7F2] font-hanzi text-xl font-bold flex items-center justify-center shadow-xs group-hover:rotate-[-4deg] transition-transform shrink-0">
              汉
            </div>
            <div className="text-left whitespace-nowrap">
              <div className="text-sm font-extrabold tracking-tight text-[#1C1917] leading-none">
                HánNgữ <span className="text-[#C83E2B]">3.0</span>
              </div>
              <div className="text-[10px] font-semibold text-[#78716C] mt-0.5">HSK 1–3 · 2.245 từ</div>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1 bg-white/80 p-1 rounded-2xl border border-[#E7DDD0] shrink-0">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#C83E2B] text-white shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF7F2]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-[#E7DDD0] text-xs font-extrabold text-[#1C1917] whitespace-nowrap">
              <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500 shrink-0" />
              <span>{progress.streak}</span>
              <span className="text-[#D6CEC2]">|</span>
              <span className="text-[#C98A1C]">{progress.xp} XP</span>
            </div>

            <button
              type="button"
              onClick={() => setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }))}
              className="p-2 rounded-xl bg-white border border-[#E7DDD0] text-[#57534E] hover:text-[#1C1917] transition cursor-pointer"
              title={progress.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            >
              {progress.soundEnabled ? <Volume2 className="w-4 h-4 text-[#1F6F5B]" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="p-2 rounded-xl bg-white border border-[#E7DDD0] text-[#57534E] hover:text-[#1C1917] transition cursor-pointer"
              title="Cài đặt"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-4 pb-24 lg:pb-10">
        {tab === 'home' && (
          <DashboardView
            progress={progress}
            onNavigate={handleNavigate}
            onSkipPinyin={() => setProgress((p) => ({ ...p, skippedPinyinBasics: true }))}
            onInspectWord={(word) => setInspectedWord(word)}
          />
        )}

        {tab === 'pinyin' && (
          <PinyinView
            progress={progress}
            showVi={progress.exerciseShowVi}
            onToggleVi={() => setProgress((p) => ({ ...p, exerciseShowVi: !p.exerciseShowVi }))}
            onSkipBasics={(skipped) => setProgress((p) => ({ ...p, skippedPinyinBasics: skipped }))}
            onCompleteBasics={() =>
              setProgress((p) => ({
                ...p,
                pinyinBasicsDone: true,
                xp: p.pinyinBasicsDone ? p.xp : p.xp + 30,
              }))
            }
            onCompleteCompoundDrill={handleCompleteCompoundDrill}
            onInspectWord={(word) => setInspectedWord(word)}
          />
        )}

        {tab === 'vocab' && (
          <VocabView
            initialMode={vocabMode}
            initialHsk={selectedHsk}
            initialUnit={selectedUnit}
            progress={progress}
            onRateVocab={handleRateVocab}
            onInspectWord={(word) => setInspectedWord(word)}
            onPracticeWriteChar={handlePracticeWriteChar}
          />
        )}

        {tab === 'grammar' && (
          <GrammarView
            completedIds={progress.grammarDone}
            soundEnabled={progress.soundEnabled}
            showPinyin={progress.exerciseShowPinyin}
            showVi={progress.exerciseShowVi}
            onTogglePinyin={() => setProgress((p) => ({ ...p, exerciseShowPinyin: !p.exerciseShowPinyin }))}
            onToggleVi={() => setProgress((p) => ({ ...p, exerciseShowVi: !p.exerciseShowVi }))}
            onCompleteGrammar={handleCompleteGrammar}
            onInspectWord={(word) => setInspectedWord(word)}
          />
        )}

        {tab === 'writing' && (
          <WritingView
            initialHanzi={writingHanzi}
            initialHsk={writingHsk}
            initialUnit={writingUnit}
            progress={progress}
            onWritingComplete={handleWritingComplete}
          />
        )}

        {tab === 'practice' && (
          <PracticeHubView
            initialSubTab={practiceSubTab}
            progress={progress}
            onToggleExercisePinyin={() => setProgress((p) => ({ ...p, exerciseShowPinyin: !p.exerciseShowPinyin }))}
            onToggleExerciseVi={() => setProgress((p) => ({ ...p, exerciseShowVi: !p.exerciseShowVi }))}
            onCompleteDialogue={handleCompleteDialogue}
            onCompletePassage={handleCompletePassage}
            onFinishExam={handleFinishExam}
            onAddXp={handleAddXp}
          />
        )}
      </main>

      {/* Mobile & Tablet Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7DDD0] px-1.5 py-1.5 grid grid-cols-6 gap-0.5">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => switchTab(item.id)}
            className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold transition cursor-pointer ${
              tab === item.id ? 'text-[#C83E2B] bg-[#C83E2B]/8' : 'text-[#78716C]'
            }`}
          >
            {item.icon}
            <span className="mt-0.5 truncate max-w-full px-0.5">{item.shortLabel}</span>
          </button>
        ))}
      </nav>

      {/* Unified HSK 3.0 Word Detail Modal */}
      <CharDetailModal
        word={inspectedWord}
        progress={inspectedWord ? progress.vocab[10000 + inspectedWord.id] : undefined}
        showToneColors={progress.showToneColors}
        showHanViet={progress.showHanViet}
        onClose={() => setInspectedWord(null)}
        onPracticeWriteChar={handlePracticeWriteChar}
        onMarkMastered={(wordId) => handleRateVocab(wordId, 'easy')}
      />

      {/* Settings Modal */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl p-5 border border-[#EDE5D8] shadow-2xl space-y-4 animate-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#1C1917]">Cài đặt</h3>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="p-1.5 rounded-xl hover:bg-[#FAF7F2] text-[#78716C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="p-3 rounded-2xl bg-[#FAF7F2] space-y-2">
                <div className="text-xs font-extrabold text-[#57534E]">Giọng đọc Bắc Kinh</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {VOICE_OPTIONS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setVoicePref(v.id);
                        setVoicePreference(v.id);
                        speakChinese('你好！', 0.88, v.id);
                      }}
                      className={`py-2 px-2 rounded-xl border text-center text-xs font-bold transition cursor-pointer ${
                        voicePref === v.id
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-white text-[#1C1917] border-[#E7DDD0]'
                      }`}
                    >
                      {v.shortLabel}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF7F2] cursor-pointer">
                <span className="text-xs font-bold text-[#1C1917]">Hiện Pinyin trong bài tập</span>
                <input
                  type="checkbox"
                  checked={progress.exerciseShowPinyin}
                  onChange={(e) => setProgress((p) => ({ ...p, exerciseShowPinyin: e.target.checked }))}
                  className="w-4 h-4 accent-[#C83E2B]"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF7F2] cursor-pointer">
                <span className="text-xs font-bold text-[#1C1917]">Hiện dịch Tiếng Việt trong bài tập</span>
                <input
                  type="checkbox"
                  checked={progress.exerciseShowVi}
                  onChange={(e) => setProgress((p) => ({ ...p, exerciseShowVi: e.target.checked }))}
                  className="w-4 h-4 accent-[#1F6F5B]"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF7F2] cursor-pointer">
                <span className="text-xs font-bold text-[#1C1917]">Tô màu thanh điệu Pinyin</span>
                <input
                  type="checkbox"
                  checked={progress.showToneColors}
                  onChange={(e) => setProgress((p) => ({ ...p, showToneColors: e.target.checked }))}
                  className="w-4 h-4 accent-[#C83E2B]"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF7F2] cursor-pointer">
                <span className="text-xs font-bold text-[#1C1917]">Hiện âm Hán Việt</span>
                <input
                  type="checkbox"
                  checked={progress.showHanViet}
                  onChange={(e) => setProgress((p) => ({ ...p, showHanViet: e.target.checked }))}
                  className="w-4 h-4 accent-[#1F6F5B]"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF7F2] cursor-pointer">
                <span className="text-xs font-bold text-[#1C1917]">Bỏ qua Pinyin cơ bản</span>
                <input
                  type="checkbox"
                  checked={progress.skippedPinyinBasics}
                  onChange={(e) => setProgress((p) => ({ ...p, skippedPinyinBasics: e.target.checked }))}
                  className="w-4 h-4 accent-[#1F6F5B]"
                />
              </label>

              <div className="p-3 rounded-2xl bg-[#FAF7F2] flex items-center justify-between">
                <span className="text-xs font-bold text-[#1C1917]">Mục tiêu mỗi ngày</span>
                <select
                  value={progress.dailyGoal}
                  onChange={(e) => setProgress((p) => ({ ...p, dailyGoal: Number(e.target.value) }))}
                  className="px-2.5 py-1 rounded-xl bg-white border border-[#E7DDD0] text-xs font-bold cursor-pointer"
                >
                  <option value={10}>10 lượt</option>
                  <option value={15}>15 lượt</option>
                  <option value={30}>30 lượt</option>
                  <option value={50}>50 lượt</option>
                </select>
              </div>
            </div>

            <div className="pt-2 border-t border-[#F3EDE3] flex gap-2">
              <button
                type="button"
                onClick={handleExportProgress}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#1F6F5B] text-white text-xs font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Sao lưu
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Đặt lại toàn bộ tiến độ học tập?')) {
                    setProgress({ ...DEFAULT_PROGRESS, lastActiveDate: getTodayStr() });
                    setSettingsOpen(false);
                  }
                }}
                className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-red-50 text-red-700 text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Đặt lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
