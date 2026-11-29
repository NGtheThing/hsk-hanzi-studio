import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  Volume2,
  Snail,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Award,
  RotateCcw,
  Trophy,
  Send,
} from 'lucide-react';
import { HSK_MOCK_EXAMS, HskMockExam } from '../data/exams';
import { speakChinese, stopSpeaking, playSfx } from '../utils/audio';
import { ExamResultRecord } from '../utils/storage';
import {
  hidePromptTranslation,
  parseBilingualOption,
  shuffleArray,
  shuffleTokens,
  zhToPinyin,
} from '../utils/exerciseHelpers';
import { ExerciseDisplayToggles } from './ExerciseDisplayToggles';

interface ExamViewProps {
  examResults: Record<string, ExamResultRecord>;
  soundEnabled: boolean;
  showPinyin: boolean;
  showVi: boolean;
  onTogglePinyin: () => void;
  onToggleVi: () => void;
  onFinishExam: (examId: string, score: number, maxScore: number, passed: boolean) => void;
}

const SECTION_LABEL: Record<'listening' | 'reading' | 'writing', string> = {
  listening: 'Nghe hiểu',
  reading: 'Đọc hiểu',
  writing: 'Xếp câu',
};

const LEVEL_INFO: Record<1 | 2 | 3, string> = {
  1: '16 câu (8 Nghe + 8 Đọc) · 15 phút · Đạt ≥ 120/200',
  2: '18 câu (8 Nghe + 10 Đọc) · 20 phút · Đạt ≥ 120/200',
  3: '20 câu (7 Nghe + 7 Đọc + 6 Xếp câu) · 25 phút · Đạt ≥ 180/300',
};

export const ExamView: React.FC<ExamViewProps> = ({
  examResults,
  soundEnabled,
  showPinyin,
  showVi,
  onTogglePinyin,
  onToggleVi,
  onFinishExam,
}) => {
  const [levelTab, setLevelTab] = useState<1 | 2 | 3>(1);
  const [activeExam, setActiveExam] = useState<HskMockExam | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [orderMap, setOrderMap] = useState<Record<number, number[]>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const levelExams = useMemo(() => HSK_MOCK_EXAMS.filter((e) => e.level === levelTab), [levelTab]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  useEffect(() => {
    if (!activeExam || submitted) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [activeExam, submitted]);

  useEffect(() => {
    if (activeExam && !submitted && secondsLeft === 0) {
      finalizeExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  // Create a freshly randomized exam instance every time user starts or retakes
  const startExam = (exam: HskMockExam) => {
    stopSpeaking();
    const randomizedExam: HskMockExam = {
      ...exam,
      questions: exam.questions.map((q) => ({
        ...q,
        options: q.type === 'mcq' && q.options ? shuffleArray(q.options) : q.options,
        tokens: q.type === 'order' && q.tokens ? shuffleTokens(q.tokens, q.answer) : q.tokens,
      })),
    };
    setActiveExam(randomizedExam);
    setQIdx(0);
    setAnswers({});
    setOrderMap({});
    setSecondsLeft(exam.durationMin * 60);
    setSubmitted(false);
  };

  const finalizeExam = () => {
    if (!activeExam || submitted) return;
    stopSpeaking();
    const totalQ = activeExam.questions.length;
    let correct = 0;
    activeExam.questions.forEach((q, i) => {
      if (answers[i] === q.answer) correct++;
    });
    const score = Math.round((correct / Math.max(1, totalQ)) * activeExam.maxScore);
    const passed = score >= activeExam.passScore;
    setSubmitted(true);
    playSfx(passed ? 'complete' : 'wrong', soundEnabled);
    onFinishExam(activeExam.id, score, activeExam.maxScore, passed);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ==================== ACTIVE EXAM RUNNER / REPORT ====================
  if (activeExam) {
    const totalQ = activeExam.questions.length;
    const answeredCount = Object.keys(answers).filter((k) => answers[Number(k)]).length;

    if (submitted) {
      let correctCount = 0;
      const bySection: Record<string, { ok: number; total: number }> = {};
      activeExam.questions.forEach((q, i) => {
        if (!bySection[q.section]) bySection[q.section] = { ok: 0, total: 0 };
        bySection[q.section].total++;
        if (answers[i] === q.answer) {
          correctCount++;
          bySection[q.section].ok++;
        }
      });
      const score = Math.round((correctCount / totalQ) * activeExam.maxScore);
      const passed = score >= activeExam.passScore;

      return (
        <div className="space-y-4 animate-pop">
          <div className="bg-white rounded-3xl p-6 border border-[#EDE5D8] text-center space-y-4">
            <Trophy className={`w-10 h-10 mx-auto ${passed ? 'text-[#1F6F5B]' : 'text-amber-600'}`} />
            <div>
              <span
                className={`inline-block px-3 py-0.5 rounded-full text-xs font-extrabold ${
                  passed ? 'bg-[#1F6F5B] text-white' : 'bg-[#C83E2B] text-white'
                }`}
              >
                {passed ? 'ĐẠT CHUẨN HSK' : 'CHƯA ĐẠT'}
              </span>
              <h2 className="text-3xl font-black text-[#1C1917] mt-1.5">
                {score} <span className="text-base font-bold text-[#78716C]">/ {activeExam.maxScore}</span>
              </h2>
              <p className="text-xs text-[#57534E] mt-1">
                Đúng {correctCount}/{totalQ} câu · Chuẩn đạt {activeExam.passScore}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-xl mx-auto">
              {Object.entries(bySection).map(([sec, stat]) => (
                <div key={sec} className="p-2.5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8]">
                  <div className="text-[11px] font-bold text-[#78716C]">
                    {SECTION_LABEL[sec as 'listening' | 'reading' | 'writing']}
                  </div>
                  <div className="text-base font-extrabold text-[#1C1917]">
                    {stat.ok}/{stat.total}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-2">
              <button
                type="button"
                onClick={() => startExam(HSK_MOCK_EXAMS.find((e) => e.id === activeExam.id) || activeExam)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Làm lại
              </button>
              <button
                type="button"
                onClick={() => setActiveExam(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1C1917] text-white text-xs font-bold cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Đề khác
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] space-y-2.5">
            <h3 className="text-sm font-extrabold text-[#1C1917]">Đáp án & Giải thích</h3>
            {activeExam.questions.map((q, i) => {
              const userAns = answers[i] || '(Trống)';
              const isRight = answers[i] === q.answer;
              return (
                <div
                  key={i}
                  className={`p-3.5 rounded-2xl border ${
                    isRight ? 'bg-emerald-50/50 border-emerald-200' : 'bg-red-50/50 border-red-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1C1917]">
                      {isRight ? (
                        <CheckCircle2 className="w-4 h-4 text-[#1F6F5B]" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#C83E2B]" />
                      )}
                      Câu {i + 1} · {SECTION_LABEL[q.section]}
                    </div>
                    {q.audioText && (
                      <button
                        type="button"
                        onClick={() => speakChinese(q.audioText!, 0.82)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#C83E2B] cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Nghe
                      </button>
                    )}
                  </div>
                  {q.audioText && (
                    <div className="mt-1 text-sm font-serif-cn font-bold text-[#1C1917]">
                      {q.audioText}{' '}
                      {q.audioPinyin && <span className="text-xs font-sans text-[#78716C]">({q.audioPinyin})</span>}
                    </div>
                  )}
                  {q.sentence && <div className="mt-1 font-serif-cn text-base font-bold text-[#1C1917]">{q.sentence}</div>}
                  <div className="flex flex-wrap gap-3 mt-1.5 text-xs font-bold">
                    <span className={isRight ? 'text-[#1F6F5B]' : 'text-[#C83E2B]'}>Chọn: {userAns}</span>
                    {!isRight && <span className="text-[#1F6F5B]">Đúng: {q.answer}</span>}
                  </div>
                  <div className="text-xs text-[#44403C] mt-1">{q.explanation}</div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    const q = activeExam.questions[qIdx];
    const currentOrder = orderMap[qIdx] || [];
    const sentencePy = showPinyin && q.sentence ? zhToPinyin(q.sentence) : '';
    const displayPrompt = q.type === 'order' && !showVi ? hidePromptTranslation(q.prompt) : q.prompt;

    const handleToggleOrderToken = (tIdx: number) => {
      if (!q.tokens) return;
      playSfx('click', soundEnabled);
      const next = currentOrder.includes(tIdx)
        ? currentOrder.filter((x) => x !== tIdx)
        : [...currentOrder, tIdx];
      setOrderMap((prev) => ({ ...prev, [qIdx]: next }));
      const built = next.map((i) => q.tokens![i]).join('');
      setAnswers((prev) => {
        const copy = { ...prev };
        if (built) copy[qIdx] = built;
        else delete copy[qIdx];
        return copy;
      });
    };

    return (
      <div className="space-y-4 animate-pop">
        <div className="bg-white rounded-2xl px-4 py-3 border border-[#EDE5D8] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Thoát bài thi hiện tại?')) {
                  stopSpeaking();
                  setActiveExam(null);
                }
              }}
              className="p-1.5 rounded-xl bg-[#FAF7F2] text-[#57534E] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-xs sm:text-sm font-extrabold text-[#1C1917]">
              HSK {activeExam.level} · Đề {activeExam.number}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ExerciseDisplayToggles
              showPinyin={showPinyin}
              showVi={showVi}
              onTogglePinyin={onTogglePinyin}
              onToggleVi={onToggleVi}
            />
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-extrabold ${
                secondsLeft < 120 ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-[#FAF7F2] text-[#1C1917]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" /> {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => {
                if (answeredCount < totalQ) {
                  if (!window.confirm(`Mới làm ${answeredCount}/${totalQ} câu. Nộp ngay?`)) return;
                }
                finalizeExam();
              }}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#1F6F5B] text-white text-xs font-bold cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" /> Nộp ({answeredCount}/{totalQ})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4 items-start">
          <aside className="bg-white rounded-3xl p-3.5 border border-[#EDE5D8]">
            <div className="grid grid-cols-5 gap-1.5">
              {activeExam.questions.map((_, idx) => {
                const isDone = !!answers[idx];
                const isCur = idx === qIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      setQIdx(idx);
                    }}
                    className={`aspect-square rounded-xl text-xs font-extrabold border cursor-pointer ${
                      isCur
                        ? 'bg-[#C83E2B] text-white border-[#C83E2B]'
                        : isDone
                          ? 'bg-[#1F6F5B]/15 text-[#1F6F5B] border-[#1F6F5B]/30'
                          : 'bg-[#FAF7F2] text-[#57534E] border-[#EDE5D8]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="bg-white rounded-3xl p-5 border border-[#EDE5D8] space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="px-2.5 py-0.5 rounded-full bg-[#C83E2B]/10 text-[#C83E2B] font-extrabold">
                {SECTION_LABEL[q.section]}
              </span>
              <span className="font-bold text-[#78716C]">
                Câu {qIdx + 1}/{totalQ}
              </span>
            </div>

            {q.audioText && (
              <div className="p-4 rounded-2xl bg-[#231F1D] text-white flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-amber-300">Băng nghe câu {qIdx + 1}</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => speakChinese(q.audioText!, 0.82)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#C83E2B] text-white text-xs font-bold cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" /> Nghe
                  </button>
                  <button
                    type="button"
                    onClick={() => speakChinese(q.audioText!, 0.55)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 text-white text-xs font-bold cursor-pointer"
                  >
                    <Snail className="w-4 h-4" /> Chậm
                  </button>
                </div>
              </div>
            )}

            {q.sentence && (
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] text-center space-y-1">
                <div className="font-serif-cn text-xl font-bold text-[#1C1917]">{q.sentence}</div>
                {sentencePy && <div className="text-xs font-semibold text-[#C83E2B]">{sentencePy}</div>}
              </div>
            )}

            <h3 className="text-base font-extrabold text-[#1C1917]">{displayPrompt}</h3>

            {(q.type === 'mcq' || q.type === 'tf') && q.options && (
              <div className={`grid gap-2 ${q.type === 'tf' ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
                {q.options.map((opt, oi) => {
                  const selected = answers[qIdx] === opt;
                  const parsed = parseBilingualOption(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        playSfx('click', soundEnabled);
                        setAnswers((prev) => ({ ...prev, [qIdx]: opt }));
                      }}
                      className={`p-3 rounded-2xl border-2 text-left transition cursor-pointer flex items-center gap-2.5 ${
                        selected
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-[#FAF7F2] hover:bg-[#F3EDE3] text-[#1C1917] border-[#EDE5D8]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 ${
                          selected ? 'bg-[#C83E2B] text-white' : 'bg-white text-[#57534E]'
                        }`}
                      >
                        {String.fromCharCode(65 + oi)}
                      </span>
                      {parsed.zh ? (
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className="font-serif-cn text-base font-bold">{parsed.zh}</span>
                            {showPinyin && parsed.py && (
                              <span className={`text-xs font-semibold ${selected ? 'text-amber-200' : 'text-[#C83E2B]'}`}>
                                {parsed.py}
                              </span>
                            )}
                          </div>
                          {showVi && parsed.vi && (
                            <div className={`text-xs font-medium ${selected ? 'text-white/80' : 'text-[#57534E]'}`}>
                              {parsed.vi}
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-sm font-bold">{opt}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {q.type === 'order' && q.tokens && (
              <div className="space-y-2.5">
                <div className="min-h-[54px] p-2.5 rounded-2xl bg-[#FAF7F2] border-2 border-dashed border-[#D6CEC2] flex flex-wrap items-center gap-1.5">
                  {currentOrder.length === 0 ? (
                    <span className="text-xs text-[#A8A29E]">Chạm các mảnh từ bên dưới để xếp câu...</span>
                  ) : (
                    currentOrder.map((tIdx) => (
                      <button
                        key={tIdx}
                        type="button"
                        onClick={() => handleToggleOrderToken(tIdx)}
                        className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-serif-cn text-base font-bold cursor-pointer"
                      >
                        {q.tokens![tIdx]}
                      </button>
                    ))
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {q.tokens.map((tok, tIdx) => {
                    const used = currentOrder.includes(tIdx);
                    const tokPy = showPinyin ? zhToPinyin(tok) : '';
                    return (
                      <button
                        key={tIdx}
                        type="button"
                        disabled={used}
                        onClick={() => handleToggleOrderToken(tIdx)}
                        className={`px-3.5 py-1.5 rounded-xl border-2 cursor-pointer flex flex-col items-center leading-tight ${
                          used
                            ? 'opacity-30 border-transparent bg-[#F3EDE3]'
                            : 'bg-white border-[#E7DDD0] hover:border-[#C83E2B]'
                        }`}
                      >
                        <span className="font-serif-cn text-base font-bold text-[#1C1917]">{tok}</span>
                        {tokPy && <span className="text-[10px] font-semibold text-[#C83E2B]">{tokPy}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-[#F3EDE3]">
              <button
                type="button"
                disabled={qIdx <= 0}
                onClick={() => {
                  stopSpeaking();
                  setQIdx((i) => Math.max(0, i - 1));
                }}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#FAF7F2] disabled:opacity-35 text-xs font-bold text-[#1C1917] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Trước
              </button>

              {qIdx < totalQ - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setQIdx((i) => Math.min(totalQ - 1, i + 1));
                  }}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#1C1917] text-white text-xs font-bold cursor-pointer"
                >
                  Tiếp <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finalizeExam}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#1F6F5B] text-white text-xs font-bold cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Chấm điểm
                </button>
              )}
            </div>
          </section>
        </div>
      </div>
    );
  }

  // ==================== EXAM CATALOG ====================
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl px-4 py-3 border border-[#EDE5D8] flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-0.5 rounded-xl bg-[#FAF7F2] border border-[#E7DDD0]">
          {([1, 2, 3] as const).map((lvl) => {
            const passedCnt = HSK_MOCK_EXAMS.filter((e) => e.level === lvl && examResults[e.id]?.passed).length;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelTab(lvl)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                  levelTab === lvl ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
                }`}
              >
                HSK {lvl} ({passedCnt}/5)
              </button>
            );
          })}
        </div>
        <span className="text-xs font-semibold text-[#57534E]">{LEVEL_INFO[levelTab]}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {levelExams.map((exam) => {
          const rec = examResults[exam.id];
          return (
            <div
              key={exam.id}
              className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] hover:border-[#C83E2B]/50 transition flex flex-col justify-between gap-3.5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#C83E2B]">Đề 0{exam.number}</span>
                  {rec ? (
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                        rec.passed ? 'bg-[#1F6F5B]/15 text-[#1F6F5B]' : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      <Award className="w-3 h-3" />
                      {rec.bestScore}/{rec.maxScore}
                    </span>
                  ) : (
                    <span className="text-[11px] text-[#A8A29E]">Chưa thi</span>
                  )}
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#1C1917]">{exam.title}</h3>
              </div>

              <button
                type="button"
                onClick={() => startExam(exam)}
                className={`w-full py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  rec?.passed
                    ? 'bg-[#1F6F5B]/12 hover:bg-[#1F6F5B] text-[#1F6F5B] hover:text-white'
                    : 'bg-[#C83E2B] hover:bg-[#B23422] text-white'
                }`}
              >
                {rec ? 'Thi lại' : 'Bắt đầu'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
