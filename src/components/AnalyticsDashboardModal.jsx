import React, { useState, useEffect } from 'react';
import { 
  X, 
  Lock, 
  Unlock, 
  BarChart3, 
  Eye, 
  Download, 
  Calendar, 
  Mail, 
  Sparkles, 
  RotateCcw, 
  Layers, 
  CheckCircle2, 
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';
import { getAnalytics, resetAnalytics } from '../utils/analytics';

export default function AnalyticsDashboardModal({ isOpen, onClose }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setAnalytics(getAnalytics());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin' || password === 'saranya2026') {
      setIsAuthenticated(true);
      setErrorMsg('');
      setAnalytics(getAnalytics());
    } else {
      setErrorMsg('Incorrect passcode. (Hint: saranya2026 or admin)');
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset all tracking metrics in local storage?')) {
      const fresh = resetAnalytics();
      setAnalytics(fresh);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Blurred Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto animate-fade-in">
        
        {/* Header */}
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-lavender-500/10 text-lavender-600 dark:text-lavender-400">
              <BarChart3 size={18} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                Private Portfolio Analytics
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Client-side telemetry &amp; engagement metrics
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {!isAuthenticated ? (
            <div className="py-8 max-w-sm mx-auto text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center mx-auto text-zinc-600 dark:text-zinc-300">
                <Lock size={20} />
              </div>
              <h4 className="text-lg font-bold text-zinc-900 dark:text-white">
                Dashboard Locked
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Enter your administrative passcode to view visitor engagement statistics.
              </p>

              {errorMsg && (
                <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-3 pt-2">
                <input
                  type="password"
                  placeholder="Enter passcode..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 text-center placeholder:text-zinc-400 focus:outline-none focus:border-lavender-500 font-mono"
                  autoFocus
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs sm:text-sm hover:opacity-90 transition-opacity"
                >
                  Unlock Analytics
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Stat Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-center">
                  <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">Visits</span>
                  <p className="text-xl font-extrabold text-zinc-900 dark:text-white mt-1">
                    {analytics?.visits || 0}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-center">
                  <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">Project Views</span>
                  <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                    {analytics?.projectViews || 0}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-center">
                  <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">Resume Clicks</span>
                  <p className="text-xl font-extrabold text-lavender-600 dark:text-lavender-400 mt-1">
                    {analytics?.resumeDownloads || 0}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-center">
                  <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">Meetings / Contacts</span>
                  <p className="text-xl font-extrabold text-pastelPink-600 dark:text-pastelPink-400 mt-1">
                    {(analytics?.meetingRequests || 0) + (analytics?.contactSubmissions || 0)}
                  </p>
                </div>
              </div>

              {/* Project Views Breakdown */}
              <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold mb-3">
                  Project Engagement Breakdown
                </h4>
                <div className="space-y-2 text-xs">
                  {analytics?.topProjects && Object.keys(analytics.topProjects).length > 0 ? (
                    Object.entries(analytics.topProjects).map(([proj, count]) => (
                      <div key={proj} className="flex items-center justify-between py-1 border-b border-zinc-200/50 dark:border-zinc-800/50 last:border-none">
                        <span className="font-medium text-zinc-800 dark:text-zinc-200 capitalize">
                          {proj.replace(/-/g, ' ')}
                        </span>
                        <span className="font-mono text-zinc-500 dark:text-zinc-400">
                          {count} clicks
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-zinc-500 text-xs italic">No project click events recorded yet.</p>
                  )}
                </div>
              </div>

              {/* Recent Events Feed */}
              <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold mb-3">
                  Recent Telemetry Events
                </h4>
                <div className="space-y-2 max-h-40 overflow-y-auto text-xs">
                  {analytics?.recentEvents && analytics.recentEvents.length > 0 ? (
                    analytics.recentEvents.map((evt, idx) => (
                      <div key={idx} className="flex items-center justify-between text-zinc-600 dark:text-zinc-400 py-0.5">
                        <div className="flex items-center gap-2">
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                            {evt.type}
                          </span>
                          <span className="truncate max-w-[200px] sm:max-w-xs">{evt.label || 'Action'}</span>
                        </div>
                        <span className="font-mono text-[11px] text-zinc-400 shrink-0">{evt.timestamp}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-zinc-500 text-xs italic">No recent events.</p>
                  )}
                </div>
              </div>

              {/* Toolbar */}
              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs text-rose-500 hover:text-rose-600 transition-colors"
                >
                  <RotateCcw size={13} />
                  <span>Clear Local Storage</span>
                </button>

                <button
                  onClick={() => setIsAuthenticated(false)}
                  className="px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                >
                  Lock
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}

