import React from 'react';
import { 
  Briefcase, 
  Sparkles, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  Terminal, 
  Code2, 
  Layers, 
  Clock, 
  Check, 
  Download,
  MessageSquare,
  ShieldCheck,
  Building2
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { personalInfo } from '../data/portfolioData';

export default function HireMeSection({ onOpenMeetingModal, onOpenResumeModal }) {
  const jobRoles = [
    "Full Stack Python Developer",
    "Python Backend Developer",
    "REST API Engineer",
    "Frontend React Developer"
  ];

  const freelanceCapabilities = [
    "End-to-End Web Applications (React + FastAPI)",
    "Asynchronous Microservices & REST APIs",
    "Database Modeling & Query Optimization (PostgreSQL / MySQL)",
    "Automated E2E Testing & Bug Remediation (Playwright)"
  ];

  const handleScheduleClick = (purpose) => {
    trackEvent('hire_me_schedule_click', purpose);
    if (onOpenMeetingModal) onOpenMeetingModal();
  };

  const handleResumeClick = () => {
    trackEvent('hire_me_resume_click', 'resume_modal');
    if (onOpenResumeModal) onOpenResumeModal();
  };

  return (
    <section id="hire-me" className="py-24 bg-white/60 dark:bg-zinc-950/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide uppercase">
            <Sparkles size={13} />
            <span>Opportunities &amp; Collaboration</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Let's Build Something Meaningful Together
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            Whether you are expanding an engineering team or looking for a dedicated developer to deliver your next product, I am ready to contribute.
          </p>
        </div>

        {/* Dual Paths Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Path 1: Recruiter & Job Opportunities */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-lavender-500/40 transition-all duration-300 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-2xl bg-lavender-500/10 text-lavender-600 dark:text-lavender-400">
                    <Briefcase size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                      Full-Time Engineering Roles
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                      For Tech Leads, Recruiters &amp; Engineering Teams
                    </p>
                  </div>
                </div>

                <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                  Active Seeking
                </span>
              </div>

              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                Looking for early-career opportunities where I can immediately apply my verified experience in Python, FastAPI, React, and databases.
              </p>

              {/* Roles Target List */}
              <div className="space-y-2.5">
                <span className="text-xs font-mono uppercase text-zinc-400 font-semibold tracking-wider">
                  Target Roles:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {jobRoles.map((role) => (
                    <div 
                      key={role}
                      className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                    >
                      <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                      <span>{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Snapshot */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-800/80 space-y-2 text-xs">
                <div className="flex justify-between items-center text-zinc-600 dark:text-zinc-400">
                  <span>Graduation / Degree:</span>
                  <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">B.Tech CSE (2026, 8.62 CGPA)</strong>
                </div>
                <div className="flex justify-between items-center text-zinc-600 dark:text-zinc-400">
                  <span>Industry Experience:</span>
                  <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">1 Year Verified (Lomaa IT &amp; GrapleSoft)</strong>
                </div>
                <div className="flex justify-between items-center text-zinc-600 dark:text-zinc-400">
                  <span>Work Authorization / Modality:</span>
                  <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">Remote / Hybrid / Relocation</strong>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-8 mt-6 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => handleScheduleClick('Job Interview')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.01]"
              >
                <Calendar size={15} />
                <span>Schedule Interview</span>
              </button>
              <button
                onClick={handleResumeClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-semibold text-xs sm:text-sm border border-zinc-200 dark:border-zinc-700 hover:border-lavender-500 transition-colors"
              >
                <Download size={15} />
                <span>View Resume</span>
              </button>
            </div>
          </div>

          {/* Path 2: Freelance & Custom Products */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-pastelPink-500/40 transition-all duration-300 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-2xl bg-pastelPink-500/10 text-pastelPink-600 dark:text-pastelPink-400">
                    <Code2 size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                      Freelance &amp; Product Builds
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                      For Startups, Founders &amp; Business Owners
                    </p>
                  </div>
                </div>

                <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-lavender-500/10 text-lavender-600 dark:text-lavender-400 border border-lavender-500/20 shrink-0">
                  Taking Projects
                </span>
              </div>

              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                Need an MVP built from scratch, high-speed API endpoints, or database tuning? I design and engineer turnkey web solutions with production code quality.
              </p>

              {/* Freelance Capabilities */}
              <div className="space-y-2.5">
                <span className="text-xs font-mono uppercase text-zinc-400 font-semibold tracking-wider">
                  What I Can Build For You:
                </span>
                <div className="space-y-2">
                  {freelanceCapabilities.map((item, idx) => (
                    <div 
                      key={idx}
                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                    >
                      <Sparkles size={14} className="text-pastelPink-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Guarantees */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-800/80 space-y-2 text-xs">
                <div className="flex justify-between items-center text-zinc-600 dark:text-zinc-400">
                  <span>Development Turnaround:</span>
                  <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">Agile sprints with weekly demos</strong>
                </div>
                <div className="flex justify-between items-center text-zinc-600 dark:text-zinc-400">
                  <span>Code Ownership:</span>
                  <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">100% Client IP &amp; Git Repository Handover</strong>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-8 mt-6 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => handleScheduleClick('Freelance Project')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-lavender-600 to-pastelPink-600 hover:from-lavender-500 hover:to-pastelPink-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-lavender-500/20 transition-all hover:scale-[1.01]"
              >
                <Calendar size={15} />
                <span>Discuss Your Project</span>
              </button>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-semibold text-xs sm:text-sm border border-zinc-200 dark:border-zinc-700 hover:border-lavender-500 transition-colors"
              >
                <MessageSquare size={15} />
                <span>Quick Inquiry</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

