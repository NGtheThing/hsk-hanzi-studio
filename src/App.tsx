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
  Image as ImageIcon,
  Download,
  RotateCcw,
  X,
} from 'lucide-react';
import { VOCAB_DATA, VocabChar } from './data/vocab';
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
import { SheetsModal } from './components/SheetsModal';
import { VOICE_OPTIONS, VoiceId, getVoicePreference, setVoicePreference, speakChinese } from './utils/audio';

type TabKey = 'home' | 'pinyin' | 'vocab' | 'grammar' | 'writing' | 'practice';

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [tab, setTab] = useState<TabKey>('home');

  // Navigation context passed between tabs
  const [vocabMode, setVocabMode] = useState<'hsk30' | 'explorer' | 'flashcard'>('hsk30');
  const [practiceSubTab, setPracticeSubTab] = useState<PracticeSubTab>('dialogues');
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [writingTarget, setWritingTarget] = useState<VocabChar | null>(null);
  const [writingHanzi, setWritingHanzi] = useState<string | null>(null);
  const [voicePref, setVoicePref] = useState<VoiceId>(() => getVoicePreference());

  // Modals
  const [inspectedChar, setInspectedChar] = useState<VocabChar | null>(null);
  const [sheetsModal, setSheetsModal] = useState<{ open: boolean; group: number }>({ open: false, group: 1 });
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleNavigate = (
    dest: 'pinyin' | 'vocab' | 'flashcard' | 'grammar' | 'writing' | 'dialogues' | 'listening' | 'exams' | 'arcade',
    opts?: { groupId?: number; topicId?: string }
  ) => {
    if (dest === 'flashcard') {
      setVocabMode('flashcard');
      setSelectedGroupId(opts?.groupId ?? null);
      setSelectedTopicId(opts?.topicId ?? null);
      setTab('vocab');
    } else if (dest === 'vocab') {
      setVocabMode(opts?.groupId || opts?.topicId ? 'explorer' : 'hsk30');
      setSelectedGroupId(opts?.groupId ?? null);
      setSelectedTopicId(opts?.topicId ?? null);
      setTab('vocab');
    } else if (dest === 'writing') {
      setSelectedGroupId(opts?.groupId ?? null);
      setWritingTarget(null);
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

  const handleRateVocab = (id: number, rating: 'again' | 'hard' | 'good' | 'easy') => {
    setProgress((prev) => applyVocabRating(prev, id, rating));
  };

  const handleWritingComplete = (vocabId: number, mistakes: number) => {
    setProgress((prev) => applyWritingSuccess(prev, vocabId, mistakes));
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

  const handlePracticeWrite = (item: VocabChar) => {
    setWritingTarget(item);
    setWritingHanzi(null);
    setTab('writing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeWriteChar = (hanzi: string) => {
    setWritingTarget(null);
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
      setSelectedGroupId(null);
      setSelectedTopicId(null);
    }
    setTab(nextTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-rice-paper flex flex-col">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E7DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => switchTab('home')}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-[#C83E2B] text-[#FAF7F2] font-hanzi text-2xl font-bold flex items-center justify-center shadow-sm group-hover:rotate-[-4deg] transition-transform shrink-0">
              汉
            </div>
            <div className="text-left whitespace-nowrap">
              <div className="text-base font-extrabold tracking-tight text-[#1C1917] leading-none">
                HánNgữ <span className="text-[#C83E2B]">3.0</span>
              </div>
              <div className="text-[11px] font-medium text-[#78716C] leading-tight mt-0.5">
                HSK 1–3 Studio
              </div>
            </div>
          </button>

          {/* Desktop Nav (1024px+) */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/80 p-1 rounded-2xl border border-[#E7DDD0] shrink-0">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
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

          {/* Right Status & Tools */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-[#E7DDD0] text-xs font-extrabold text-[#1C1917] whitespace-nowrap"
              title="Chuỗi ngày học liên tiếp & điểm XP"
            >
              <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500 shrink-0" />
              <span>{progress.streak}</span>
              <span className="text-[#D6CEC2]">|</span>
              <span className="text-[#C98A1C]">{progress.xp} XP</span>
            </div>

            <button
              type="button"
              onClick={() => setSheetsModal({ open: true, group: selectedGroupId || 1 })}
              className="p-2 rounded-xl bg-white border border-[#E7DDD0] text-[#57534E] hover:text-[#C83E2B] hover:border-[#C83E2B]/40 transition cursor-pointer"
              title="Xem 15 tờ ảnh gốc HSK 1-3"
            >
              <ImageIcon className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }))}
              className="p-2 rounded-xl bg-white border border-[#E7DDD0] text-[#57534E] hover:text-[#1C1917] transition cursor-pointer"
              title={progress.soundEnabled ? 'Tắt hiệu ứng âm thanh' : 'Bật hiệu ứng âm thanh'}
            >
              {progress.soundEnabled ? <Volume2 className="w-4 h-4 text-[#1F6F5B]" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="p-2 rounded-xl bg-white border border-[#E7DDD0] text-[#57534E] hover:text-[#1C1917] transition cursor-pointer"
              title="Cài đặt hiển thị & Sao lưu tiến độ"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 pb-24 lg:pb-10">
        {tab === 'home' && (
          <DashboardView
            progress={progress}
            onNavigate={handleNavigate}
            onOpenSheets={(g = 1) => setSheetsModal({ open: true, group: g })}
            onInspectChar={(id) => {
              const found = VOCAB_DATA.find((v) => v.id === id);
              if (found) setInspectedChar(found);
            }}
          />
        )}

        {tab === 'pinyin' && (
          <PinyinView
            progress={progress}
            onSkipBasics={(skipped) => setProgress((p) => ({ ...p, skippedPinyinBasics: skipped }))}
            onCompleteBasics={() =>
              setProgress((p) => ({
                ...p,
                pinyinBasicsDone: true,
                xp: p.pinyinBasicsDone ? p.xp : p.xp + 30,
              }))
            }
            onCompleteCompoundDrill={handleCompleteCompoundDrill}
          />
        )}

        {tab === 'vocab' && (
          <VocabView
            initialMode={vocabMode}
            initialGroupId={selectedGroupId}
            initialTopicId={selectedTopicId}
            progress={progress}
            onRateVocab={handleRateVocab}
            onInspectChar={(item) => setInspectedChar(item)}
            onPracticeWriteChar={handlePracticeWriteChar}
            onPracticeWrite={handlePracticeWrite}
          />
        )}

        {tab === 'grammar' && (
          <GrammarView
            completedIds={progress.grammarDone}
            soundEnabled={progress.soundEnabled}
            onCompleteGrammar={handleCompleteGrammar}
            onInspectChar={(item) => setInspectedChar(item)}
          />
        )}

        {tab === 'writing' && (
          <WritingView
            initialChar={writingTarget}
            initialHanzi={writingHanzi}
            initialGroupId={selectedGroupId}
            progress={progress}
            onWritingComplete={handleWritingComplete}
          />
        )}

        {tab === 'practice' && (
          <PracticeHubView
            initialSubTab={practiceSubTab}
            progress={progress}
            onCompleteDialogue={handleCompleteDialogue}
            onCompletePassage={handleCompletePassage}
            onFinishExam={handleFinishExam}
            onAddXp={handleAddXp}
          />
        )}
      </main>

      {/* Mobile & Tablet Bottom Navigation (6 crisp tabs) */}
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

      {/* Character Detail Modal */}
      <CharDetailModal
        item={inspectedChar}
        progress={inspectedChar ? progress.vocab[inspectedChar.id] : undefined}
        showToneColors={progress.showToneColors}
        showHanViet={progress.showHanViet}
        onClose={() => setInspectedChar(null)}
        onPracticeWrite={handlePracticeWrite}
        onMarkMastered={(id) => handleRateVocab(id, 'easy')}
      />

      {/* Original 15 Sheets Modal */}
      <SheetsModal
        key={sheetsModal.group}
        open={sheetsModal.open}
        initialGroup={sheetsModal.group}
        onClose={() => setSheetsModal((s) => ({ ...s, open: false }))}
        onJumpToGroup={(groupId, mode) => handleNavigate(mode, { groupId })}
      />

      {/* Settings & Progress Backup Modal */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl p-6 border border-[#EDE5D8] shadow-2xl space-y-5 animate-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#1C1917]">Cài đặt học tập</h3>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="p-1.5 rounded-xl hover:bg-[#FAF7F2] text-[#78716C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="p-3 rounded-2xl bg-[#FAF7F2] space-y-2">
                <div className="font-bold text-[#1C1917]">Giọng đọc tiếng Trung (Neural Bắc Kinh)</div>
                <div className="grid grid-cols-1 gap-1.5">
                  {VOICE_OPTIONS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setVoicePref(v.id);
                        setVoicePreference(v.id);
                        speakChinese('你好，我是你的中文老师！', 0.88, v.id);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex items-center justify-between ${
                        voicePref === v.id
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-white text-[#1C1917] border-[#E7DDD0] hover:border-[#C83E2B]'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-extrabold">{v.label}</div>
                        <div className={`text-[11px] ${voicePref === v.id ? 'text-white/75' : 'text-[#78716C]'}`}>
                          {v.desc}
                        </div>
                      </div>
                      <Volume2 className="w-4 h-4 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF7F2] cursor-pointer">
                <div>
                  <div className="font-bold text-[#1C1917]">Tô màu Pinyin theo Thanh điệu</div>
                  <div className="text-xs text-[#78716C]">Đỏ (1), Xanh lá (2), Xanh dương (3), Tím (4)</div>
                </div>
                <input
                  type="checkbox"
                  checked={progress.showToneColors}
                  onChange={(e) => setProgress((p) => ({ ...p, showToneColors: e.target.checked }))}
                  className="w-4 h-4 accent-[#C83E2B]"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF7F2] cursor-pointer">
                <div>
                  <div className="font-bold text-[#1C1917]">Hiển thị âm Hán Việt</div>
                  <div className="text-xs text-[#78716C]">Giúp người Việt ghi nhớ mặt chữ nhanh gấp 2 lần</div>
                </div>
                <input
                  type="checkbox"
                  checked={progress.showHanViet}
                  onChange={(e) => setProgress((p) => ({ ...p, showHanViet: e.target.checked }))}
                  className="w-4 h-4 accent-[#1F6F5B]"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF7F2] cursor-pointer">
                <div>
                  <div className="font-bold text-[#1C1917]">Bỏ qua phần Pinyin cơ bản</div>
                  <div className="text-xs text-[#78716C]">Vào thẳng luyện ghép âm nếu bạn đã biết đọc Pinyin</div>
                </div>
                <input
                  type="checkbox"
                  checked={progress.skippedPinyinBasics}
                  onChange={(e) => setProgress((p) => ({ ...p, skippedPinyinBasics: e.target.checked }))}
                  className="w-4 h-4 accent-[#1F6F5B]"
                />
              </label>

              <div className="p-3 rounded-2xl bg-[#FAF7F2] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#1C1917]">Mục tiêu mỗi ngày</div>
                  <div className="text-xs text-[#78716C]">Số lượt thẻ/bài tập mỗi ngày</div>
                </div>
                <select
                  value={progress.dailyGoal}
                  onChange={(e) => setProgress((p) => ({ ...p, dailyGoal: Number(e.target.value) }))}
                  className="px-3 py-1.5 rounded-xl bg-white border border-[#E7DDD0] text-xs font-bold cursor-pointer"
                >
                  <option value={10}>Nhẹ nhàng (10)</option>
                  <option value={15}>Tiêu chuẩn (15)</option>
                  <option value={35}>1 Nhóm/ngày (35)</option>
                  <option value={50}>Tăng tốc (50)</option>
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F3EDE3] flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExportProgress}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#1F6F5B] text-white text-xs font-bold hover:bg-[#175746] cursor-pointer"
              >
                <Download className="w-4 h-4" /> Xuất file sao lưu tiến độ
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Bạn có chắc chắn muốn đặt lại toàn bộ tiến độ học tập không?')) {
                    setProgress({ ...DEFAULT_PROGRESS, lastActiveDate: getTodayStr() });
                    setSettingsOpen(false);
                  }
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-red-50 text-red-700 text-xs font-bold hover:bg-red-100 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Đặt lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
