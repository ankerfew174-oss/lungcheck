import { useState } from 'react';
import {
  ArrowLeft,
  Compass,
  ExternalLink,
  Home,
  Lock,
  MapPin,
  PhoneCall,
  Sparkles,
  X,
} from 'lucide-react';
import { Translations } from '../lib/i18n';
import { trackEvent } from '../lib/analytics';
import { PhotoFrame } from './PhotoFrame';

interface CentersPageProps {
  t: Translations;
  onBack: () => void;
  onGoQuiz: () => void;
  onGoHome: () => void;
}

const CLINIC_EXTERIOR_PHOTO = '/src/assets/images/clinic_exterior_map_1797994231330.jpg';

export function CentersPage({
  t,
  onBack,
  onGoQuiz,
  onGoHome,
}: CentersPageProps) {
  const [zip, setZip] = useState('');
  const [touched, setTouched] = useState(false);

  const isValidZip = /^\d{5}$/.test(zip);
  const showValidationError = touched && zip.length > 0 && !isValidZip;

// Zero-API embedded map + direct search links anchored to the entered ZIP
  const searchQuery = encodeURIComponent(
    `low dose CT lung cancer screening ${zip}`
  );

  const googleMapsUrl = isValidZip
    ? `https://www.google.com/maps/search/${searchQuery}`
    : '';

  const googleEmbedUrl = isValidZip
    ? `https://maps.google.com/maps?q=${encodeURIComponent(
        `imaging center ${zip}`
      )}&t=&z=12&ie=UTF8&iwloc=&output=embed`
    : '';

  const appleMapsUrl = isValidZip
    ? `https://maps.apple.com/?q=imaging+center&address=${zip}`
    : '';

  const handleZipChange = (raw: string) => {
    const digitsOnly = raw.replace(/\D/g, '').slice(0, 5);
    setZip(digitsOnly);
    if (digitsOnly.length > 0) {
      setTouched(true);
    }
  };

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

      {/* Photo Header + ZIP Input Card */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mb-6">
        <PhotoFrame
          src={CLINIC_EXTERIOR_PHOTO}
          alt={t.centers.photoAlt}
          className="aspect-[16/7] sm:aspect-[16/5] w-full"
        />

        <div className="p-5 sm:p-7">
          <p className="text-xs sm:text-sm font-bold text-[#1E3A8A] mb-1">{t.centers.stepLabel}</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {t.centers.headline}
          </h1>

          {/* Compact Privacy Line */}
          <p className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#065F46]">
            <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.centers.privacyBody}</span>
          </p>

          <div className="mt-5">
            <label
              htmlFor="zip-code-input"
              className="block text-base sm:text-lg font-extrabold text-slate-900 mb-2.5"
            >
              {t.centers.zipLabel}
            </label>

            <div className="relative max-w-xs">
              <input
                id="zip-code-input"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                pattern="[0-9]*"
                maxLength={5}
                value={zip}
                onChange={(e) => handleZipChange(e.target.value)}
                onBlur={() => setTouched(true)}
                placeholder={t.centers.zipPlaceholder}
                className="w-full min-h-[60px] pl-4 pr-12 text-3xl font-extrabold tracking-[0.2em] tabular-nums text-[#1E3A8A] placeholder:text-slate-400 placeholder:tracking-normal placeholder:text-lg placeholder:font-semibold bg-slate-50 border-2 border-slate-300 focus:border-[#1E3A8A] focus:bg-white rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-100 transition-colors"
              />
              {zip.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setZip('');
                    setTouched(false);
                  }}
                  aria-label="Clear ZIP code"
                  className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-500 hover:text-slate-900 rounded-lg cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {showValidationError && (
              <p role="alert" className="mt-2.5 text-sm sm:text-base font-bold text-amber-900">
                {t.centers.zipError}
              </p>
            )}

            {isValidZip && (
              <div className="mt-5 pt-5 border-t border-slate-200 space-y-3.5">
                <p className="text-sm sm:text-base font-bold text-[#065F46] tabular-nums">
                  {t.centers.zipReadyPrefix} {zip}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('zip_search_google', 'no_zip_stored')}
                    className="w-full min-h-[72px] p-4 sm:p-5 rounded-xl bg-[#1E3A8A] hover:bg-blue-950 text-white flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <MapPin className="w-6 h-6 shrink-0 mt-0.5 text-blue-200" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-base sm:text-lg font-extrabold leading-snug">
                          {t.centers.googleMapsBtn}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm text-blue-100">
                          {t.centers.googleMapsSub}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 shrink-0 text-blue-200" aria-hidden="true" />
                  </a>

                  <a
                    href={appleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('zip_search_apple', 'no_zip_stored')}
                    className="w-full min-h-[72px] p-4 sm:p-5 rounded-xl bg-[#065F46] hover:bg-emerald-900 text-white flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <Compass className="w-6 h-6 shrink-0 mt-0.5 text-emerald-200" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-base sm:text-lg font-extrabold leading-snug">
                          {t.centers.appleMapsBtn}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm text-emerald-100">
                          {t.centers.appleMapsSub}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 shrink-0 text-emerald-200" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Brief 2-Item Pre-Visit Reminder */}
      <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 sm:p-5 mb-6">
        <div className="flex items-start gap-3">
          <PhoneCall className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0">
            <h2 className="text-base font-extrabold text-amber-900">{t.centers.reminderTitle}</h2>
            <p className="mt-1 text-sm sm:text-base font-semibold text-amber-950 leading-relaxed">
              {t.centers.reminderItem1}
              <span className="mx-2 text-amber-600" aria-hidden="true">
                •
              </span>
              {t.centers.reminderItem2}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onGoQuiz}
          className="w-full min-h-[52px] px-4 py-3 rounded-xl bg-white hover:bg-[#EFF6FF] text-[#1E3A8A] border-2 border-[#1E3A8A] font-bold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Sparkles className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{t.centers.ctaQuiz}</span>
        </button>
        <button
          type="button"
          onClick={onGoHome}
          className="w-full min-h-[52px] px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Home className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{t.centers.ctaHome}</span>
        </button>
      </div>
    </section>
  );
}
