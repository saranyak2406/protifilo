import React from 'react';
import { 
  GraduationCap, 
  Layout, 
  Terminal, 
  Briefcase, 
  Cpu, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Compass,
  Calendar
} from 'lucide-react';
import { developmentJourney } from '../data/portfolioData';

export default function DevelopmentJourney() {
  const getStepIcon = (iconName) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap size={20} className="text-lavender-500" />;
      case 'Layout': return <Layout size={20} className="text-pastelPink-500" />;
      case 'Terminal': return <Terminal size={20} className="text-emerald-500" />;
      case 'Briefcase': return <Briefcase size={20} className="text-lavender-500" />;
      case 'Cpu': return <Cpu size={20} className="text-teal-500" />;
      default: return <Sparkles size={20} className="text-emerald-500" />;
    }
  };

  return (
    <section id="journey" className="py-24 relative overflow-hidden bg-white/40 dark:bg-zinc-950/40">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[350px] bg-lavender-500/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide uppercase">
            <Compass size={13} />
            <span>Growth &amp; Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            My Development Journey
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            A chronological timeline tracing my progression from computer science foundations to building production-grade web systems and applied AI solutions.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Vertical Center Track Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-lavender-500 via-emerald-500 to-pastelPink-500 opacity-40"></div>

          <div className="space-y-8 relative">
            {developmentJourney.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={idx}
                  className={`flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  } gap-6 sm:gap-10`}
                >
                  {/* Left / Right Card */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0">
                    <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:border-lavender-500/40 transition-all duration-300">
                      
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-lavender-500/10 text-lavender-600 dark:text-lavender-400 border border-lavender-500/20 font-semibold uppercase">
                          Phase 0{idx + 1} &bull; {step.phase}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                          <Calendar size={12} className="text-lavender-500" />
                          <span>{step.period}</span>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-zinc-900 dark:text-white mt-1">
                        {step.title}
                      </h3>

                      <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-3">
                        {step.institution}
                      </p>

                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Marker Node Dot */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white dark:bg-zinc-950 border-2 border-lavender-500 shadow-md flex items-center justify-center shrink-0 z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                  </div>

                  {/* Empty Spacer on Opposite Side for Desktop Grid */}
                  <div className="hidden sm:block sm:w-1/2"></div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

