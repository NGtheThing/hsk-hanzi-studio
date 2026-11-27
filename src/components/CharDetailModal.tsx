import React, { useEffect } from 'react';
import { X, Volume2, PenTool, CheckCircle2, Sparkles, BookOpen, Snail } from 'lucide-react';
import { VocabChar, GROUPS, TOPICS } from '../data/vocab';
import { TONE_META } from '../utils/tones';
import { speakChinese } from '../utils/audio';
import { HanziStrokeBox, StrokeStepsStrip } from './HanziStrokeBox';
import { VocabProgressItem } from '../utils/storage';

interface CharDetailModalProps {
  item: VocabChar | null;
  progress?: VocabProgressItem;
  showToneColors: boolean;
  showHanViet: boolean;
  onClose: () => void;
  onPracticeWrite: (item: VocabChar) => void;
  onMarkMastered: (id: number) => void;
}

export const CharDetailModal: React.FC<CharDetailModalProps> = ({
  item,
  progress,
  showToneColors,
  showHanViet,
  onClose,
  onPracticeWrite,
  onMarkMastered,
}) => {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  const toneMeta = TONE_META[item.tone];
  const groupInfo = GROUPS.find((g) => g.id === item.group);
  const topicInfo = TOPICS.find((t) => t.id === item.topic);
  const box = progress?.box ?? 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#E7DDD0] overflow-hidden animate-pop my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-[#EDE5D8]">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#C83E2B]/10 text-[#C83E2B]">
              HSK {item.hsk}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F3EDE3] text-[#57534E]">
              Nhóm {item.group}
            </span>
            {topicInfo && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#1F6F5B]/10 text-[#1F6F5B]">
                {topicInfo.emoji} {topicInfo.label}
              </span>
            )}
            <span className="text-xs text-[#78716C]">{item.strokes} nét</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-[#F3EDE3] text-[#57534E] transition cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-5 items-start">
            {/* Animated Stroke Box */}
            <div className="flex flex-col items-center">
              <HanziStrokeBox char={item.hanzi} size={196} mode="view" autoPlay />
            </div>

            {/* Info column */}
            <div className="space-y-3.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`text-3xl font-bold tracking-tight ${
                        showToneColors ? toneMeta.textClass : 'text-[#1C1917]'
                      }`}
                    >
                      {item.pinyin}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-lg border ${toneMeta.bgClass} ${toneMeta.textClass} ${toneMeta.borderClass}`}
                    >
                      {toneMeta.name}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-[#1C1917] mt-1">{item.meaning}</h2>
                  {showHanViet && (
                    <p className="text-sm text-[#57534E] mt-0.5">
                      Âm Hán Việt: <strong className="text-[#C83E2B] uppercase">{item.hanViet}</strong>
                    </p>
                  )}
                </div>
              </div>

              {/* Audio buttons */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => speakChinese(item.hanzi, 0.9)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E2D8C8] text-sm font-semibold text-[#1C1917] hover:border-[#C83E2B] hover:text-[#C83E2B] transition cursor-pointer shadow-2xs"
                >
                  <Volume2 className="w-4 h-4" />
                  Đọc chuẩn
                </button>
                <button
                  type="button"
                  onClick={() => speakChinese(item.hanzi, 0.52)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#E2D8C8] text-sm font-medium text-[#57534E] hover:border-[#1F6F5B] hover:text-[#1F6F5B] transition cursor-pointer shadow-2xs"
                >
                  <Snail className="w-4 h-4" />
                  Đọc chậm
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onPracticeWrite(item);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1F6F5B] text-white text-sm font-semibold hover:bg-[#185948] transition cursor-pointer shadow-xs"
                >
                  <PenTool className="w-4 h-4" />
                  Luyện viết chữ này
                </button>
              </div>

              {/* Compound words */}
              <div className="bg-white rounded-2xl p-3.5 border border-[#EDE5D8]">
                <div className="text-xs font-bold uppercase tracking-wider text-[#78716C] mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C98A1C]" />
                  Từ ghép HSK thường gặp
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.words.map((w, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => speakChinese(w.zh, 0.85)}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#EDE5D8] text-left transition cursor-pointer group"
                    >
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-hanzi text-xl font-bold text-[#1C1917]">{w.zh}</span>
                          <span className="text-xs font-medium text-[#C83E2B]">{w.py}</span>
                        </div>
                        <div className="text-xs text-[#57534E]">{w.vi}</div>
                      </div>
                      <Volume2 className="w-4 h-4 text-[#A8A29E] group-hover:text-[#C83E2B] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Example Sentence */}
          <div className="bg-white rounded-2xl p-4 border border-[#EDE5D8]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#78716C] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#1F6F5B]" />
                Câu ví dụ thực tế
              </span>
              <button
                type="button"
                onClick={() => speakChinese(item.example.zh, 0.82)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F6F5B] hover:underline cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Nghe cả câu
              </button>
            </div>
            <p className="font-serif-cn text-lg sm:text-xl font-semibold text-[#1C1917] leading-relaxed">
              {item.example.zh}
            </p>
            <p className="text-sm text-[#C83E2B] font-medium mt-0.5">{item.example.py}</p>
            <p className="text-sm text-[#57534E] mt-1">{item.example.vi}</p>
          </div>

          {/* Stroke-by-stroke strip */}
          <div className="bg-white rounded-2xl p-4 border border-[#EDE5D8]">
            <StrokeStepsStrip char={item.hanzi} />
          </div>

          {/* Footer status */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="text-xs text-[#78716C]">
              {groupInfo?.title} • Đã luyện viết: <strong>{progress?.writtenCount ?? 0}</strong> lần
            </div>
            <button
              type="button"
              onClick={() => onMarkMastered(item.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                box >= 4
                  ? 'bg-[#1F6F5B]/15 text-[#1F6F5B] border border-[#1F6F5B]/30'
                  : 'bg-[#1C1917] text-white hover:bg-[#332E2A]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {box >= 4 ? 'Đã thành thạo chữ này' : 'Đánh dấu đã nhớ (+10 XP)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
