/**
 * Zero-PII Anonymous Event Counter & Channel Tracker
 * - Never stores names, emails, phones, IP addresses, or ZIP codes.
 * - Reads `?src=` or short `?s=` for QR/share attribution and `?debug=1` for local summary.
 * - Stores local demo counts in localStorage; includes a single hook for a free static counter later.
 */

export type AnalyticsEventName =
  | 'page_view'
  | 'lang_switch'
  | 'text_size_toggle'
  | 'branch_select'
  | 'calc_complete'
  | 'zip_search_google'
  | 'zip_search_apple'
  | 'share_copy'
  | 'quiz_submit'
  | 'hotline_click';

export interface AnalyticsSnapshot {
  totals: Record<AnalyticsEventName, number>;
  breakdowns: Record<AnalyticsEventName, Record<string, number>>;
  quizOptions: {
    q1: Record<string, number>;
    q2: Record<string, number>;
    q3: Record<string, number>;
  };
  lastUpdated: string;
}

const STORAGE_KEY = 'lsc_anonymous_metrics_v1';

export const KNOWN_CHANNELS = [
  { code: 'club', label: 'School Club / Red Cross' },
  { code: 'lib1', label: 'Local Library Poster' },
  { code: 'senior', label: 'Senior Center Card' },
  { code: 'wechat', label: 'WeChat Family / Community' },
  { code: 'social', label: 'Xiaohongshu / Instagram' },
  { code: 'share', label: 'One-Click Share Link' },
] as const;

function createEmptySnapshot(): AnalyticsSnapshot {
  return {
    totals: {
      page_view: 0,
      lang_switch: 0,
      text_size_toggle: 0,
      branch_select: 0,
      calc_complete: 0,
      zip_search_google: 0,
      zip_search_apple: 0,
      share_copy: 0,
      quiz_submit: 0,
      hotline_click: 0,
    },
    breakdowns: {
      page_view: {},
      lang_switch: {},
      text_size_toggle: {},
      branch_select: {},
      calc_complete: {},
      zip_search_google: {},
      zip_search_apple: {},
      share_copy: {},
      quiz_submit: {},
      hotline_click: {},
    },
    quizOptions: {
      q1: {},
      q2: {},
      q3: {},
    },
    lastUpdated: new Date().toISOString(),
  };
}

export function getSourceChannel(): string {
  if (typeof window === 'undefined') return 'direct';
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get('src') ?? params.get('s') ?? '').trim();
  if (!raw) return 'direct';
  if (raw === 's') return 'share';
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32);
  return cleaned || 'direct';
}

export function isDebugMode(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('debug') === '1';
}

export function getAnalyticsSnapshot(): AnalyticsSnapshot {
  if (typeof window === 'undefined') return createEmptySnapshot();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptySnapshot();
    const parsed = JSON.parse(raw) as Partial<AnalyticsSnapshot>;
    const base = createEmptySnapshot();
    return {
      totals: { ...base.totals, ...(parsed.totals ?? {}) },
      breakdowns: { ...base.breakdowns, ...(parsed.breakdowns ?? {}) },
      quizOptions: {
        q1: { ...(parsed.quizOptions?.q1 ?? {}) },
        q2: { ...(parsed.quizOptions?.q2 ?? {}) },
        q3: { ...(parsed.quizOptions?.q3 ?? {}) },
      },
      lastUpdated: parsed.lastUpdated ?? base.lastUpdated,
    };
  } catch {
    return createEmptySnapshot();
  }
}

function saveSnapshot(snapshot: AnalyticsSnapshot): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    window.dispatchEvent(new CustomEvent('lsc-analytics-updated'));
  } catch {
    // Ignore storage quota or private-mode errors silently
  }
}

export function resetAnalyticsSnapshot(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('lsc-analytics-updated'));
  } catch {
    // Ignore
  }
}

/**
 * Optional external free static counter hook (GoatCounter, Cloudflare Web Analytics, or Google Apps Script).
 * Leave empty for 100% offline/local static mode; add 1 line here when ready to collect aggregate counts.
 */
function forwardToExternalStaticCounter(_name: AnalyticsEventName, _label: string): void {
  // Example for GoatCounter:
  // (window as any).goatcounter?.count({ path: `${_name}/${_label}`, event: true });
}

/**
 * Unified Zero-PII anonymous event tracker.
 * IMPORTANT: Never pass ZIP codes, names, emails, or personal identifiers into `label`.
 */
export function trackEvent(name: AnalyticsEventName, label = 'default'): void {
  const safeLabel = label.replace(/[^a-zA-Z0-9_.:-]/g, '_').slice(0, 48) || 'default';
  const snapshot = getAnalyticsSnapshot();
  snapshot.totals[name] = (snapshot.totals[name] ?? 0) + 1;
  snapshot.breakdowns[name] = snapshot.breakdowns[name] ?? {};
  snapshot.breakdowns[name][safeLabel] = (snapshot.breakdowns[name][safeLabel] ?? 0) + 1;
  snapshot.lastUpdated = new Date().toISOString();
  saveSnapshot(snapshot);

  forwardToExternalStaticCounter(name, safeLabel);
}

export function trackQuizSubmission(answers: { q1: string; q2: string; q3: string }): void {
  const snapshot = getAnalyticsSnapshot();
  snapshot.totals.quiz_submit = (snapshot.totals.quiz_submit ?? 0) + 1;
  const channel = getSourceChannel();
  snapshot.breakdowns.quiz_submit[channel] = (snapshot.breakdowns.quiz_submit[channel] ?? 0) + 1;
  snapshot.quizOptions.q1[answers.q1] = (snapshot.quizOptions.q1[answers.q1] ?? 0) + 1;
  snapshot.quizOptions.q2[answers.q2] = (snapshot.quizOptions.q2[answers.q2] ?? 0) + 1;
  snapshot.quizOptions.q3[answers.q3] = (snapshot.quizOptions.q3[answers.q3] ?? 0) + 1;
  snapshot.lastUpdated = new Date().toISOString();
  saveSnapshot(snapshot);

  forwardToExternalStaticCounter('quiz_submit', `${answers.q1}_${answers.q2}_${answers.q3}`);
}

/**
 * Builds the shortest possible shareable link (bare origin + ultra-short `?s=s` or `?s=<channel>`,
 * stripping trailing slash, index paths, and debug/lang parameters).
 */
export function buildShareUrl(overrideSrc?: string): string {
  if (typeof window === 'undefined') return '';
  const origin = window.location.origin.replace(/\/$/, '');
  if (overrideSrc) {
    return `${origin}?src=${overrideSrc}`;
  }
  const currentParams = new URLSearchParams(window.location.search);
  const existing = (currentParams.get('src') ?? currentParams.get('s') ?? '')
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 16);
  const tag = existing && existing !== 'share' ? existing : 's';
  return `${origin}?s=${tag}`;
}
