import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  FileDown, 
  Mail, 
  Play, 
  Check, 
  Terminal, 
  Code2, 
  Sparkles, 
  Layers, 
  Cpu, 
  ShieldCheck, 
  ExternalLink,
  Globe,
  Github,
  Linkedin,
  MapPin,
  Calendar,
  Briefcase,
  Send,
  User,
  CheckCircle2,
  Eye
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';
import RecruiterQuickViewModal from './RecruiterQuickViewModal';

export default function Hero({ onOpenMeetingModal }) {
  const [activeTab, setActiveTab] = useState('fastapi');
  const [isRunning, setIsRunning] = useState(false);
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [showRecruiterModal, setShowRecruiterModal] = useState(false);

  // Rotating title typewriter effect
  useEffect(() => {
    const fullText = personalInfo.rotatingTitles[currentTitleIndex];
    const typingSpeed = isDeleting ? 35 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < fullText.length) {
          setDisplayedText(fullText.substring(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(fullText.substring(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % personalInfo.rotatingTitles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTitleIndex]);

  const [outputLogs, setOutputLogs] = useState([
    "INFO:     Uvicorn running on http://127.0.0.1:8000 (FastAPI)",
    "INFO:     Database connections established (PostgreSQL & MySQL)",
    "INFO:     Application startup complete. Ready for requests.",
  ]);

  const handleRunCode = () => {
    setIsRunning(true);
    setTimeout(() => {
      setOutputLogs(prev => [
        ...prev,
        `GET /api/v1/developer/saranya HTTP/1.1 200 OK (${new Date().toLocaleTimeString()})`,
        `STATUS: Full Stack Python Developer loaded. 1 Year verified experience.`,
        `STACK: FastAPI, React.js, PostgreSQL, MySQL, Tailwind CSS, Playwright.`,
        `RESPONSE: Ready to engineer intelligent, scalable digital solutions.`
      ]);
      setIsRunning(false);
    }, 550);
  };

  const codeSnippets = {
    fastapi: `# FastAPI Microservice - K. Saranya Sree
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="SaranyaCore", version="2.0")

class Profile(BaseModel):
    name: str = "K. Saranya Sree"
    role: str = "Full Stack Python Developer"
    experience: str = "1 Year @ Lomaa IT Solutions & GrapleSoft"
    stack: list[str] = ["Python", "FastAPI", "React.js", "PostgreSQL", "MySQL"]

@app.get("/api/v1/developer/saranya", response_model=Profile)
async def get_developer_profile():
    return Profile()`,

    react: `// React UI Architecture - Apple & Linear Aesthetic
import React from 'react';

export function ModernInterface({ engineer }) {
  return (
    <div className="backdrop-blur-xl bg-white/80 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
        Hi, I'm {engineer.name}
      </h1>
      <p className="text-lavender-600 dark:text-lavender-400 font-mono text-sm mt-1">
        Building intelligent digital solutions with clean code.
      </p>
    </div>
  );
}`,

    terminal: `$ python -m uvicorn main:app --reload --port 8000
[✓] Framework: FastAPI + Uvicorn Async
[✓] Databases: PostgreSQL & MySQL Connected
[✓] Frontend: React.js + Tailwind CSS
[✓] Testing: Playwright Automated E2E Suite
[✓] Status: Ready for full-time & freelance opportunities`
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Ambient Glows - Stripe / Linear Soft Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[420px] bg-gradient-to-tr from-lavender-500/10 via-pastelPink-500/10 to-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute top-24 right-10 w-[380px] h-[380px] bg-lavender-400/10 rounded-full blur-[130px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-emerald-400/10 rounded-full blur-[110px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
            
            {/* Availability Label & Recruiter Quick View Trigger */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-zinc-900/80 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-medium backdrop-blur-md shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Open to Opportunities &bull; Full-Time &amp; Freelance</span>
              </div>

              <button
                onClick={() => setShowRecruiterModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-lavender-500/10 hover:bg-lavender-500/20 text-lavender-600 dark:text-lavender-400 text-xs font-semibold border border-lavender-500/30 transition-all shadow-sm"
              >
                <Eye size={13} />
                <span>View Recruiter Profile</span>
              </button>
            </div>

            {/* Main Headline & Dynamic Titles */}
            <div className="space-y-3.5">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.1]">
                {personalInfo.heroHeading}
              </h1>
              
              {/* Animated Rotating Professional Title */}
              <div className="h-8 flex items-center justify-center lg:justify-start">
                <span className="text-xl sm:text-2xl font-bold text-lavender-600 dark:text-lavender-400 font-mono">
                  {displayedText}
                </span>
                <span className="w-0.5 h-6 bg-lavender-500 dark:bg-lavender-400 ml-1 animate-pulse"></span>
              </div>

              {/* Master Prompt Headline */}
              <h2 className="text-lg sm:text-xl font-bold text-zinc-800 dark:text-zinc-200">
                "{personalInfo.headline}"
              </h2>

              {/* Supporting Text */}
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
                {personalInfo.supportingText}
              </p>
            </div>

            {/* Quick Experience, Degree & College Chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs text-zinc-700 dark:text-zinc-300">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <Briefcase size={13} className="text-emerald-500" />
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">1 Year Experience</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <Calendar size={13} className="text-lavender-500" />
                <span>B.Tech CSE &bull; 2026</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <MapPin size={13} className="text-pastelPink-500" />
                <span>The Apollo University</span>
              </div>
            </div>

            {/* Action Buttons: View My Projects, Download Resume, Hire Me, Contact Me */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>View My Projects</span>
                <ArrowRight size={15} />
              </a>

              <a
                href={personalInfo.resumePdf}
                download="Saranya_Sree_Resume.pdf"
                onClick={() => trackEvent('resume_download', 'Hero Resume Download')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-semibold text-xs sm:text-sm border border-zinc-300 dark:border-zinc-800 hover:border-lavender-500 hover:bg-lavender-50/50 dark:hover:bg-zinc-800/80 hover:-translate-y-0.5 active:translate-y-0 shadow-sm transition-all duration-200"
              >
                <FileDown size={15} className="text-lavender-500 dark:text-lavender-400" />
                <span>Download Resume</span>
              </a>

              <a
                href="#hire-me"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-lavender-600 hover:bg-lavender-500 text-white font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                <Sparkles size={14} />
                <span>Hire Me</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-transparent text-zinc-700 dark:text-zinc-300 hover:text-emerald-500 dark:hover:text-emerald-400 text-xs sm:text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors duration-200"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Verified Social Links Row */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-2 border-t border-zinc-200 dark:border-zinc-800/60">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Connect:</span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs text-zinc-600 hover:text-lavender-600 dark:text-zinc-400 dark:hover:text-lavender-400 transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
                title="GitHub Profile"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1.5 text-xs text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400 transition-colors"
                title="Send Direct Email"
              >
                <Mail size={15} />
                <span>Email</span>
              </a>
            </div>

          </div>

          {/* Right Column: Professional Profile Photo Placeholder & Interactive Developer Terminal */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Professional Profile Photo Placeholder Card */}
            <div className="p-4 sm:p-5 rounded-3xl bg-white/90 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 shadow-lg flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                {/* Photo / Avatar Placeholder with Gradient Ring */}
                <div className="relative">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-lavender-500 via-pastelPink-400 to-emerald-400 p-[2px] shadow-md">
                    <div className="w-full h-full bg-white dark:bg-zinc-950 rounded-[14px] flex items-center justify-center">
                      <span className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-lavender-600 to-pastelPink-500 bg-clip-text text-transparent">
                        KS
                      </span>
                    </div>
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-zinc-950 shadow-sm" title="Online & Available"></span>
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white">
                      {personalInfo.name}
                    </h2>
                    <CheckCircle2 size={16} className="text-emerald-500" />
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                    Full Stack Python Developer
                  </p>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                    1 Year Exp &bull; Lomaa IT Solutions Alum
                  </p>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="hidden sm:flex flex-col items-end text-right">
                <span className="px-2.5 py-1 rounded-full bg-lavender-500/10 text-lavender-600 dark:text-lavender-400 text-xs font-mono font-medium border border-lavender-500/20">
                  Verified Engineer
                </span>
                <span className="text-[11px] text-zinc-400 font-mono mt-1">
                  B.Tech CSE &bull; 8.62 CGPA
                </span>
              </div>
            </div>

            {/* Interactive Terminal Window */}
            <div className="relative rounded-3xl bg-zinc-900 dark:bg-zinc-950/95 backdrop-blur-2xl border border-zinc-700/80 dark:border-zinc-800 shadow-2xl overflow-hidden group">
              
              {/* Traffic Lights / Header Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/90 dark:bg-zinc-900/90 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
                  <span className="text-xs font-mono text-zinc-400 ml-2 hidden sm:inline">saranya-core-engine</span>
                </div>

                {/* Tab Switcher */}
                <div className="flex items-center gap-1 bg-zinc-950/70 p-1 rounded-xl border border-zinc-800 text-xs">
                  <button
                    onClick={() => setActiveTab('fastapi')}
                    className={`px-2.5 py-1 rounded-lg font-mono transition-colors ${
                      activeTab === 'fastapi'
                        ? 'bg-zinc-800 text-emerald-400 shadow-sm font-semibold'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    server.py
                  </button>
                  <button
                    onClick={() => setActiveTab('react')}
                    className={`px-2.5 py-1 rounded-lg font-mono transition-colors ${
                      activeTab === 'react'
                        ? 'bg-zinc-800 text-lavender-400 shadow-sm font-semibold'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    App.jsx
                  </button>
                  <button
                    onClick={() => setActiveTab('terminal')}
                    className={`px-2.5 py-1 rounded-lg font-mono transition-colors ${
                      activeTab === 'terminal'
                        ? 'bg-zinc-800 text-pastelPink-400 shadow-sm font-semibold'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    terminal
                  </button>
                </div>
              </div>

              {/* Code Area */}
              <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm text-zinc-300 overflow-x-auto min-h-[190px]">
                <pre className="text-zinc-300 leading-relaxed">
                  <code>{codeSnippets[activeTab]}</code>
                </pre>
              </div>

              {/* Interactive Execution Bar */}
              <div className="px-4 py-3 bg-zinc-900/70 border-t border-zinc-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-zinc-400 truncate">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="font-mono truncate">Python 3.13 &bull; FastAPI &bull; React.js</span>
                </div>

                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-mono font-medium border border-emerald-500/40 active:scale-95 transition-all"
                  title="Execute live endpoint"
                >
                  <Play size={12} className={isRunning ? "animate-spin" : ""} />
                  <span>{isRunning ? "Executing..." : "Run Test"}</span>
                </button>
              </div>

              {/* Live Output Drawer */}
              <div className="px-4 py-2 bg-black/90 border-t border-zinc-800 font-mono text-[11px] text-zinc-400 max-h-20 overflow-y-auto space-y-1">
                {outputLogs.map((log, i) => (
                  <div key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-500">&gt;</span>
                    <span className={log.includes('200 OK') ? 'text-emerald-400 font-medium' : ''}>{log}</span>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Recruiter Quick View Modal */}
      <RecruiterQuickViewModal
        isOpen={showRecruiterModal}
        onClose={() => setShowRecruiterModal(false)}
        onOpenMeeting={onOpenMeetingModal}
      />
    </section>
  );
}
