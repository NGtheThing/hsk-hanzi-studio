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
  onToggleExercisePinyin: () => void;
  onToggleExerciseVi: () => void;
  onCompleteDialogue: (id: string) => void;
  onCompletePassage: (id: string) => void;
  onFinishExam: (examId: string, score: number, maxScore: number, passed: boolean) => void;
  onAddXp: (amount: number, highScoreUpdate?: Partial<UserProgress['highScores']>) => void;
}

export const PracticeHubView: React.FC<PracticeHubViewProps> = ({
  initialSubTab = 'dialogues',
  progress,
  onToggleExercisePinyin,
  onToggleExerciseVi,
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
    { id: 'dialogues', label: 'Hội thoại', icon: <MessageSquareText className="w-4 h-4 shrink-0" /> },
    { id: 'listening', label: 'Nghe hiểu', icon: <Headphones className="w-4 h-4 shrink-0" /> },
    { id: 'exams', label: 'Thi thử (15)', icon: <ClipboardCheck className="w-4 h-4 shrink-0" /> },
    { id: 'arcade', label: 'Mini-Game', icon: <Gamepad2 className="w-4 h-4 shrink-0" /> },
  ];

  return (
    <div className="space-y-4 pb-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-2xl bg-white border border-[#EDE5D8]">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSub(t.id)}
            className={`py-2 px-2.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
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
          showPinyin={progress.exerciseShowPinyin}
          showVi={progress.exerciseShowVi}
          onTogglePinyin={onToggleExercisePinyin}
          onToggleVi={onToggleExerciseVi}
          onCompleteDialogue={onCompleteDialogue}
        />
      )}

      {sub === 'listening' && (
        <ListeningView
          completedIds={progress.passagesDone}
          soundEnabled={progress.soundEnabled}
          showPinyin={progress.exerciseShowPinyin}
          showVi={progress.exerciseShowVi}
          onTogglePinyin={onToggleExercisePinyin}
          onToggleVi={onToggleExerciseVi}
          onCompletePassage={onCompletePassage}
        />
      )}

      {sub === 'exams' && (
        <ExamView
          examResults={progress.examResults}
          soundEnabled={progress.soundEnabled}
          showPinyin={progress.exerciseShowPinyin}
          showVi={progress.exerciseShowVi}
          onTogglePinyin={onToggleExercisePinyin}
          onToggleVi={onToggleExerciseVi}
          onFinishExam={onFinishExam}
        />
      )}

      {sub === 'arcade' && (
        <ArcadeView
          progress={progress}
          showPinyin={progress.exerciseShowPinyin}
          showVi={progress.exerciseShowVi}
          onTogglePinyin={onToggleExercisePinyin}
          onToggleVi={onToggleExerciseVi}
          onAddXp={onAddXp}
        />
      )}
    </div>
  );
};
