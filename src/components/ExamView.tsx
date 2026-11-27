import React, { useEffect, useMemo, useState } from 'react';
import {
  ClipboardCheck,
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

interface ExamViewProps {
  examResults: Record<string, ExamResultRecord>;
  soundEnabled: boolean;
  onFinishExam: (examId: string, score: number, maxScore: number, passed: boolean) => void;
}

const SECTION_LABEL: Record<'listening' | 'reading' | 'writing', string> = {
  listening: 'Phần I: Nghe hiểu',
  reading: 'Phần II: Đọc hiểu & Ngữ pháp',
  writing: 'Phần III: Viết & Xếp câu',
};

export const ExamView: React.FC<ExamViewProps> = ({ examResults, soundEnabled, onFinishExam }) => {
  const [levelTab, setLevelTab] = useState<1 | 2 | 3>(1);
  const [activeExam, setActiveExam] = useState<HskMockExam | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  // For 'order' questions, track token indices per question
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
      setSecondsLeft((s) => {
        if (s <= 1) {
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [activeExam, submitted]);

  // Auto-submit when timer reaches 0
  useEffect(() => {
    if (activeExam && !submitted && secondsLeft === 0) {
      finalizeExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  const startExam = (exam: HskMockExam) => {
    stopSpeaking();
    setActiveExam(exam);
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
        <div className="space-y-5 animate-pop">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EDE5D8] shadow-sm text-center space-y-4">
            <div
              className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center ${
                passed ? 'bg-[#1F6F5B]/15 text-[#1F6F5B]' : 'bg-amber-100 text-amber-700'
              }`}
            >
              <Trophy className="w-8 h-8" />
            </div>

            <div>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold ${
                  passed ? 'bg-[#1F6F5B] text-white' : 'bg-[#C83E2B] text-white'
                }`}
              >
                {passed ? 'CHÚC MỪNG — ĐẠT CHUẨN HSK!' : 'CHƯA ĐẠT — CỐ GẮNG LẦN SAU NHÉ!'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#1C1917] mt-2">
                {score} <span className="text-lg font-bold text-[#78716C]">/ {activeExam.maxScore} điểm</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] mt-1">
                HSK {activeExam.level} — {activeExam.title} • Đúng <strong>{correctCount}/{totalQ}</strong> câu (Mức đạt: {activeExam.passScore}/{activeExam.maxScore})
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-2xl mx-auto pt-2">
              {Object.entries(bySection).map(([sec, stat]) => (
                <div key={sec} className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8]">
                  <div className="text-[11px] font-bold text-[#78716C]">
                    {SECTION_LABEL[sec as 'listening' | 'reading' | 'writing']}
                  </div>
                  <div className="text-lg font-extrabold text-[#1C1917] mt-0.5">
                    {stat.ok}/{stat.total} câu đúng
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => startExam(activeExam)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C83E2B] text-white text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Làm lại đề này
              </button>
              <button
                type="button"
                onClick={() => setActiveExam(null)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1C1917] text-white text-xs font-bold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Chọn đề thi khác
              </button>
            </div>
          </div>

          {/* Full Answer Key & Review */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#EDE5D8] space-y-3">
            <h3 className="text-base font-extrabold text-[#1C1917]">Chi tiết đáp án & Giải thích ({totalQ} câu)</h3>
            <div className="space-y-3">
              {activeExam.questions.map((q, i) => {
                const userAns = answers[i] || '(Bỏ trống)';
                const isRight = answers[i] === q.answer;
                return (
                  <div
                    key={i}
                    className={`p-4 rounded-2xl border ${
                      isRight ? 'bg-emerald-50/50 border-emerald-200' : 'bg-red-50/50 border-red-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {isRight ? (
                          <CheckCircle2 className="w-4 h-4 text-[#1F6F5B] shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-[#C83E2B] shrink-0" />
                        )}
                        <span className="text-xs font-extrabold text-[#1C1917]">
                          Câu {i + 1} • {SECTION_LABEL[q.section]}
                        </span>
                      </div>
                      {q.audioText && (
                        <button
                          type="button"
                          onClick={() => speakChinese(q.audioText!, 0.82)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#C83E2B] cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" /> Nghe lại
                        </button>
                      )}
                    </div>

                    {q.audioText && (
                      <div className="mt-1.5 text-sm font-serif-cn font-bold text-[#1C1917]">
                        Audio: {q.audioText}{' '}
                        {q.audioPinyin && <span className="text-xs font-sans text-[#78716C]">({q.audioPinyin})</span>}
                      </div>
                    )}
                    {q.sentence && <div className="mt-1 font-serif-cn text-base font-bold text-[#1C1917]">{q.sentence}</div>}
                    <div className="text-xs text-[#57534E] mt-1">{q.prompt}</div>

                    <div className="flex flex-wrap gap-3 mt-2 text-xs font-bold">
                      <span className={isRight ? 'text-[#1F6F5B]' : 'text-[#C83E2B]'}>Bạn chọn: {userAns}</span>
                      {!isRight && <span className="text-[#1F6F5B]">Đáp án đúng: {q.answer}</span>}
                    </div>
                    <div className="text-xs text-[#44403C] mt-1.5 bg-white/80 p-2 rounded-xl border border-[#EDE5D8]">
                      <strong>Giải thích:</strong> {q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    const q = activeExam.questions[qIdx];
    const currentOrder = orderMap[qIdx] || [];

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
        {/* Top Exam Status Bar */}
        <div className="bg-white rounded-3xl p-4 border border-[#EDE5D8] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Thoát bài thi hiện tại? Tiến độ làm bài sẽ không được lưu.')) {
                  stopSpeaking();
                  setActiveExam(null);
                }
              }}
              className="p-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE3] text-[#57534E] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="text-xs font-extrabold text-[#C83E2B]">HSK {activeExam.level} • Đề {activeExam.number}</div>
              <div className="text-sm font-bold text-[#1C1917]">{activeExam.title}</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                secondsLeft < 120 ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-[#FAF7F2] text-[#1C1917]'
              }`}
            >
              <Clock className="w-4 h-4" /> {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => {
                if (answeredCount < totalQ) {
                  if (!window.confirm(`Bạn mới làm ${answeredCount}/${totalQ} câu. Chắc chắn nộp bài ngay?`)) return;
                }
                finalizeExam();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1F6F5B] hover:bg-[#175746] text-white text-xs font-bold cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" /> Nộp bài ({answeredCount}/{totalQ})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-4 items-start">
          {/* Question Navigator Grid */}
          <aside className="bg-white rounded-3xl p-4 border border-[#EDE5D8] space-y-3">
            <div className="text-xs font-extrabold text-[#1C1917]">Danh sách câu hỏi</div>
            <div className="grid grid-cols-5 gap-1.5">
              {activeExam.questions.map((item, idx) => {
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
                    className={`aspect-square rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                      isCur
                        ? 'bg-[#C83E2B] text-white border-[#C83E2B] shadow-xs'
                        : isDone
                          ? 'bg-[#1F6F5B]/15 text-[#1F6F5B] border-[#1F6F5B]/30'
                          : 'bg-[#FAF7F2] text-[#57534E] border-[#EDE5D8] hover:border-[#C83E2B]/40'
                    }`}
                    title={SECTION_LABEL[item.section]}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="text-[11px] text-[#78716C] pt-2 border-t border-[#F3EDE3] space-y-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-[#1F6F5B]/30 inline-block" /> Đã trả lời: {answeredCount}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-[#FAF7F2] border border-[#E7DDD0] inline-block" /> Chưa trả lời: {totalQ - answeredCount}
              </div>
            </div>
          </aside>

          {/* Question Card */}
          <section className="bg-white rounded-3xl p-5 sm:p-7 border border-[#EDE5D8] space-y-5">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-[#C83E2B]/10 text-[#C83E2B] text-xs font-extrabold">
                {SECTION_LABEL[q.section]}
              </span>
              <span className="text-xs font-bold text-[#78716C]">
                Câu {qIdx + 1} / {totalQ}
              </span>
            </div>

            {/* Listening audio prompt */}
            {q.audioText && (
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#231F1D] to-[#342622] text-white flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-amber-300 uppercase">Băng nghe câu {qIdx + 1}</div>
                  <div className="text-xs text-white/80 mt-0.5">
                    Nhấn nút nghe để phát âm thanh câu hỏi (không hiện chữ khi đang thi)
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => speakChinese(q.audioText!, 0.82)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C83E2B] hover:bg-[#D94A36] text-white text-xs font-bold cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" /> Phát âm thanh
                  </button>
                  <button
                    type="button"
                    onClick={() => speakChinese(q.audioText!, 0.55)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer"
                  >
                    <Snail className="w-4 h-4" /> Chậm
                  </button>
                </div>
              </div>
            )}

            {/* Reading sentence prompt */}
            {q.sentence && (
              <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] font-serif-cn text-xl sm:text-2xl font-bold text-[#1C1917] text-center">
                {q.sentence}
              </div>
            )}

            <h3 className="text-base sm:text-lg font-extrabold text-[#1C1917]">{q.prompt}</h3>

            {/* MCQ / True-False Options */}
            {(q.type === 'mcq' || q.type === 'tf') && q.options && (
              <div className={`grid gap-2.5 ${q.type === 'tf' ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
                {q.options.map((opt, oi) => {
                  const selected = answers[qIdx] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        playSfx('click', soundEnabled);
                        setAnswers((prev) => ({ ...prev, [qIdx]: opt }));
                      }}
                      className={`p-3.5 rounded-2xl border-2 text-left text-sm font-bold transition cursor-pointer flex items-center gap-2.5 ${
                        selected
                          ? 'bg-[#1C1917] text-white border-[#1C1917] shadow-sm'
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
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Writing / Order Builder */}
            {q.type === 'order' && q.tokens && (
              <div className="space-y-3">
                <div className="min-h-[60px] p-3 rounded-2xl bg-[#FAF7F2] border-2 border-dashed border-[#D6CEC2] flex flex-wrap items-center gap-2">
                  {currentOrder.length === 0 ? (
                    <span className="text-xs text-[#A8A29E]">Bấm vào các mảnh từ bên dưới để xếp thành câu chuẩn...</span>
                  ) : (
                    currentOrder.map((tIdx) => (
                      <button
                        key={tIdx}
                        type="button"
                        onClick={() => handleToggleOrderToken(tIdx)}
                        className="px-3.5 py-2 rounded-xl bg-[#1C1917] text-white font-serif-cn text-lg font-bold cursor-pointer"
                      >
                        {q.tokens![tIdx]}
                      </button>
                    ))
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {q.tokens.map((tok, tIdx) => {
                    const used = currentOrder.includes(tIdx);
                    return (
                      <button
                        key={tIdx}
                        type="button"
                        disabled={used}
                        onClick={() => handleToggleOrderToken(tIdx)}
                        className={`px-4 py-2 rounded-xl font-serif-cn text-lg font-bold border-2 transition cursor-pointer ${
                          used
                            ? 'opacity-30 border-transparent bg-[#F3EDE3]'
                            : 'bg-white hover:bg-[#FAF7F2] border-[#E7DDD0] hover:border-[#C83E2B]'
                        }`}
                      >
                        {tok}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="flex items-center justify-between pt-4 border-t border-[#F3EDE3]">
              <button
                type="button"
                disabled={qIdx <= 0}
                onClick={() => {
                  stopSpeaking();
                  setQIdx((i) => Math.max(0, i - 1));
                }}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#FAF7F2] disabled:opacity-35 text-xs font-bold text-[#1C1917] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Câu trước
              </button>

              {qIdx < totalQ - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setQIdx((i) => Math.min(totalQ - 1, i + 1));
                  }}
                  className="inline-flex items-center gap-1 px-5 py-2 rounded-xl bg-[#1C1917] text-white text-xs font-bold cursor-pointer"
                >
                  Câu tiếp theo <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finalizeExam}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#1F6F5B] text-white text-xs font-bold cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Hoàn thành & Chấm điểm
                </button>
              )}
            </div>
          </section>
        </div>
      </div>
    );
  }

  // ==================== EXAM CATALOG (15 MOCK EXAMS) ====================
  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EDE5D8] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#1C1917] flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-[#C83E2B]" />
            Phòng Thi thử HSK 1–3 (Trọn bộ 15 đề chuẩn)
          </h2>
          <p className="text-xs text-[#78716C] mt-0.5">
            Mỗi cấp độ gồm <strong>5 đề thi độc lập</strong> đầy đủ Nghe hiểu, Đọc hiểu & Xếp câu (HSK 3) kèm đồng hồ bấm giờ và chấm điểm chuẩn 200/300.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-[#F3EDE3]">
          {([1, 2, 3] as const).map((lvl) => {
            const passedCnt = HSK_MOCK_EXAMS.filter((e) => e.level === lvl && examResults[e.id]?.passed).length;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelTab(lvl)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  levelTab === lvl ? 'bg-white text-[#C83E2B] shadow-xs' : 'text-[#57534E]'
                }`}
              >
                HSK {lvl} ({passedCnt}/5 đạt)
              </button>
            );
          })}
        </div>
      </div>

      {/* Exam info summary bar */}
      <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE5D8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
        <span>
          Cấu trúc <strong>HSK {levelTab}</strong>:{' '}
          {levelTab === 1
            ? '16 câu (8 Nghe + 8 Đọc) • 15 phút • Đạt từ 120/200 điểm'
            : levelTab === 2
              ? '18 câu (8 Nghe + 10 Đọc/Ngữ pháp) • 20 phút • Đạt từ 120/200 điểm'
              : '20 câu (7 Nghe + 7 Đọc + 6 Viết xếp câu) • 25 phút • Đạt từ 180/300 điểm'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {levelExams.map((exam) => {
          const rec = examResults[exam.id];
          return (
            <div
              key={exam.id}
              className="bg-white rounded-3xl p-5 border border-[#EDE5D8] hover:border-[#C83E2B]/50 hover:shadow-md transition flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#C83E2B]/10 text-[#C83E2B] text-xs font-extrabold">
                    HSK {exam.level} • Đề số {exam.number}
                  </span>
                  {rec ? (
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                        rec.passed ? 'bg-[#1F6F5B]/15 text-[#1F6F5B]' : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      <Award className="w-3.5 h-3.5" />
                      {rec.bestScore}/{rec.maxScore} {rec.passed ? 'ĐẠT' : ''}
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-[#A8A29E]">Chưa làm</span>
                  )}
                </div>

                <h3 className="text-base font-extrabold text-[#1C1917]">{exam.title}</h3>

                <div className="flex flex-wrap gap-2 text-[11px] text-[#78716C]">
                  <span className="px-2 py-0.5 rounded-md bg-[#FAF7F2]">⏱ {exam.durationMin} phút</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#FAF7F2]">📝 {exam.questions.length} câu</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#FAF7F2]">🎯 Đạt ≥ {exam.passScore}/{exam.maxScore}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => startExam(exam)}
                className={`w-full py-2.5 rounded-2xl text-xs font-bold transition cursor-pointer ${
                  rec?.passed
                    ? 'bg-[#1F6F5B]/12 hover:bg-[#1F6F5B] text-[#1F6F5B] hover:text-white'
                    : 'bg-[#C83E2B] hover:bg-[#B23422] text-white'
                }`}
              >
                {rec ? `Làm lại (đã thi ${rec.attempts} lần)` : 'Bắt đầu làm đề thi'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
