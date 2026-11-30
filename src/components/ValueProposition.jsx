import React from 'react';
import { 
  Layers, 
  Terminal, 
  Network,
  Database,
  Layout, 
  CheckCircle2, 
  Sparkles, 
  Cpu
} from 'lucide-react';
import { valueCards } from '../data/portfolioData';

export default function ValueProposition() {
  const getCardIcon = (id) => {
    switch (id) {
      case 'fullstack': return <Layers size={22} className="text-lavender-500" />;
      case 'backend': return <Terminal size={22} className="text-emerald-500" />;
      case 'api': return <Network size={22} className="text-teal-500" />;
      case 'database': return <Database size={22} className="text-pastelPink-500" />;
      case 'frontend': return <Layout size={22} className="text-cyan-500" />;
      case 'testing': return <CheckCircle2 size={22} className="text-emerald-500" />;
      default: return <Sparkles size={22} className="text-lavender-500" />;
    }
  };

  return (
    <section id="value" className="py-20 relative overflow-hidden bg-white/60 dark:bg-zinc-950/60 border-y border-zinc-200/80 dark:border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-lavender-500/10 border border-lavender-500/20 text-lavender-600 dark:text-lavender-400 text-xs font-semibold tracking-wide uppercase">
            <Sparkles size={13} />
            <span>Professional Value Highlights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            What I Bring to the Table
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            A balanced full-stack engineering skill set combining high-concurrency Python services, structured relational schemas, and responsive client interfaces.
          </p>
        </div>

        {/* 6 Value Proposition Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {valueCards.map((card, idx) => (
            <div
              key={card.id}
              className="p-7 rounded-3xl bg-white dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:border-lavender-500/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-inner">
                  {getCardIcon(card.id)}
                </div>

                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-400">
                  0{idx + 1} &bull; {card.subtitle}
                </span>

                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mt-1 mb-2.5 group-hover:text-lavender-600 dark:group-hover:text-lavender-400 transition-colors">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
                  {card.description}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-zinc-500 dark:text-zinc-400 group-hover:text-lavender-600 dark:group-hover:text-lavender-400 transition-colors">
                <span>Production Standard</span>
                <CheckCircle2 size={15} className="text-emerald-500" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
