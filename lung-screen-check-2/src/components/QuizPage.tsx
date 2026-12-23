import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { Translations } from '../lib/i18n';
import { buildShareUrl, trackQuizSubmission } from '../lib/analytics';

interface QuizPageProps {
  t: Translations;
  onBack: () => void;
  onShare: (origin: string) => void;
  onGoCenters: () => void;
}

export function QuizPage({
  t,
  onBack,
  onShare,
  onGoCenters,
}: QuizPageProps) {
  const [questionIndex, setQuestionIndex] = useState<0 | 1 | 2>(0);
  const [answers, setAnswers] = useState<{ q1: string; q2: string; q3: string }>({
    q1: '',
    q2: '',
    q3: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const shareUrl = buildShareUrl();

  const questions = [
    { key: 'q1' as const, data: t.quiz.q1 },
    { key: 'q2' as const, data: t.quiz.q2 },
    { key: 'q3' as const, data: t.quiz.q3 },
  ];

  const currentQuestion = questions[questionIndex];
  const selectedId = answers[currentQuestion.key];

  const handleSelectOption = (optionId: string) => {
    const nextAnswers = { ...answers, [currentQuestion.key]: optionId };
    setAnswers(nextAnswers);

    window.setTimeout(() => {
      if (questionIndex < 2) {
        setQuestionIndex((questionIndex + 1) as 0 | 1 | 2);
      } else {
        trackQuizSubmission(nextAnswers);
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 180);
  };

  const handleRetake = () => {
    setAnswers({ q1: '', q2: '', q3: '' });
    setQuestionIndex(0);
    setSubmitted(false);
  };

  return (
    <section className="page-enter max-w-2xl mx-auto px-3 sm:px-6 py-5 sm:py-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 min-h-[44px] text-base font-semibold text-[#1E3A8A] hover:text-blue-950 transition-colors mb-3 cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>{t.back}</span>
      </button>

      {!submitted ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7">
          {/* Compact 1-of-3 Progress Bar */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-sm font-bold text-[#1E3A8A]">{t.quiz.stepLabel}</span>
            <span className="text-sm font-extrabold text-slate-600 tabular-nums">
              {t.quiz.questionProgress
                .replace('{current}', String(questionIndex + 1))
                .replace('{total}', '3')}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-6" aria-hidden="true">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className={`h-2 rounded-full transition-colors ${
                  idx <= questionIndex ? 'bg-[#1E3A8A]' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>

          {/* Single Question Designed to Fit One Phone Screen Without Scrolling */}
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug mb-5">
            {currentQuestion.data.prompt}
          </h1>

          <div className="space-y-3">
            {currentQuestion.data.options.map((opt) => {
              const active = selectedId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full min-h-[56px] px-5 py-3.5 rounded-2xl text-left text-base sm:text-lg font-bold border-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-[#EFF6FF] hover:border-[#1E3A8A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {questionIndex > 0 && (
            <button
              type="button"
              onClick={() => setQuestionIndex((questionIndex - 1) as 0 | 1 | 2)}
              className="mt-5 min-h-[44px] text-sm font-bold text-slate-600 hover:text-[#1E3A8A] transition-colors cursor-pointer"
            >
              ← {t.quiz.prevQuestion}
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {/* Thank You Banner */}
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-600 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-7 h-7 text-[#065F46] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h1 className="text-2xl font-extrabold text-[#065F46]">
                  {t.quiz.thankYouTitle}
                </h1>
                <p className="mt-1.5 text-base text-emerald-950 leading-relaxed">
                  {t.quiz.thankYouBody}
                </p>
              </div>
            </div>
          </div>

          {/* Ready-to-Paste Share Card */}
          <div className="bg-[#EFF6FF] border border-blue-200 rounded-2xl p-5 sm:p-6">
            <h2 className="text-lg font-extrabold text-[#1E3A8A] mb-2.5">
              {t.quiz.shareBoxTitle}
            </h2>
            <div className="bg-white border border-blue-100 rounded-xl p-4 text-sm sm:text-base text-slate-800 whitespace-pre-line break-words">
              {t.shareMessage}
              <p className="mt-2 font-mono text-xs sm:text-sm text-[#1E3A8A] break-all">
                {shareUrl}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onShare('quiz_thank_you')}
              className="mt-4 w-full min-h-[56px] px-6 py-3.5 rounded-xl bg-[#1E3A8A] hover:bg-blue-950 text-white font-extrabold text-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Share2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.quiz.shareButtonLarge}</span>
            </button>
          </div>

          {/* Quick Recap */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5">
            <h2 className="text-base font-extrabold text-slate-900">{t.quiz.reviewHeading}</h2>
            <p className="text-sm sm:text-base text-slate-700">• {t.quiz.q1.explanation}</p>
            <p className="text-sm sm:text-base text-slate-700">• {t.quiz.q2.explanation}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onGoCenters}
              className="w-full min-h-[52px] px-4 py-3 rounded-xl bg-white hover:bg-[#EFF6FF] text-[#1E3A8A] border-2 border-[#1E3A8A] font-bold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MapPin className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.quiz.goCentersBtn}</span>
            </button>
            <button
              type="button"
              onClick={handleRetake}
              className="w-full min-h-[52px] px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.quiz.retakeBtn}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
