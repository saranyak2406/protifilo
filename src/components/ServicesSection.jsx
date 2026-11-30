import React from 'react';
import { 
  Globe, 
  Layers, 
  Terminal, 
  Server, 
  Database, 
  Code2, 
  Wrench, 
  Layout, 
  ArrowRight, 
  Sparkles,
  CheckCircle2,
  Send
} from 'lucide-react';
import { servicesData } from '../data/portfolioData';

export default function ServicesSection() {
  const getServiceIcon = (id) => {
    switch (id) {
      case 'custom-website': return <Globe size={22} className="text-emerald-500" />;
      case 'fullstack-apps': return <Layers size={22} className="text-lavender-500" />;
      case 'python-backend': return <Terminal size={22} className="text-emerald-500" />;
      case 'rest-apis': return <Server size={22} className="text-lavender-500" />;
      case 'database-integration': return <Database size={22} className="text-pastelPink-500" />;
      case 'react-frontend': return <Code2 size={22} className="text-teal-500" />;
      case 'bug-fixing': return <Wrench size={22} className="text-pastelPink-500" />;
      case 'responsive-design': return <Layout size={22} className="text-lavender-500" />;
      default: return <Code2 size={22} className="text-emerald-500" />;
    }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-white/40 dark:bg-zinc-950/40">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[350px] bg-lavender-500/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide uppercase">
            <Sparkles size={13} />
            <span>Freelance &amp; Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            What I Can Build for You
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
            From modern responsive websites to high-concurrency Python backends, here are the core development services I provide to startups, companies, and clients.
          </p>
        </div>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, idx) => (
            <div
              key={service.id}
              className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:border-lavender-500/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-inner">
                  {getServiceIcon(service.id)}
                </div>

                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  Service 0{idx + 1}
                </span>

                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mt-1 mb-2 group-hover:text-lavender-600 dark:group-hover:text-lavender-400 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              {/* Tags */}
              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap gap-1.5">
                {service.tags.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-zinc-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Card Banner from Prompt */}
        <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-lavender-500/10 via-emerald-500/10 to-pastelPink-500/10 border border-zinc-200 dark:border-zinc-800 backdrop-blur-xl text-center max-w-4xl mx-auto shadow-sm">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white mb-2">
            Have an idea? Let's turn it into reality.
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto mb-6">
            Whether you need a full-stack platform built from scratch, backend API integration, or modern frontend engineering, let's discuss your project requirements.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-sm font-bold shadow-md hover:bg-lavender-600 dark:hover:bg-lavender-400 transition-all hover:scale-105"
          >
            <Send size={15} />
            <span>Discuss Your Project</span>
          </a>
        </div>

      </div>
    </section>
  );
}

