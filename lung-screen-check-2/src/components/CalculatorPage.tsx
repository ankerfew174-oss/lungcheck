import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCopy,
  MapPin,
  Minus,
  MinusCircle,
  Plus,
  Shirt,
  Sparkles,
  Stethoscope,
  Timer,
  UtensilsCrossed,
} from 'lucide-react';
import {
  AgeGroup,
  QuitDuration,
  SmokingStatus,
  evaluateEligibility,
} from '../lib/eligibility';
import { DOCTOR_ENGLISH_TEMPLATE, LangCode, Translations } from '../lib/i18n';
import { trackEvent } from '../lib/analytics';
import { copyTextToClipboard } from '../lib/clipboard';
import { PhotoFrame } from './PhotoFrame';

interface CalculatorPageProps {
  t: Translations;
  lang: LangCode;
  onBack: () => void;
  onGoCenters: () => void;
  onGoQuiz: () => void;
  onToast: (message: string) => void;
}

type CalcStep = 1 | 2 | 3;

const SCAN_ROOM_PHOTO = '/src/assets/images/scan_ct_comfort_1797994231473.jpg';
const DOCTOR_CHAT_PHOTO = '/src/assets/images/doctor_conversation_1797994231649.jpg';

const PACK_PRESETS = [
  { key: 'half', value: 0.5 },
  { key: 'one', value: 1.0 },
  { key: 'oneHalf', value: 1.5 },
  { key: 'two', value: 2.0 },
] as const;

export function CalculatorPage({
  t,
  lang,
  onBack,
  onGoCenters,
  onGoQuiz,
  onToast,
}: CalculatorPageProps) {
  const [step, setStep] = useState<CalcStep>(1);
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('50-77');
  const [packMode, setPackMode] = useState<'preset' | 'custom'>('preset');
  const [packsPerDay, setPacksPerDay] = useState<number>(1.0);
  const [customPacksText, setCustomPacksText] = useState<string>('1.25');
  const [yearsSmoked, setYearsSmoked] = useState<number>(20);
  const [smokingStatus, setSmokingStatus] = useState<SmokingStatus>('current');
  const [quitDuration, setQuitDuration] = useState<QuitDuration>('lte15');
  const [copiedNote, setCopiedNote] = useState(false);

  const [expandedWhy, setExpandedWhy] = useState<{
    uspstf: boolean;
    medicare: boolean;
    acs: boolean;
  }>({
    uspstf: false,
    medicare: false,
    acs: false,
  });

  const effectivePacks =
    packMode === 'custom'
      ? Math.max(0, Math.min(10, parseFloat(customPacksText) || 0))
      : packsPerDay;

  const result = evaluateEligibility({
    ageGroup,
    packsPerDay: effectivePacks,
    yearsSmoked,
    smokingStatus,
    quitDuration,
  });

  const formattedPackYears = Number.isInteger(result.packYears)
    ? String(result.packYears)
    : result.packYears.toFixed(1);

  const remainingTo20 = Math.max(0, Math.round((20 - result.packYears) * 10) / 10);
  const formattedRemaining = Number.isInteger(remainingTo20)
    ? String(remainingTo20)
    : remainingTo20.toFixed(1);
  const meterPercent = Math.min(100, Math.max(0, (result.packYears / 30) * 100));
  const thresholdMet = result.packYears >= 20;

  const englishDoctorText = DOCTOR_ENGLISH_TEMPLATE.replace('{packYears}', formattedPackYears);
  const localDoctorText = t.calc.doctorCard.localTemplate.replace(
    '{packYears}',
    formattedPackYears,
  );

  const guidelineMatchText =
    result.matchedGuidelines.length > 0
      ? result.matchedGuidelines.join(' / ')
      : t.calc.doctorCard.noMatch;

  const goToStep = (target: CalcStep) => {
    if (target === 3 && step !== 3) {
      trackEvent('calc_complete', result.outcomeBucket);
    }
    setStep(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyDoctorNote = async () => {
    const payload =
      lang === 'en'
        ? englishDoctorText
        : `${englishDoctorText}\n\n(${localDoctorText})`;
    const ok = await copyTextToClipboard(payload);
    if (ok) {
      setCopiedNote(true);
      onToast(t.toast.doctorNoteCopied);
      window.setTimeout(() => setCopiedNote(false), 2400);
    } else {
      onToast(t.toast.copyFailed);
    }
  };

  const adjustYears = (delta: number) => {
    setYearsSmoked((prev) => Math.max(1, Math.min(70, prev + delta)));
  };

  const toggleWhy = (key: 'uspstf' | 'medicare' | 'acs') => {
    setExpandedWhy((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderPackYearMeter = () => (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <p className="text-sm font-bold text-slate-700">{t.calc.meterTitle}</p>
        <div className="flex items-baseline gap-1.5">
          <span
            className={`text-2xl sm:text-3xl font-extrabold tabular-nums ${
              thresholdMet ? 'text-[#065F46]' : 'text-[#1E3A8A]'
            }`}
          >
            {formattedPackYears}
          </span>
          <span className="text-sm font-semibold text-slate-600">
            {t.calc.packYearsUnit}
          </span>
        </div>
      </div>

      {/* Horizontal 0 -> 30+ Progress Bar with 20 Marker */}
      <div className="relative pt-1 pb-6">
        <div className="h-4 w-full rounded-full bg-slate-200 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-200 ${
              thresholdMet ? 'bg-[#065F46]' : 'bg-[#1E3A8A]'
            }`}
            style={{ width: `${meterPercent}%` }}
          />
        </div>

        {/* 20 Pack-Year Marker Line at 66.67% */}
        <div
          className="absolute top-0 bottom-4 left-[66.67%] w-0.5 bg-slate-900"
          aria-hidden="true"
        />
        <div className="flex justify-between text-xs font-semibold text-slate-500 tabular-nums mt-1.5 relative">
          <span>0</span>
          <span className="absolute left-[66.67%] -translate-x-1/2 font-extrabold text-slate-900">
            {t.calc.meterMarkerLabel}
          </span>
          <span>30+</span>
        </div>
      </div>

      {/* Status Line */}
      <div className="flex items-center gap-2 text-sm sm:text-base font-bold">
        {thresholdMet ? (
          <span className="inline-flex items-center gap-1.5 text-[#065F46]">
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.calc.meterMet}</span>
          </span>
        ) : (
          <span className="text-[#1E3A8A] tabular-nums">
            {t.calc.meterRemaining.replace('{diff}', formattedRemaining)}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <section className="page-enter max-w-4xl mx-auto px-3 sm:px-6 py-5 sm:py-8">
      <button
        type="button"
        onClick={step === 1 ? onBack : () => goToStep((step - 1) as CalcStep)}
        className="inline-flex items-center gap-2 min-h-[44px] text-base font-semibold text-[#1E3A8A] hover:text-blue-950 transition-colors mb-3 cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>{t.back}</span>
      </button>

      {/* Step 1 -> 2 -> 3 Interactive Progress Bar */}
      <nav aria-label="Calculator steps" className="mb-6">
        <ol className="grid grid-cols-3 gap-2">
          {([1, 2, 3] as CalcStep[]).map((stepNum) => {
            const isActive = step === stepNum;
            const isDone = step > stepNum;
            return (
              <li key={stepNum} className="min-w-0">
                <button
                  type="button"
                  onClick={() => goToStep(stepNum)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`w-full min-h-[48px] px-2 sm:px-3 py-2 rounded-xl border text-center text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : isDone
                        ? 'bg-[#ECFDF5] text-[#065F46] border-emerald-300'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className="block leading-tight">{t.calc.steps[stepNum - 1]}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* STEP 1: Age & Smoking History */}
      {step === 1 && (
        <div className="page-enter bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6">
          <div>
            <label className="block text-lg font-extrabold text-slate-900 mb-3">
              {t.calc.q1Age}
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(['under50', '50-77', '78-80', 'over80'] as AgeGroup[]).map((group) => {
                const active = ageGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setAgeGroup(group)}
                    className={`min-h-[54px] px-3 py-3 rounded-xl text-base font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-[#EFF6FF] hover:border-blue-300'
                    }`}
                  >
                    {t.calc.ageOptions[group]}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-slate-100" />

          <div>
            <label className="block text-lg font-extrabold text-slate-900 mb-3">
              {t.calc.q4Status}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSmokingStatus('current')}
                className={`min-h-[54px] px-3 py-3 rounded-xl text-base font-bold border transition-colors cursor-pointer ${
                  smokingStatus === 'current'
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-[#EFF6FF] hover:border-blue-300'
                }`}
              >
                {t.calc.statusCurrent}
              </button>
              <button
                type="button"
                onClick={() => setSmokingStatus('former')}
                className={`min-h-[54px] px-3 py-3 rounded-xl text-base font-bold border transition-colors cursor-pointer ${
                  smokingStatus === 'former'
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-[#EFF6FF] hover:border-blue-300'
                }`}
              >
                {t.calc.statusFormer}
              </button>
            </div>

            {smokingStatus === 'former' && (
              <div className="mt-4 p-4 rounded-xl bg-[#EFF6FF] border border-blue-200">
                <label className="block text-base font-extrabold text-[#1E3A8A] mb-3">
                  {t.calc.q4bQuitTime}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setQuitDuration('lte15')}
                    className={`min-h-[52px] px-4 py-3 rounded-xl text-base font-bold border transition-colors cursor-pointer ${
                      quitDuration === 'lte15'
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-white text-slate-800 border-blue-200 hover:border-[#1E3A8A]'
                    }`}
                  >
                    {t.calc.quitLte15}
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuitDuration('gt15')}
                    className={`min-h-[52px] px-4 py-3 rounded-xl text-base font-bold border transition-colors cursor-pointer ${
                      quitDuration === 'gt15'
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-white text-slate-800 border-blue-200 hover:border-[#1E3A8A]'
                    }`}
                  >
                    {t.calc.quitGt15}
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => goToStep(2)}
            className="w-full min-h-[56px] px-6 py-3.5 rounded-xl bg-[#1E3A8A] hover:bg-blue-950 text-white font-extrabold text-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>{t.calc.nextPackYears}</span>
            <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* STEP 2: Pack-Years & Live Threshold Meter */}
      {step === 2 && (
        <div className="page-enter space-y-5">
          {renderPackYearMeter()}

          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <label className="text-lg font-extrabold text-slate-900">{t.calc.q2Packs}</label>
                <span className="text-sm font-medium text-slate-500">{t.calc.packsHint}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {PACK_PRESETS.map((preset) => {
                  const active = packMode === 'preset' && packsPerDay === preset.value;
                  return (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={() => {
                        setPackMode('preset');
                        setPacksPerDay(preset.value);
                      }}
                      className={`min-h-[52px] px-3 py-3 rounded-xl text-base font-bold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-[#EFF6FF] hover:border-blue-300'
                      }`}
                    >
                      {t.calc.packPresets[preset.key]}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setPackMode('custom')}
                  className={`min-h-[52px] px-3 py-3 rounded-xl text-base font-bold border transition-colors cursor-pointer ${
                    packMode === 'custom'
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-[#EFF6FF] hover:border-blue-300'
                  }`}
                >
                  {t.calc.packPresets.custom}
                </button>
              </div>

              {packMode === 'custom' && (
                <div className="mt-3">
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0.1"
                    max="10"
                    step="0.1"
                    value={customPacksText}
                    onChange={(e) => setCustomPacksText(e.target.value)}
                    placeholder={t.calc.customPackPlaceholder}
                    aria-label={t.calc.q2Packs}
                    className="w-full min-h-[54px] px-4 text-xl font-bold tabular-nums text-slate-900 bg-white border-2 border-[#1E3A8A] rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200"
                  />
                </div>
              )}
            </div>

            <hr className="border-slate-100" />

            <div>
              <label className="block text-lg font-extrabold text-slate-900 mb-3">
                {t.calc.q3Years}
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => adjustYears(-1)}
                  disabled={yearsSmoked <= 1}
                  aria-label={t.calc.decreaseYears}
                  className="min-w-[54px] min-h-[54px] flex items-center justify-center rounded-xl bg-slate-100 hover:bg-[#EFF6FF] text-[#1E3A8A] border border-slate-200 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Minus className="w-6 h-6" />
                </button>

                <div className="flex-1 flex items-center justify-center gap-2 min-h-[54px] px-3 rounded-xl bg-[#EFF6FF] border border-blue-200">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={70}
                    value={yearsSmoked}
                    onChange={(e) => {
                      const parsed = parseInt(e.target.value, 10);
                      if (!Number.isNaN(parsed)) {
                        setYearsSmoked(Math.max(1, Math.min(70, parsed)));
                      }
                    }}
                    aria-label={t.calc.q3Years}
                    className="w-16 text-center text-2xl sm:text-3xl font-extrabold tabular-nums text-[#1E3A8A] bg-transparent focus:outline-none"
                  />
                  <span className="text-base sm:text-lg font-bold text-[#1E3A8A]">
                    {t.calc.yearsUnit}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => adjustYears(1)}
                  disabled={yearsSmoked >= 70}
                  aria-label={t.calc.increaseYears}
                  className="min-w-[54px] min-h-[54px] flex items-center justify-center rounded-xl bg-slate-100 hover:bg-[#EFF6FF] text-[#1E3A8A] border border-slate-200 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Plus className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {[10, 15, 20, 30, 40].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setYearsSmoked(yr)}
                    className={`min-h-[44px] px-3.5 rounded-lg text-sm font-bold tabular-nums border transition-colors cursor-pointer ${
                      yearsSmoked === yr
                        ? 'bg-blue-100 text-[#1E3A8A] border-blue-300'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {yr} {t.calc.yearsUnit}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => goToStep(3)}
              className="w-full min-h-[56px] px-6 py-3.5 rounded-xl bg-[#1E3A8A] hover:bg-blue-950 text-white font-extrabold text-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>{t.calc.seeResults}</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Traffic-Light Results + Photo Scan Prep + Screenshot-Ready Doctor Card */}
      {step === 3 && (
        <div className="page-enter space-y-6">
          <div className="space-y-2">
            {renderPackYearMeter()}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="min-h-[44px] px-3 text-sm font-bold text-[#1E3A8A] hover:underline cursor-pointer"
              >
                {t.calc.editAnswers}
              </button>
            </div>
          </div>

          {/* 3 Traffic-Light Result Cards */}
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">
              {t.calc.standardsHeading}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* 1. USPSTF */}
              <article
                className={`rounded-2xl p-5 border-2 flex flex-col justify-between ${
                  result.uspstfEligible
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                    : 'bg-slate-100 border-slate-300 text-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 font-extrabold text-base">
                    {result.uspstfEligible ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <MinusCircle className="w-5 h-5 shrink-0 text-slate-500" aria-hidden="true" />
                    )}
                    <span>
                      {result.uspstfEligible ? t.calc.statusLikelyZero : t.calc.statusNotEligible}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-extrabold text-slate-900">{t.calc.uspstf.name}</h3>
                  <p className="mt-1 text-sm opacity-90">{t.calc.uspstf.shortRule}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-black/10">
                  <button
                    type="button"
                    onClick={() => toggleWhy('uspstf')}
                    aria-expanded={expandedWhy.uspstf}
                    className="w-full min-h-[44px] flex items-center justify-between text-sm font-bold cursor-pointer"
                  >
                    <span>{t.calc.whyToggle}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${expandedWhy.uspstf ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {expandedWhy.uspstf && (
                    <p className="mt-1.5 text-sm leading-relaxed">{t.calc.uspstf.detail}</p>
                  )}
                </div>
              </article>

              {/* 2. Medicare Part B */}
              <article
                className={`rounded-2xl p-5 border-2 flex flex-col justify-between ${
                  result.medicareEligible
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                    : 'bg-slate-100 border-slate-300 text-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 font-extrabold text-base">
                    {result.medicareEligible ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <MinusCircle className="w-5 h-5 shrink-0 text-slate-500" aria-hidden="true" />
                    )}
                    <span>
                      {result.medicareEligible ? t.calc.statusLikelyZero : t.calc.statusNotEligible}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-extrabold text-slate-900">
                    {t.calc.medicare.name}
                  </h3>
                  <p className="mt-1 text-sm opacity-90">{t.calc.medicare.shortRule}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-black/10">
                  <button
                    type="button"
                    onClick={() => toggleWhy('medicare')}
                    aria-expanded={expandedWhy.medicare}
                    className="w-full min-h-[44px] flex items-center justify-between text-sm font-bold cursor-pointer"
                  >
                    <span>{t.calc.whyToggle}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${expandedWhy.medicare ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {expandedWhy.medicare && (
                    <p className="mt-1.5 text-sm leading-relaxed">{t.calc.medicare.detail}</p>
                  )}
                </div>
              </article>

              {/* 3. ACS (2023) — Strictly Amber when ACS-only */}
              <article
                className={`rounded-2xl p-5 border-2 flex flex-col justify-between ${
                  result.acsOnly
                    ? 'bg-amber-50 border-amber-500 text-amber-900'
                    : result.acsEligible
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                      : 'bg-slate-100 border-slate-300 text-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 font-extrabold text-base">
                    {result.acsOnly ? (
                      <AlertTriangle className="w-5 h-5 shrink-0 text-amber-700" aria-hidden="true" />
                    ) : result.acsEligible ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <MinusCircle className="w-5 h-5 shrink-0 text-slate-500" aria-hidden="true" />
                    )}
                    <span>
                      {result.acsOnly
                        ? t.calc.statusCallInsurance
                        : result.acsEligible
                          ? t.calc.statusLikelyZero
                          : t.calc.statusNotEligible}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-extrabold text-slate-900">{t.calc.acs.name}</h3>
                  <p className="mt-1 text-sm opacity-90">{t.calc.acs.shortRule}</p>

                  {result.acsOnly && (
                    <p className="mt-2.5 text-sm font-bold leading-snug text-amber-950">
                      {t.calc.acs.acsOnlyShortWarning}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-black/10">
                  <button
                    type="button"
                    onClick={() => toggleWhy('acs')}
                    aria-expanded={expandedWhy.acs}
                    className="w-full min-h-[44px] flex items-center justify-between text-sm font-bold cursor-pointer"
                  >
                    <span>{t.calc.whyToggle}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${expandedWhy.acs ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {expandedWhy.acs && (
                    <p className="mt-1.5 text-sm leading-relaxed">
                      {result.acsOnly ? t.calc.acs.acsOnlyDetail : t.calc.acs.detail}
                    </p>
                  )}
                </div>
              </article>
            </div>
          </div>

          {/* Photo-Backed Scan Prep Card (Calm CT Room Photo + 3 Quick Steps) */}
          <div className="bg-[#EFF6FF] border border-blue-200 rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch">
            <PhotoFrame
              src={SCAN_ROOM_PHOTO}
              alt={t.calc.scanPrepAlt}
              className="sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:h-full"
            />
            <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-center">
              <h3 className="text-base sm:text-lg font-extrabold text-[#1E3A8A] mb-3">
                {t.calc.scanPrepTitle}
              </h3>
              <div className="space-y-2.5">
                <div className="bg-white rounded-xl px-3.5 py-2.5 border border-blue-100 flex items-center gap-3">
                  <UtensilsCrossed className="w-5 h-5 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                  <span className="text-sm sm:text-base font-bold text-slate-900">
                    {t.calc.scanPrepSteps[0]}
                  </span>
                </div>
                <div className="bg-white rounded-xl px-3.5 py-2.5 border border-blue-100 flex items-center gap-3">
                  <Timer className="w-5 h-5 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                  <span className="text-sm sm:text-base font-bold text-slate-900">
                    {t.calc.scanPrepSteps[1]}
                  </span>
                </div>
                <div className="bg-white rounded-xl px-3.5 py-2.5 border border-blue-100 flex items-center gap-3">
                  <Shirt className="w-5 h-5 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                  <span className="text-sm sm:text-base font-bold text-slate-900">
                    {t.calc.scanPrepSteps[2]}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Screenshot-Ready Doctor Conversation Card (with friendly clinic photo) */}
          <div className="bg-white border-2 border-[#1E3A8A] rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
              <PhotoFrame
                src={DOCTOR_CHAT_PHOTO}
                alt={t.calc.doctorCard.photoAlt}
                className="sm:col-span-4 aspect-[4/3] sm:aspect-auto sm:h-full"
              />
              <div className="sm:col-span-8 p-5 sm:p-6">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#1E3A8A] pb-2.5 border-b border-slate-200">
                  <Stethoscope className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{t.calc.doctorCard.headerBadge}</span>
                </div>

                {/* Dynamic Summary Line */}
                <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm sm:text-base font-bold text-slate-900 tabular-nums">
                  <span>
                    {t.calc.doctorCard.estimatePrefix} {formattedPackYears} {t.calc.packYearsUnit}
                  </span>
                  <span className="mx-2 text-slate-400" aria-hidden="true">
                    |
                  </span>
                  <span>
                    {t.calc.doctorCard.matchPrefix} {guidelineMatchText}
                  </span>
                </div>

                {/* Bilingual Script */}
                <div className="mt-3.5 space-y-2.5">
                  <div className="p-3.5 rounded-xl bg-[#EFF6FF] border border-blue-100">
                    <p className="text-xs font-bold text-[#1E3A8A] mb-1">
                      {t.calc.doctorCard.englishLabel}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                      “{englishDoctorText}”
                    </p>
                  </div>

                  {lang !== 'en' && (
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-xs font-bold text-slate-600 mb-1">
                        {t.calc.doctorCard.localLabel}
                      </p>
                      <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                        “{localDoctorText}”
                      </p>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleCopyDoctorNote}
                  className="mt-4 w-full min-h-[50px] px-4 py-3 rounded-xl bg-[#1E3A8A] hover:bg-blue-950 text-white font-bold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {copiedNote ? (
                    <>
                      <Check className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>{t.calc.doctorCard.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>{t.calc.doctorCard.copyScriptBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Next Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={onGoCenters}
              className="min-h-[54px] px-5 py-3.5 rounded-xl bg-[#1E3A8A] hover:bg-blue-950 text-white font-bold text-base sm:text-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MapPin className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.calc.ctaCenters}</span>
            </button>
            <button
              type="button"
              onClick={onGoQuiz}
              className="min-h-[54px] px-5 py-3.5 rounded-xl bg-white hover:bg-[#EFF6FF] text-[#1E3A8A] border-2 border-[#1E3A8A] font-bold text-base sm:text-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.calc.ctaQuiz}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
