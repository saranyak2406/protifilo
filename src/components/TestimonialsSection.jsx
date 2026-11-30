import React from 'react';
import { 
  Quote, 
  Sparkles, 
  CheckCircle2, 
  Building2, 
  GraduationCap,
  Star
} from 'lucide-react';
import { testimonialsData } from '../data/portfolioData';

export default function TestimonialsSection() {
  if (!testimonialsData || testimonialsData.length === 0) return null;

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-zinc-50/60 dark:bg-zinc-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pastelPink-500/10 border border-pastelPink-500/20 text-pastelPink-600 dark:text-pastelPink-400 text-xs font-semibold tracking-wide uppercase">
            <Quote size={13} />
            <span>Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Recommendations &amp; Feedback
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            Professional feedback from industry supervisors, project leads, and academic mentors on my software engineering capabilities and work ethic.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {testimonialsData.map((t, idx) => (
            <div
              key={idx}
              className="p-7 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:border-lavender-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <span className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-400">
                    <Quote size={14} />
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-lavender-500 to-emerald-400 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-white">
                    {t.name}
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

