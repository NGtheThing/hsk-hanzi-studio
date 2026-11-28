import React, { useEffect } from 'react';
import { X, Volume2, PenTool, CheckCircle2, Snail } from 'lucide-react';
import { HskWord } from '../data/hskWords';
import { TONE_META } from '../utils/tones';
import { speakChinese } from '../utils/audio';
import { HanziStrokeBox } from './HanziStrokeBox';
import { VocabProgressItem } from '../utils/storage';

interface CharDetailModalProps {
  word: HskWord | null;
  progress?: VocabProgressItem;
  showToneColors: boolean;
  showHanViet: boolean;
  onClose: () => void;
  onPracticeWriteChar: (hanzi: string) => void;
  onMarkMastered: (wordId: number) => void;
}

export const CharDetailModal: React.FC<CharDetailModalProps> = ({
  word,
  progress,
  showToneColors,
  showHanViet,
  onClose,
  onPracticeWriteChar,
  onMarkMastered,
}) => {
  useEffect(() => {
    if (!word) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [word, onClose]);

  if (!word) return null;

  const toneMeta = TONE_META[word.tone];
  const chars = Array.from(word.hanzi).filter((ch) => /[\u4e00-\u9fff]/.test(ch));
  const isSingle = chars.length === 1;
  const mastered = (progress?.box ?? 0) >= 4;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FAF7F2] rounded-3xl border border-[#E7DDD0] shadow-2xl overflow-hidden animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3 bg-white border-b border-[#EDE5D8]">
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="px-2.5 py-0.5 rounded-full bg-[#C83E2B] text-white">HSK {word.hsk}</span>
            <span className="text-[#78716C]">Bài {word.unit} · {word.pos}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-[#FAF7F2] text-[#78716C] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Top display */}
          <div className="bg-white rounded-2xl p-4 border border-[#EDE5D8] flex flex-col sm:flex-row items-center gap-4">
            {isSingle ? (
              <HanziStrokeBox char={chars[0]} size={132} mode="view" autoPlay />
            ) : (
              <div className="px-4 py-3 rounded-2xl bg-[#FAF7F2] font-hanzi text-5xl font-bold text-[#1C1917]">
                {word.hanzi}
              </div>
            )}

            <div className="text-center sm:text-left space-y-1 flex-1">
              <div
                className={`text-2xl font-extrabold ${
                  showToneColors ? toneMeta.textClass : 'text-[#1C1917]'
                }`}
              >
                {word.pinyin}
              </div>
              <div className="text-lg font-bold text-[#1C1917]">{word.meaning}</div>
              {showHanViet && word.hanViet && (
                <div className="text-xs font-bold uppercase text-[#C83E2B]">Hán Việt: {word.hanViet}</div>
              )}
              {word.trad && <div className="text-xs text-[#78716C]">Phồn thể: {word.trad}</div>}
            </div>
          </div>

          {/* Audio buttons */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => speakChinese(word.hanzi, 0.88, 'xiaoxiao')}
              className="py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#B23422] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Giọng Nữ
            </button>
            <button
              type="button"
              onClick={() => speakChinese(word.hanzi, 0.88, 'yunxi')}
              className="py-2.5 rounded-xl bg-[#1C1917] hover:bg-[#332E2A] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Giọng Nam
            </button>
            <button
              type="button"
              onClick={() => speakChinese(word.hanzi, 0.56)}
              className="py-2.5 rounded-xl bg-white border border-[#E7DDD0] text-[#1C1917] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Snail className="w-4 h-4 text-[#1F6F5B]" /> Chậm
            </button>
          </div>

          {/* Example */}
          {word.example && (
            <button
              type="button"
              onClick={() => speakChinese(word.example!.zh, 0.84)}
              className="w-full text-left bg-white rounded-2xl p-3.5 border border-[#EDE5D8] hover:border-[#1F6F5B]/45 transition cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif-cn text-base font-bold text-[#1C1917]">{word.example.zh}</span>
                <Volume2 className="w-4 h-4 text-[#1F6F5B] shrink-0" />
              </div>
              <div className="text-xs text-[#C83E2B] mt-0.5">{word.example.py}</div>
              <div className="text-xs text-[#57534E] mt-0.5">{word.example.vi}</div>
            </button>
          )}

          {/* Write chars + Mark mastered */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {chars.map((ch, i) => (
                <button
                  key={`${ch}-${i}`}
                  type="button"
                  onClick={() => {
                    onClose();
                    onPracticeWriteChar(ch);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1F6F5B] hover:bg-[#175746] text-white text-xs font-bold cursor-pointer"
                >
                  <PenTool className="w-3.5 h-3.5" />
                  Viết <span className="font-hanzi text-base leading-none">{ch}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onMarkMastered(word.id);
                onClose();
              }}
              className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                mastered ? 'bg-[#1F6F5B]/15 text-[#1F6F5B]' : 'bg-[#1C1917] text-white'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {mastered ? 'Đã nhớ' : 'Đánh dấu nhớ'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
