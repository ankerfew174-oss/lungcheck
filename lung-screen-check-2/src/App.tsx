import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Globe,
  MapPin,
  MessageSquareText,
  PhoneCall,
  Share2,
  SkipForward,
  X,
} from 'lucide-react';
import {
  I18N,
  LANGUAGES,
  LangCode,
  detectInitialLanguage,
  persistLanguagePreference,
} from './lib/i18n';
import {
  buildShareUrl,
  getSourceChannel,
  isDebugMode,
  trackEvent,
} from './lib/analytics';
import { copyTextToClipboard } from './lib/clipboard';
import { CalculatorPage } from './components/CalculatorPage';
import { NonSmokerPage } from './components/NonSmokerPage';
import { QuizPage } from './components/QuizPage';
import { CentersPage } from './components/CentersPage';
import { DebugDashboard } from './components/DebugDashboard';
import { PhotoFrame } from './components/PhotoFrame';

type PageId = 'home' | 'triage' | 'calculator' | 'nonsmoker' | 'quiz' | 'centers';

const HERO_PHOTO = '/src/assets/images/hero_family_care_1797994230952.jpg';
const HOME_FACT_PHOTOS = [
  '/src/assets/images/doctor_conversation_1797994231649.jpg',
  '/src/assets/images/scan_ct_comfort_1797994231473.jpg',
  '/src/assets/images/home_air_radon_1797994232180.jpg',
] as const;

const TEXT_SIZE_STORAGE_KEY = 'lsc_text_size_v1';

function readInitialLargeText(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(TEXT_SIZE_STORAGE_KEY) === 'large';
  } catch {
    return false;
  }
}

export default function App() {
  const [lang, setLang] = useState<LangCode>(() => detectInitialLanguage());
  const [largeText, setLargeText] = useState<boolean>(() => readInitialLargeText());
  const [page, setPage] = useState<PageId>('home');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [hotlineScriptOpen, setHotlineScriptOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string>('');
  const debugEnabled = isDebugMode();

  const historyRef = useRef<PageId[]>([]);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const trackedPageViewRef = useRef(false);

  const t = I18N[lang];
  const currentLangOption = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  // Record initial anonymous page_view with ?src= or ?s= channel once per session load
  useEffect(() => {
    if (trackedPageViewRef.current) return;
    trackedPageViewRef.current = true;
    trackEvent('page_view', getSourceChannel());
  }, []);

  // Sync <html lang="..."> (en, zh-Hans, zh-Hant, es, ko, vi) for browser auto-translate
  useEffect(() => {
    document.documentElement.lang = currentLangOption.htmlLang;
  }, [currentLangOption.htmlLang]);

  // Sync Large-Text Accessibility root class (~20% font scale)
  useEffect(() => {
    document.documentElement.classList.toggle('text-scale-lg', largeText);
    try {
      window.localStorage.setItem(TEXT_SIZE_STORAGE_KEY, largeText ? 'large' : 'normal');
    } catch {
      // Ignore storage errors
    }
  }, [largeText]);

  // Close popovers on outside click or Escape key
  useEffect(() => {
    if (!langMenuOpen && !hotlineScriptOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setHotlineScriptOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langMenuOpen, hotlineScriptOpen]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 3000);
  }, []);

  const navigateTo = useCallback(
    (next: PageId) => {
      if (next === page) return;
      historyRef.current = [...historyRef.current.slice(-10), page];
      setPage(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [page],
  );

  const goBack = useCallback(() => {
    const stack = historyRef.current;
    if (stack.length === 0) {
      setPage('home');
    } else {
      const previous = stack[stack.length - 1];
      historyRef.current = stack.slice(0, -1);
      setPage(previous);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLanguageSelect = (nextLang: LangCode) => {
    setLangMenuOpen(false);
    if (nextLang === lang) return;
    setLang(nextLang);
    persistLanguagePreference(nextLang);
    trackEvent('lang_switch', nextLang);
  };

  const handleToggleTextSize = () => {
    setLargeText((prev) => {
      const next = !prev;
      trackEvent('text_size_toggle', next ? 'large' : 'normal');
      return next;
    });
  };

  const handleShareCopy = useCallback(
    async (origin: string) => {
      const shortUrl = buildShareUrl();
      const fullPayload = `${t.shareMessage} ${shortUrl}`;
      const ok = await copyTextToClipboard(fullPayload);
      trackEvent('share_copy', origin);
      if (ok) {
        showToast(t.toast.shareCopied);
      } else {
        showToast(t.toast.copyFailed);
      }
    },
    [showToast, t.shareMessage, t.toast.copyFailed, t.toast.shareCopied],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 overflow-x-hidden">
      {/* Persistent Top Header — 375px Safe Compact 3-Zone Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-6">
          {/* Zone 1: Brand Title */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-left text-sm sm:text-lg font-extrabold tracking-tight text-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
          >
            {t.brandTitle}
            <span className="hidden md:inline font-semibold text-slate-400 mx-2">|</span>
            <span className="hidden md:inline font-bold text-slate-700">{t.brandSubtitle}</span>
          </button>

          {/* Zone 2: Clean Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600"
          >
            {(
              [
                { id: 'home', label: t.nav.home },
                { id: 'triage', label: t.nav.check },
                { id: 'nonsmoker', label: t.nav.nonSmoker },
                { id: 'centers', label: t.nav.centers },
                { id: 'quiz', label: t.nav.quiz },
              ] as { id: PageId; label: string }[]
            ).map((item) => {
              const active =
                page === item.id || (item.id === 'triage' && page === 'calculator');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#1E3A8A] border-[#1E3A8A]'
                      : 'text-slate-600 border-transparent hover:text-[#1E3A8A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Large-Text Accessibility Toggle (A-/A+) + 6-Language Switcher */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleTextSize}
              aria-pressed={largeText}
              aria-label={t.textSizeLabel}
              title={t.textSizeLabel}
              className={`min-h-[44px] min-w-[48px] px-2.5 sm:px-3 py-1.5 rounded-xl border font-extrabold text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                largeText
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300'
              }`}
            >
              {largeText ? t.textSizeNormal : t.textSizeLarger}
            </button>

            <div ref={langMenuRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                aria-label="Switch language"
                className="min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#EFF6FF] hover:bg-blue-100 text-[#1E3A8A] border border-blue-200 font-bold text-sm flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="sm:hidden">{currentLangOption.shortLabel}</span>
                <span className="hidden sm:inline">{currentLangOption.nativeLabel}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${langMenuOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Select language"
                  className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50"
                >
                  {LANGUAGES.map((option) => {
                    const selected = option.code === lang;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => handleLanguageSelect(option.code)}
                        className={`w-full min-h-[44px] px-4 py-2 text-left text-base font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#EFF6FF] text-[#1E3A8A]'
                            : 'text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-slate-400 w-6">
                            {option.shortLabel}
                          </span>
                          <span>{option.nativeLabel}</span>
                        </span>
                        {selected && <span className="text-xs font-bold text-[#1E3A8A]">✓</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Privacy & Disclaimer Promise Strip */}
      <div className="bg-[#EFF6FF] border-b border-blue-100">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 text-center text-xs sm:text-sm font-semibold text-[#1E3A8A]">
          {t.privacyBar}
        </div>
      </div>

      {/* Main Single-Page View Container */}
      <main className="flex-1 pb-24 sm:pb-24">
        {/* PAGE 1: Photo-Led Gentle Icebreaker Home */}
        {page === 'home' && (
          <section className="page-enter max-w-6xl mx-auto px-3 sm:px-6 py-5 sm:py-9">
            {/* Hero Split: Concise Copy + CTAs paired with Warm Couple Photograph */}
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-center order-2 lg:order-1">
                <p className="text-xs sm:text-sm font-bold text-[#1E3A8A] mb-2">
                  {t.home.kicker}
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                  {t.home.headline}
                </h1>
                <p className="mt-2.5 text-base sm:text-lg text-slate-600 leading-snug">
                  {t.home.subheadline}
                </p>

                {/* Soft Thumb-Friendly Action Buttons */}
                <div className="mt-6 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('triage')}
                    className="w-full min-h-[56px] px-6 py-3.5 rounded-xl bg-[#1E3A8A] hover:bg-blue-950 text-white font-extrabold text-base sm:text-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>{t.home.primaryCta}</span>
                    <ChevronRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigateTo('centers')}
                      className="w-full min-h-[50px] px-4 py-3 rounded-xl bg-white hover:bg-[#EFF6FF] text-[#1E3A8A] border-2 border-[#1E3A8A] font-bold text-sm sm:text-base flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.home.secondaryCta}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShareCopy('home_hero')}
                      className="w-full min-h-[50px] px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm sm:text-base flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Share2 className="w-4 h-4 shrink-0 text-[#1E3A8A]" aria-hidden="true" />
                      <span>{t.home.tertiaryCta}</span>
                    </button>
                  </div>
                </div>
              </div>

              <PhotoFrame
                src={HERO_PHOTO}
                alt={t.home.heroAlt}
                className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:h-full order-1 lg:order-2"
              />
            </div>

            {/* 3 Visual Photo Value Cards (Fewer Words, Clear Photography) */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {t.home.facts.map((fact, idx) => {
                const isFirstZeroCost = idx === 0;
                return (
                  <article
                    key={fact.title}
                    className={`rounded-2xl overflow-hidden border flex flex-col ${
                      isFirstZeroCost
                        ? 'bg-emerald-50 border-emerald-300'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <PhotoFrame
                      src={HOME_FACT_PHOTOS[idx]}
                      alt={fact.alt}
                      className="aspect-[4/3] w-full"
                    />
                    <div className="p-4 sm:p-5">
                      <h2
                        className={`text-lg font-extrabold leading-snug ${
                          isFirstZeroCost ? 'text-[#065F46]' : 'text-slate-900'
                        }`}
                      >
                        {fact.title}
                      </h2>
                      <p
                        className={`mt-1 text-sm sm:text-base leading-snug ${
                          isFirstZeroCost ? 'text-emerald-950' : 'text-slate-600'
                        }`}
                      >
                        {fact.desc}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* PAGE 2: Gentle 3-Option Soft Branching */}
        {page === 'triage' && (
          <section className="page-enter max-w-3xl mx-auto px-3 sm:px-6 py-5 sm:py-8">
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-2 min-h-[44px] text-base font-semibold text-[#1E3A8A] hover:text-blue-950 transition-colors mb-3 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.back}</span>
            </button>

            <header className="mb-6">
              <p className="text-sm font-semibold text-[#1E3A8A] mb-1.5">{t.triage.stepLabel}</p>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {t.triage.headline}
              </h1>
              <p className="mt-2 text-base text-slate-600">{t.triage.subtext}</p>
            </header>

            <div className="space-y-3.5">
              {/* Branch A: Current or past smoking history */}
              <button
                type="button"
                onClick={() => {
                  trackEvent('branch_select', 'smoking_history');
                  navigateTo('calculator');
                }}
                className="w-full text-left min-h-[84px] p-5 sm:p-6 rounded-2xl bg-white hover:bg-[#EFF6FF] border-2 border-slate-200 hover:border-[#1E3A8A] flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    {t.triage.branchA.title}
                  </h2>
                  <p className="mt-1 text-sm sm:text-base text-slate-600">
                    {t.triage.branchA.subtitle}
                  </p>
                </div>
                <ChevronRight className="w-6 h-6 text-[#1E3A8A] shrink-0" aria-hidden="true" />
              </button>

              {/* Branch B: No smoking history */}
              <button
                type="button"
                onClick={() => {
                  trackEvent('branch_select', 'non_smoker');
                  navigateTo('nonsmoker');
                }}
                className="w-full text-left min-h-[84px] p-5 sm:p-6 rounded-2xl bg-white hover:bg-emerald-50 border-2 border-slate-200 hover:border-[#065F46] flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    {t.triage.branchB.title}
                  </h2>
                  <p className="mt-1 text-sm sm:text-base text-slate-600">
                    {t.triage.branchB.subtitle}
                  </p>
                </div>
                <ChevronRight className="w-6 h-6 text-[#065F46] shrink-0" aria-hidden="true" />
              </button>

              {/* Skip Option */}
              <button
                type="button"
                onClick={() => {
                  trackEvent('branch_select', 'skip');
                  navigateTo('nonsmoker');
                }}
                className="w-full text-left min-h-[70px] p-4 sm:p-5 rounded-2xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <SkipForward className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <h2 className="text-base sm:text-lg font-bold text-slate-800">
                      {t.triage.skip.title}
                    </h2>
                    <p className="mt-0.5 text-sm text-slate-600">{t.triage.skip.subtitle}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-500 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </section>
        )}

        {/* PAGE 3A: Upgraded 3-Step Calculator & Traffic-Light Results */}
        {page === 'calculator' && (
          <CalculatorPage
            t={t}
            lang={lang}
            onBack={goBack}
            onGoCenters={() => navigateTo('centers')}
            onGoQuiz={() => navigateTo('quiz')}
            onToast={showToast}
          />
        )}

        {/* PAGE 3B: Streamlined Non-Smoker Photo + 2x2 Visual Guide */}
        {page === 'nonsmoker' && (
          <NonSmokerPage
            t={t}
            lang={lang}
            onBack={goBack}
            onGoCenters={() => navigateTo('centers')}
            onGoQuiz={() => navigateTo('quiz')}
          />
        )}

        {/* PAGE 4: One-Screen-Fit 3-Question Anonymous Quiz */}
        {page === 'quiz' && (
          <QuizPage
            t={t}
            onBack={goBack}
            onShare={handleShareCopy}
            onGoCenters={() => navigateTo('centers')}
          />
        )}

        {/* PAGE 5: Dual No-Login Maps (Google Maps & Apple Maps) */}
        {page === 'centers' && (
          <CentersPage
            t={t}
            onBack={goBack}
            onGoQuiz={() => navigateTo('quiz')}
            onGoHome={() => navigateTo('home')}
          />
        )}
      </main>

      {/* Expandable One-Tap Hotline Call Script Drawer (opens above sticky bar) */}
      {hotlineScriptOpen && (
        <div
          role="dialog"
          aria-label={t.bottomBar.scriptTitle}
          className="fixed bottom-[68px] inset-x-3 sm:inset-x-auto sm:left-6 sm:max-w-md z-50 bg-white border-2 border-[#065F46] rounded-2xl shadow-2xl p-4"
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <p className="text-sm font-extrabold text-[#065F46]">{t.bottomBar.scriptTitle}</p>
            <button
              type="button"
              onClick={() => setHotlineScriptOpen(false)}
              aria-label="Close call script"
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-base font-bold text-slate-900 leading-snug bg-emerald-50 border border-emerald-200 rounded-xl p-3">
            “{t.bottomBar.scriptEnglish}”
          </p>
          {lang !== 'en' && (
            <p className="mt-2 text-sm text-slate-600">{t.bottomBar.scriptLocal}</p>
          )}
          <a
            href="tel:+18449375864"
            onClick={() => trackEvent('hotline_click', 'script_drawer')}
            className="mt-3 w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-emerald-900 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
          >
            <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.bottomBar.callNow}</span>
          </a>
        </div>
      )}

      {/* Fixed Persistent Bottom Bar (Hotline + One-Tap Call Script + Short Share Link) */}
      <footer className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2.5 sm:px-6 pt-2 pb-safe">
        <div className="max-w-6xl mx-auto flex items-center gap-2 sm:gap-3">
          <a
            href="tel:+18449375864"
            onClick={() => trackEvent('hotline_click', 'bottom_bar')}
            className="flex-1 min-w-0 min-h-[48px] px-2.5 sm:px-4 py-2 rounded-xl bg-[#065F46] hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors text-center"
          >
            <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              <span className="hidden md:inline">{t.bottomBar.hotlinePrefix}: </span>
              {t.bottomBar.hotlineNumber}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setHotlineScriptOpen((prev) => !prev)}
            aria-expanded={hotlineScriptOpen}
            aria-label={t.bottomBar.scriptBtn}
            className={`min-h-[48px] px-2.5 sm:px-3.5 py-2 rounded-xl border font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              hotlineScriptOpen
                ? 'bg-emerald-100 text-[#065F46] border-emerald-400'
                : 'bg-emerald-50 hover:bg-emerald-100 text-[#065F46] border-emerald-200'
            }`}
          >
            <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.bottomBar.scriptBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => handleShareCopy('bottom_bar')}
            className="flex-1 min-w-0 min-h-[48px] px-2.5 sm:px-4 py-2 rounded-xl bg-[#1E3A8A] hover:bg-blue-950 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.bottomBar.shareBtn}</span>
          </button>
        </div>
      </footer>

      {/* Accessible Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] px-5 py-3 rounded-xl bg-slate-900 text-white text-sm sm:text-base font-semibold shadow-xl text-center"
        >
          {toastMessage}
        </div>
      )}

      {/* Hidden by default — Only rendered when URL has ?debug=1 */}
      {debugEnabled && <DebugDashboard />}
    </div>
  );
}
