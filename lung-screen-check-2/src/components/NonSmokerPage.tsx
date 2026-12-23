import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ChevronDown,
  Factory,
  Home,
  Info,
  MapPin,
  PhoneCall,
  Sparkles,
  Users,
  Wind,
} from 'lucide-react';
import { LangCode, Translations } from '../lib/i18n';
import { trackEvent } from '../lib/analytics';
import { PhotoFrame } from './PhotoFrame';

interface NonSmokerPageProps {
  t: Translations;
  lang: LangCode;
  onBack: () => void;
  onGoCenters: () => void;
  onGoQuiz: () => void;
}

const HOME_AIR_PHOTO = '/src/assets/images/home_air_radon_1797994232180.jpg';
const RISK_ICONS = [Users, Home, Wind, Factory];

export function NonSmokerPage({
  t,
  lang,
  onBack,
  onGoCenters,
  onGoQuiz,
}: NonSmokerPageProps) {
  const [showScript, setShowScript] = useState(false);

  return (
    <section className="page-enter max-w-4xl mx-auto px-3 sm:px-6 py-5 sm:py-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 min-h-[44px] text-base font-semibold text-[#1E3A8A] hover:text-blue-950 transition-colors mb-3 cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>{t.back}</span>
      </button>

      {/* Photo-Led Header Card */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch mb-6">
        <PhotoFrame
          src={HOME_AIR_PHOTO}
          alt={t.nonSmoker.photoAlt}
          className="md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full"
        />
        <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-center">
          <p className="text-xs sm:text-sm font-bold text-[#1E3A8A] mb-1.5">
            {t.nonSmoker.stepLabel}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {t.nonSmoker.headline}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#1E3A8A]">
            {t.nonSmoker.englishMotto}
          </p>
          <p className="mt-3 text-sm text-slate-600 leading-snug">{t.nonSmoker.honestNote}</p>
        </div>
      </div>

      {/* 2x2 Visual Icon Grid */}
      <div className="mb-6">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-3">
          {t.nonSmoker.risksHeading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {t.nonSmoker.risks.map((risk, idx) => {
            const Icon = RISK_ICONS[idx] ?? Info;
            return (
              <article
                key={risk.title}
                className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#1E3A8A] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                    {risk.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-snug">{risk.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Compact Visual Warning Symptoms Row */}
      <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 sm:p-5 mb-6">
        <div className="flex items-center gap-2 text-base font-extrabold text-amber-900 mb-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-amber-700" aria-hidden="true" />
          <h2>{t.nonSmoker.symptomsHeading}</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {t.nonSmoker.symptomsChips.map((symptom) => (
            <div
              key={symptom}
              className="bg-white border border-amber-200 rounded-xl px-3 py-2.5 text-sm font-bold text-amber-950 text-center"
            >
              {symptom}
            </div>
          ))}
        </div>
      </div>

      {/* Hotline + Collapsible Call Script + Centers + Quiz */}
      <div className="space-y-3">
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 space-y-2.5">
          <a
            href="tel:+18449375864"
            onClick={() => trackEvent('hotline_click', 'nonsmoker_page')}
            className="w-full min-h-[54px] px-5 py-3 rounded-xl bg-[#065F46] hover:bg-emerald-900 text-white font-bold text-base sm:text-lg flex items-center justify-center gap-2.5 transition-colors text-center"
          >
            <PhoneCall className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.nonSmoker.ctaHotline}</span>
          </a>

          <button
            type="button"
            onClick={() => setShowScript((prev) => !prev)}
            aria-expanded={showScript}
            className="w-full min-h-[44px] px-3 text-sm font-bold text-[#065F46] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>{t.bottomBar.scriptTitle}</span>
            <ChevronDown
              className={`w-4 h-4 shrink-0 transition-transform ${showScript ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {showScript && (
            <div className="bg-white border border-emerald-200 rounded-xl p-3.5 text-sm sm:text-base text-slate-900 space-y-1.5">
              <p className="font-bold">“{t.bottomBar.scriptEnglish}”</p>
              {lang !== 'en' && (
                <p className="text-slate-600 text-sm">{t.bottomBar.scriptLocal}</p>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onGoCenters}
            className="w-full min-h-[54px] px-5 py-3.5 rounded-xl bg-[#1E3A8A] hover:bg-blue-950 text-white font-bold text-base sm:text-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <MapPin className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.nonSmoker.ctaCenters}</span>
          </button>
          <button
            type="button"
            onClick={onGoQuiz}
            className="w-full min-h-[54px] px-5 py-3.5 rounded-xl bg-white hover:bg-[#EFF6FF] text-[#1E3A8A] border-2 border-[#1E3A8A] font-bold text-base sm:text-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Sparkles className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.nonSmoker.ctaQuiz}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
