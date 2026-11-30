import React from 'react';
import { 
  Briefcase, 
  Sparkles, 
  GraduationCap, 
  Terminal, 
  Code2, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Download, 
  Mail, 
  Phone, 
  ExternalLink,
  ShieldCheck,
  UserCheck,
  Calendar,
  Eye
} from 'lucide-react';
import { personalInfo, recruiterSummary } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';

export default function RecruiterQuickViewSection({ onOpenRecruiterModal, onOpenResumeModal, onOpenMeetingModal }) {
  return (
    <section id="recruiter-profile" className="py-20 bg-zinc-50/80 dark:bg-zinc-950/50 relative overflow-hidden border-y border-zinc-200/60 dark:border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Recruiter Quick View Container */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 shadow-xl backdrop-blur-xl relative overflow-hidden">
          
          {/* Subtle Accent Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>

          {/* Top Header Badge */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200/80 dark:border-zinc-800">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-semibold border border-emerald-500/20 mb-2">
                <ShieldCheck size={14} />
                <span>Recruiter &amp; Hiring Manager Executive Summary</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
                Candidate Profile: {recruiterSummary.name}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-mono mt-0.5">
                {recruiterSummary.role} &bull; {recruiterSummary.status}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={onOpenRecruiterModal}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold text-xs shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Eye size={14} />
                <span>View Full Executive Profile</span>
              </button>
              <button
                onClick={onOpenResumeModal}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 font-semibold text-xs hover:border-lavender-500 transition-colors"
              >
                <Download size={14} />
                <span>Resume</span>
              </button>
            </div>
          </div>

          {/* 3-Column Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            
            {/* Column 1: Core Technologies */}
            <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 uppercase">
                <Code2 size={15} className="text-lavender-500" />
                <span>Core Stack</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {recruiterSummary.coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Column 2: Experience & Education */}
            <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 uppercase">
                <Briefcase size={15} className="text-emerald-500" />
                <span>Experience &amp; Education</span>
              </div>
              <div className="space-y-2 text-xs text-zinc-700 dark:text-zinc-300">
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>1 Year Verified:</strong> Lomaa IT Solutions &amp; GrapleSoft</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>B.Tech CSE (2026):</strong> The Apollo University (8.62 CGPA)</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Availability:</strong> Immediate Joining (Full-Time / Remote)</span>
                </div>
              </div>
            </div>

            {/* Column 3: Contact & Direct Channels */}
            <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 uppercase">
                <Mail size={15} className="text-pastelPink-500" />
                <span>Direct Contact</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Email:</span>
                  <a href={`mailto:${personalInfo.email}`} className="font-semibold text-zinc-900 dark:text-zinc-100 hover:text-lavender-600 transition-colors">
                    {personalInfo.email}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Phone:</span>
                  <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="font-semibold text-zinc-900 dark:text-zinc-100 hover:text-lavender-600 transition-colors">
                    {personalInfo.phone}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Location:</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">{personalInfo.location}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Quick Action Footer */}
          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Target Roles: <strong className="text-zinc-800 dark:text-zinc-200">Full Stack Python Developer &bull; Python Backend Engineer &bull; REST API Developer</strong>
            </p>

            <button
              onClick={onOpenMeetingModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-lavender-600 to-pastelPink-600 hover:from-lavender-500 hover:to-pastelPink-500 text-white font-bold text-xs shadow-md transition-all hover:scale-[1.01]"
            >
              <Calendar size={14} />
              <span>Schedule 1-on-1 Interview</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

