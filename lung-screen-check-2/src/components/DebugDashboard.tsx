import { useEffect, useState } from 'react';
import { BarChart3, Check, Copy, Download, RotateCcw, X } from 'lucide-react';
import {
  AnalyticsEventName,
  AnalyticsSnapshot,
  KNOWN_CHANNELS,
  buildShareUrl,
  getAnalyticsSnapshot,
  getSourceChannel,
  resetAnalyticsSnapshot,
} from '../lib/analytics';
import { copyTextToClipboard } from '../lib/clipboard';

const EVENT_LABELS: Record<AnalyticsEventName, string> = {
  page_view: 'Page Views (?src= / ?s=)',
  lang_switch: 'Language Switches',
  text_size_toggle: 'Large-Text (A+/A-) Toggles',
  branch_select: 'Branch Selections',
  calc_complete: 'Pack-Year Calc Completed',
  zip_search_google: 'Google Maps Clicks (no ZIP stored)',
  zip_search_apple: 'Apple Maps Clicks (no ZIP stored)',
  share_copy: 'Share Link Copies',
  quiz_submit: 'Mini-Quiz Submissions',
  hotline_click: '1-844-YES-LUNG Calls',
};

export function DebugDashboard() {
  const [open, setOpen] = useState(true);
  const [snapshot, setSnapshot] = useState<AnalyticsSnapshot>(() => getAnalyticsSnapshot());
  const [copiedChannel, setCopiedChannel] = useState<string>('');
  const currentChannel = getSourceChannel();

  useEffect(() => {
    const sync = () => setSnapshot(getAnalyticsSnapshot());
    window.addEventListener('lsc-analytics-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('lsc-analytics-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const handleCopyChannelUrl = async (code: string) => {
    const url = buildShareUrl(code);
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopiedChannel(code);
      window.setTimeout(() => setCopiedChannel(''), 1800);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lung-screen-check-anonymous-stats-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 z-50 min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold shadow-lg flex items-center gap-2 cursor-pointer"
      >
        <BarChart3 className="w-4 h-4" />
        <span>Debug Metrics</span>
      </button>
    );
  }

  return (
    <aside
      aria-label="Anonymous Analytics Debug Panel"
      className="fixed inset-x-3 bottom-20 sm:inset-x-auto sm:right-5 sm:w-[460px] max-h-[75vh] overflow-y-auto z-50 bg-white border-2 border-slate-900 rounded-2xl shadow-2xl p-5 text-slate-900"
    >
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#1E3A8A]" />
            <span>Anonymous Metrics (?debug=1)</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Active channel: <strong className="text-slate-900">{currentChannel}</strong> · Zero PII stored
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Minimize debug panel"
          className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Anonymous Event Counters */}
      <div className="mt-4 space-y-2.5">
        {(Object.keys(EVENT_LABELS) as AnalyticsEventName[]).map((eventName) => {
          const total = snapshot.totals[eventName] ?? 0;
          const breakdownEntries = Object.entries(snapshot.breakdowns[eventName] ?? {});
          return (
            <div
              key={eventName}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-800">{EVENT_LABELS[eventName]}</span>
                <span className="font-mono font-extrabold text-[#1E3A8A] tabular-nums text-base">
                  {total}
                </span>
              </div>
              {breakdownEntries.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600 tabular-nums">
                  {breakdownEntries.map(([label, count]) => (
                    <span key={label}>
                      {label}: <strong>{count}</strong>
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quiz Option Breakdown */}
      {snapshot.totals.quiz_submit > 0 && (
        <div className="mt-4 p-3 rounded-xl bg-[#EFF6FF] border border-blue-200 text-xs space-y-1.5 tabular-nums">
          <p className="font-bold text-[#1E3A8A]">Quiz Answer Tallies</p>
          <p>Q1 ($0 cost): {JSON.stringify(snapshot.quizOptions.q1)}</p>
          <p>Q2 (Non-smoker risks): {JSON.stringify(snapshot.quizOptions.q2)}</p>
          <p>Q3 (Talk to family/doctor): {JSON.stringify(snapshot.quizOptions.q3)}</p>
        </div>
      )}

      {/* QR Channel Link Builder */}
      <div className="mt-4 pt-4 border-t border-slate-200">
        <p className="text-xs font-bold text-slate-700 mb-2">
          QR Campaign Channel Links (?src=...)
        </p>
        <div className="grid grid-cols-2 gap-2">
          {KNOWN_CHANNELS.map((ch) => (
            <button
              key={ch.code}
              type="button"
              onClick={() => handleCopyChannelUrl(ch.code)}
              className="min-h-[40px] px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs flex items-center justify-between gap-1 cursor-pointer"
            >
              <span className="truncate font-medium text-slate-800">?src={ch.code}</span>
              {copiedChannel === ch.code ? (
                <Check className="w-3.5 h-3.5 text-[#065F46] shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 pt-3 border-t border-slate-200 flex items-center gap-2">
        <button
          type="button"
          onClick={handleExportJson}
          className="flex-1 min-h-[42px] px-3 py-2 rounded-lg bg-[#1E3A8A] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export JSON</span>
        </button>
        <button
          type="button"
          onClick={resetAnalyticsSnapshot}
          className="min-h-[42px] px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>
    </aside>
  );
}
