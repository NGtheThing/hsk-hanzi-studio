import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface ExerciseDisplayTogglesProps {
  showPinyin: boolean;
  showVi: boolean;
  onTogglePinyin?: () => void;
  onToggleVi?: () => void;
  hidePinyinToggle?: boolean;
  hideViToggle?: boolean;
}

export const ExerciseDisplayToggles: React.FC<ExerciseDisplayTogglesProps> = ({
  showPinyin,
  showVi,
  onTogglePinyin,
  onToggleVi,
  hidePinyinToggle = false,
  hideViToggle = false,
}) => {
  return (
    <div className="inline-flex items-center gap-1.5 flex-wrap">
      {!hidePinyinToggle && onTogglePinyin && (
        <button
          type="button"
          onClick={onTogglePinyin}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
            showPinyin
              ? 'bg-[#C83E2B]/10 border-[#C83E2B]/35 text-[#C83E2B]'
              : 'bg-[#FAF7F2] border-[#E7DDD0] text-[#78716C]'
          }`}
          title={showPinyin ? 'Đang hiện Pinyin — bấm để ẩn' : 'Đang ẩn Pinyin — bấm để hiện'}
        >
          {showPinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Pinyin</span>
        </button>
      )}
      {!hideViToggle && onToggleVi && (
        <button
          type="button"
          onClick={onToggleVi}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
            showVi
              ? 'bg-[#1F6F5B]/12 border-[#1F6F5B]/35 text-[#1F6F5B]'
              : 'bg-[#FAF7F2] border-[#E7DDD0] text-[#78716C]'
          }`}
          title={showVi ? 'Đang hiện dịch Tiếng Việt — bấm để ẩn' : 'Đang ẩn dịch Tiếng Việt — bấm để hiện'}
        >
          {showVi ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Tiếng Việt</span>
        </button>
      )}
    </div>
  );
};
