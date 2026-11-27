import React, { useEffect, useState } from 'react';
import { MessageSquareText, Headphones, ClipboardCheck, Gamepad2 } from 'lucide-react';
import { UserProgress } from '../utils/storage';
import { DialogueView } from './DialogueView';
import { ListeningView } from './ListeningView';
import { ExamView } from './ExamView';
import { ArcadeView } from './ArcadeView';

export type PracticeSubTab = 'dialogues' | 'listening' | 'exams' | 'arcade';

interface PracticeHubViewProps {
  initialSubTab?: PracticeSubTab;
  progress: UserProgress;
  onCompleteDialogue: (id: string) => void;
  onCompletePassage: (id: string) => void;
  onFinishExam: (examId: string, score: number, maxScore: number, passed: boolean) => void;
  onAddXp: (amount: number, highScoreUpdate?: Partial<UserProgress['highScores']>) => void;
}

export const PracticeHubView: React.FC<PracticeHubViewProps> = ({
  initialSubTab = 'dialogues',
  progress,
  onCompleteDialogue,
  onCompletePassage,
  onFinishExam,
  onAddXp,
}) => {
  const [sub, setSub] = useState<PracticeSubTab>(initialSubTab);

  useEffect(() => {
    setSub(initialSubTab);
  }, [initialSubTab]);

  const tabs: { id: PracticeSubTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dialogues', label: 'Hội thoại đục lỗ', icon: <MessageSquareText className="w-4 h-4 shrink-0" /> },
    { id: 'listening', label: 'Nghe đoạn văn', icon: <Headphones className="w-4 h-4 shrink-0" /> },
    { id: 'exams', label: 'Thi thử HSK (15 đề)', icon: <ClipboardCheck className="w-4 h-4 shrink-0" /> },
    { id: 'arcade', label: 'Mini-Game (4)', icon: <Gamepad2 className="w-4 h-4 shrink-0" /> },
  ];

  return (
    <div className="space-y-5 pb-8">
      {/* Unified Sub-Tab Pill Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-white border border-[#EDE5D8] shadow-2xs">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSub(t.id)}
            className={`py-2.5 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
              sub === t.id
                ? 'bg-[#C83E2B] text-white shadow-xs'
                : 'text-[#57534E] hover:bg-[#FAF7F2] hover:text-[#1C1917]'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {sub === 'dialogues' && (
        <DialogueView
          completedIds={progress.dialoguesDone}
          soundEnabled={progress.soundEnabled}
          onCompleteDialogue={onCompleteDialogue}
        />
      )}

      {sub === 'listening' && (
        <ListeningView
          completedIds={progress.passagesDone}
          soundEnabled={progress.soundEnabled}
          onCompletePassage={onCompletePassage}
        />
      )}

      {sub === 'exams' && (
        <ExamView
          examResults={progress.examResults}
          soundEnabled={progress.soundEnabled}
          onFinishExam={onFinishExam}
        />
      )}

      {sub === 'arcade' && <ArcadeView progress={progress} onAddXp={onAddXp} />}
    </div>
  );
};
