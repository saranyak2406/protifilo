import React, { useEffect, useState } from 'react';
import { 
  X, 
  FileDown, 
  Mail, 
  Phone, 
  Briefcase, 
  GraduationCap, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ExternalLink,
  Github,
  Linkedin,
  Copy,
  Check,
  Calendar,
  Building2,
  Code2
} from 'lucide-react';
import { recruiterSummary, personalInfo, projectsData } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';

export default function RecruiterQuickViewModal({ isOpen, onClose, onOpenMeeting }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    if (isOpen) {
      trackEvent('recruiter_view', 'Recruiter Quick View Opened');
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(recruiterSummary.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(recruiterSummary.contact.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Blurred Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Dialog Box */}
      <div className="relative w-full max-w-3xl rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl z-10 max-h-[92vh] flex flex-col my-auto overflow-hidden animate-fade-in">
        
        {/* Header Bar */}
        <div className="p-5 sm:p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4 bg-zinc-50/80 dark:bg-zinc-900/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-lavender-500 via-pastelPink-400 to-emerald-400 p-[1.5px] shadow-sm">
              <div className="w-full h-full bg-white dark:bg-zinc-950 rounded-[14px] flex items-center justify-center">
                <span className="font-extrabold text-sm bg-gradient-to-r from-lavender-600 to-pastelPink-500 bg-clip-text text-transparent">
                  KS
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
                  Recruiter Quick View Profile
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-semibold border border-emerald-500/20">
                  Ready to Hire
                </span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                Compact executive summary &bull; Full Stack Python Developer
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white border border-zinc-200 dark:border-zinc-700 transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm">
          
          {/* Status & Snapshot */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">Availability</span>
              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">Immediate Joining</p>
              <p className="text-[11px] text-zinc-500 font-mono">Full-Time &amp; Freelance</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">Experience</span>
              <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">1 Year Verified</p>
              <p className="text-[11px] text-zinc-500 font-mono">Lomaa IT Solutions &amp; GrapleSoft</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">Education</span>
              <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">B.Tech in CSE (2026)</p>
              <p className="text-[11px] text-lavender-600 dark:text-lavender-400 font-mono">8.62 / 10 CGPA Distinction</p>
            </div>
          </div>

          {/* Key Qualifications */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-3 flex items-center gap-1.5">
              <Sparkles size={14} className="text-lavender-500" />
              <span>Key Qualifications &amp; Highlights</span>
            </h4>
            <div className="space-y-2">
              {recruiterSummary.keyHighlights.map((hl, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Technical Stack */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2.5 flex items-center gap-1.5">
              <Code2 size={14} className="text-emerald-500" />
              <span>Production Technical Stack</span>
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {recruiterSummary.coreStack.map((tech) => (
                <span 
                  key={tech}
                  className="px-3 py-1 rounded-xl text-xs font-mono font-medium bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Projects Quick Access */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2.5">
              Featured Verified Projects
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {projectsData.slice(0, 4).map((p) => (
                <div key={p.id} className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-zinc-900 dark:text-white">{p.title}</span>
                    <span className="text-[10px] font-mono text-lavender-600 dark:text-lavender-400">{p.company}</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-1 mt-0.5">
                    {p.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Communication Channels */}
          <div className="p-4 rounded-2xl bg-lavender-50/50 dark:bg-zinc-900/60 border border-lavender-200/60 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-lavender-500/10 text-lavender-600 dark:text-lavender-400">
                <Mail size={18} />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">Direct Contact</span>
                <p className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white">
                  {recruiterSummary.contact.email} &bull; {recruiterSummary.contact.phone}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyEmail}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-200 flex items-center gap-1.5 hover:border-lavender-500 transition-colors"
              >
                {copiedEmail ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                <span>{copiedEmail ? 'Copied' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-5 sm:p-6 bg-zinc-50 dark:bg-zinc-900/80 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-zinc-600 hover:text-lavender-600 dark:text-zinc-400 dark:hover:text-lavender-400 flex items-center gap-1 font-mono"
            >
              <Linkedin size={13} /> LinkedIn
            </a>
            <span>&bull;</span>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white flex items-center gap-1 font-mono"
            >
              <Github size={13} /> GitHub
            </a>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {onOpenMeeting && (
              <button
                onClick={() => {
                  onClose();
                  onOpenMeeting();
                }}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-bold shadow-sm transition-colors flex items-center justify-center gap-1.5"
              >
                <Calendar size={14} />
                <span>Schedule Interview</span>
              </button>
            )}

            <a
              href={personalInfo.resumePdf}
              download="Saranya_Sree_Resume.pdf"
              onClick={() => trackEvent('resume_download', 'Recruiter Modal Download PDF')}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 hover:bg-lavender-600 dark:hover:bg-lavender-400 text-white dark:text-zinc-950 text-xs font-bold shadow-sm transition-colors flex items-center justify-center gap-1.5"
            >
              <FileDown size={14} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

