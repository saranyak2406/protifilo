import React, { useState } from 'react';
import { 
  Network, 
  Sparkles, 
  Code2, 
  Terminal, 
  Database, 
  CheckCheck, 
  Wrench, 
  Layers, 
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  FolderKanban
} from 'lucide-react';
import { skillCategories, projectsData } from '../data/portfolioData';

export default function InteractiveSkillsMap() {
  const [activeSkill, setActiveSkill] = useState('Python');

  // Find the active skill object across categories
  let selectedSkillObj = null;
  for (const cat of skillCategories) {
    const found = cat.skills.find(s => s.name === activeSkill);
    if (found) {
      selectedSkillObj = { ...found, categoryName: cat.title };
      break;
    }
  }

  // Find projects using this skill
  const associatedProjects = projectsData.filter(p => 
    p.technologies.some(t => t.toLowerCase().includes(activeSkill.toLowerCase()))
  );

  return (
    <section id="skills-map" className="py-24 relative overflow-hidden bg-zinc-50/70 dark:bg-zinc-950/60">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[550px] h-[350px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide uppercase">
            <Network size={13} />
            <span>Interactive Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Interactive Skills &amp; Project Network
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            Click on any technology node below to inspect real-world engineering projects where that technology was deployed.
          </p>
        </div>

        {/* 2-Column Interactive Map: Nodes on Left, Associated Projects on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Category Nodes */}
          <div className="lg:col-span-7 space-y-6">
            {skillCategories.map((cat) => (
              <div 
                key={cat.id}
                className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 shadow-sm"
              >
                <div className="flex items-center justify-between mb-3.5">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-lavender-500"></span>
                    <span>{cat.title} Layer</span>
                  </h3>
                  <span className="text-[11px] font-mono text-zinc-400">
                    {cat.skills.length} Technologies
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => {
                    const isSelected = activeSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        onClick={() => setActiveSkill(skill.name)}
                        className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                          isSelected
                            ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold shadow-md scale-105 border border-transparent'
                            : 'bg-zinc-100/80 dark:bg-zinc-950/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-lavender-500/50 hover:bg-white dark:hover:bg-zinc-900'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Dynamic Project Associations Card */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-zinc-900/80 backdrop-blur-xl border-2 border-lavender-500/30 dark:border-lavender-500/30 shadow-xl space-y-5">
              
              {/* Selected Node Details */}
              <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                  Selected Technology Node
                </span>
                <div className="flex items-center justify-between mt-1">
                  <h4 className="text-2xl font-extrabold text-zinc-900 dark:text-white">
                    {activeSkill}
                  </h4>
                  <span className="px-2.5 py-0.5 rounded-full bg-lavender-500/10 text-lavender-600 dark:text-lavender-400 text-xs font-mono font-medium border border-lavender-500/20">
                    {selectedSkillObj?.categoryName || 'Core Stack'}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-mono">
                  Tag: {selectedSkillObj?.tag || 'Production Framework'}
                </p>
              </div>

              {/* Connected Projects List */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-1.5">
                  <FolderKanban size={14} className="text-lavender-500" />
                  <span>Real Projects Utilizing {activeSkill} ({associatedProjects.length})</span>
                </h5>

                {associatedProjects.length > 0 ? (
                  <div className="space-y-3">
                    {associatedProjects.map((p) => (
                      <div 
                        key={p.id}
                        className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800/80 hover:border-lavender-500/40 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-white">
                            {p.title}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                            {p.company}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                          {p.shortDescription}
                        </p>
                        <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-zinc-200/60 dark:border-zinc-800/60 text-[10px] font-mono text-zinc-400">
                          <span>Role: {p.myRole || 'Full Stack Developer'}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 text-center text-xs text-zinc-500">
                    {activeSkill} is part of the core infrastructure and workflow toolchain.
                  </div>
                )}
              </div>

              {/* Quick Jump Action */}
              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <a
                  href="#projects"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-bold hover:bg-lavender-600 dark:hover:bg-lavender-400 transition-colors"
                >
                  <span>Explore Full Case Studies</span>
                  <ArrowRight size={13} />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

