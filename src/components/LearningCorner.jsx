import React from 'react';
import { 
  Compass, 
  Sparkles, 
  Cpu, 
  Terminal, 
  Layers, 
  Database, 
  Boxes, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';
import { learningCornerData } from '../data/portfolioData';

export default function LearningCorner() {
  const getTopicIcon = (index) => {
    switch (index) {
      case 0: return <Layers size={20} className="text-lavender-500" />;
      case 1: return <Boxes size={20} className="text-emerald-500" />;
      case 2: return <Database size={20} className="text-pastelPink-500" />;
      case 3: return <Terminal size={20} className="text-teal-500" />;
      default: return <Cpu size={20} className="text-lavender-500" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active Exploration':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-lavender-500/10 text-lavender-600 dark:text-lavender-400 border border-lavender-500/20">Active Exploration</span>;
      case 'Active Implementation':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">Active Implementation</span>;
      case 'Research & Prototyping':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-pastelPink-500/10 text-pastelPink-600 dark:text-pastelPink-400 border border-pastelPink-500/20">Research &amp; Prototyping</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">{status}</span>;
    }
  };

  return (
    <section id="learning" className="py-24 bg-zinc-50/70 dark:bg-zinc-950/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 text-xs font-semibold tracking-wide uppercase">
            <Compass size={13} />
            <span>Continuous Engineering Growth</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Current Technical Explorations
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            A developer is always sharpening their edge. Here are the architectures and tools I am currently prototyping and evaluating.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {learningCornerData.map((item, index) => (
            <div
              key={item.topic}
              className="p-6 rounded-3xl bg-white dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-lavender-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                    {getTopicIcon(index)}
                  </div>
                  {getStatusBadge(item.status)}
                </div>

                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1.5">
                  {item.topic}
                </h3>

                <p className="text-xs font-mono text-lavender-600 dark:text-lavender-400 mb-3 font-semibold">
                  {item.tools}
                </p>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.focus}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                <CheckCircle2 size={13} className="text-emerald-500" />
                <span>Hands-on experimentation</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

