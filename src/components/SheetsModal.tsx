import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Layers, PenTool } from 'lucide-react';
import { GROUPS } from '../data/vocab';

interface SheetsModalProps {
  open: boolean;
  initialGroup?: number;
  onClose: () => void;
  onJumpToGroup: (groupId: number, mode: 'flashcard' | 'writing') => void;
}

export const SheetsModal: React.FC<SheetsModalProps> = ({
  open,
  initialGroup = 1,
  onClose,
  onJumpToGroup,
}) => {
  const [groupIdx, setGroupIdx] = useState(Math.max(1, Math.min(15, initialGroup)));

  if (!open) return null;

  const current = GROUPS.find((g) => g.id === groupIdx) || GROUPS[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl border border-[#E7DDD0] flex flex-col max-h-[94vh] animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-[#EDE5D8]">
          <div>
            <h3 className="font-bold text-[#1C1917] text-base">
              Bảng minh họa gốc — {current.title}
            </h3>
            <p className="text-xs text-[#78716C]">
              Tờ {current.id} / 15 từ bộ tài liệu HSK 1–3 (3.0) của bạn
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToGroup(current.id, 'flashcard');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#C83E2B] text-white text-xs font-semibold hover:bg-[#B23422] transition cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              Học Flashcard nhóm này
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToGroup(current.id, 'writing');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1F6F5B] text-white text-xs font-semibold hover:bg-[#175746] transition cursor-pointer"
            >
              <PenTool className="w-3.5 h-3.5" />
              Luyện viết
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-[#F3EDE3] text-[#57534E] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sheet selector strip */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#F5EFE6] overflow-x-auto border-b border-[#EDE5D8]">
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroupIdx(g.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 transition cursor-pointer ${
                g.id === groupIdx
                  ? 'bg-[#C83E2B] text-white shadow-xs'
                  : 'bg-white text-[#57534E] hover:bg-[#EDE5D8]'
              }`}
            >
              Tờ {g.id}
            </button>
          ))}
        </div>

        {/* Image viewport */}
        <div className="relative flex-1 overflow-auto bg-[#292524]/5 flex items-center justify-center p-3 sm:p-5">
          <button
            type="button"
            disabled={groupIdx <= 1}
            onClick={() => setGroupIdx((i) => Math.max(1, i - 1))}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-white/95 shadow-lg border border-[#E7DDD0] text-[#1C1917] disabled:opacity-30 hover:bg-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <img
            src={current.sheetUrl}
            alt={current.title}
            className="max-h-[70vh] w-auto rounded-2xl shadow-lg border border-[#E7DDD0] object-contain"
          />

          <button
            type="button"
            disabled={groupIdx >= 15}
            onClick={() => setGroupIdx((i) => Math.min(15, i + 1))}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-white/95 shadow-lg border border-[#E7DDD0] text-[#1C1917] disabled:opacity-30 hover:bg-white cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
