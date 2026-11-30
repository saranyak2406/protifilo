import React, { useState, useRef, useEffect } from 'react';
import { 
  Terminal, 
  Maximize2, 
  Minimize2, 
  Copy, 
  Check, 
  Sparkles,
  Play,
  RotateCcw
} from 'lucide-react';
import { personalInfo, recruiterSummary, projectsData, experienceData, skillCategories } from '../data/portfolioData';

export default function DeveloperTerminal({ onOpenRecruiterModal, onOpenResumeModal, onOpenAnalyticsModal, onOpenMeetingModal }) {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: "Welcome to Saranya's Developer Terminal. Type 'help' to explore available commands." }
  ]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    // Add to command history
    setCommandHistory(prev => [...prev, cmd]);
    setHistoryIdx(-1);

    const newEntries = [{ type: 'input', text: `$ ${cmd}` }];

    switch (trimmed) {
      case 'help':
        newEntries.push({
          type: 'output',
          text: `Available Commands:
  • help        - List all supported commands
  • about       - Overview of Saranya Sree's background & role
  • skills      - Production technical capabilities & tools
  • projects    - List of 6 full-stack & AI engineering projects
  • experience  - Verified work history at Lomaa IT Solutions & GrapleSoft
  • education   - Academic degrees & 8.62 CGPA distinction
  • resume      - Download direct resume link
  • contact     - Official email, phone & verified socials
  • github      - Public repository links & GitHub stats
  • recruiter   - Executive summary tailored for hiring managers
  • hire        - Schedule a job interview or project discussion
  • analytics   - Open telemetry engagement metrics
  • date        - View current timestamp
  • whoami      - Identify current visitor session
  • clear       - Clear terminal window`
        });
        break;

      case 'about':
        newEntries.push({
          type: 'output',
          text: `Name: ${personalInfo.name}
Role: ${personalInfo.role}
Degree: ${personalInfo.education} (The Apollo University, 2026)
Status: ${personalInfo.status}
Bio: ${personalInfo.supportingText}`
        });
        break;

      case 'skills':
        const skillsList = skillCategories.map(c => `[${c.title}]: ${c.skills.map(s => s.name).join(', ')}`).join('\n');
        newEntries.push({
          type: 'output',
          text: `TECHNICAL STACK:\n${skillsList}`
        });
        break;

      case 'projects':
        const projList = projectsData.map(p => `• ${p.title} (${p.company}) - ${p.category}\n  Tech: ${p.technologies.join(', ')}`).join('\n\n');
        newEntries.push({
          type: 'output',
          text: `FEATURED PROJECTS:\n${projList}`
        });
        break;

      case 'experience':
        const expList = experienceData.map(e => `• ${e.company} | ${e.role} (${e.period})\n  Location: ${e.location}\n  Tech: ${e.tech.slice(0, 5).join(', ')}`).join('\n\n');
        newEntries.push({
          type: 'output',
          text: `PROFESSIONAL EXPERIENCE:\n${expList}`
        });
        break;

      case 'education':
        newEntries.push({
          type: 'output',
          text: `• B.Tech in CSE - The Apollo University (2022–2026) | CGPA: 8.62 / 10
• Intermediate (MPC) - Narayana Junior College (647 / 1000)
• Secondary School - Bhashyam English Medium High School (CGPA: 9.2 / 10)`
        });
        break;

      case 'resume':
        newEntries.push({
          type: 'output',
          text: `Download verified PDF resume: ${personalInfo.resumePdf}
Download verified DOCX resume: ${personalInfo.resumeDocx}
(You can also click the Download Resume button in the navigation bar.)`
        });
        break;

      case 'contact':
        newEntries.push({
          type: 'output',
          text: `Email: ${personalInfo.email}
Phone: ${personalInfo.phone}
LinkedIn: ${personalInfo.linkedin}
GitHub: ${personalInfo.github}
Location: ${personalInfo.location}`
        });
        break;

      case 'github':
        newEntries.push({
          type: 'output',
          text: `GitHub Profile: ${personalInfo.github}
Username: ${personalInfo.githubUsername}
Primary Technologies: Python, FastAPI, React.js, JavaScript, MySQL, PostgreSQL`
        });
        break;

      case 'recruiter':
        newEntries.push({
          type: 'output',
          text: `RECRUITER EXECUTIVE SUMMARY:
Candidate: ${recruiterSummary.name}
Target Roles: Full Stack Developer, Python Developer, Software Engineer
Experience: 1 Year Verified (Lomaa IT Solutions & GrapleSoft)
Availability: Immediate Joining (Full-Time & Remote)
Core Stack: Python, FastAPI, React.js, PostgreSQL, MySQL, Tailwind CSS, Playwright
Contact: ${recruiterSummary.contact.email} | ${recruiterSummary.contact.phone}`
        });
        if (onOpenRecruiterModal) onOpenRecruiterModal();
        break;

      case 'hire':
      case 'interview':
      case 'meeting':
        newEntries.push({
          type: 'output',
          text: `Opening Meeting Booking Scheduler... Booking a 1-on-1 discussion with Saranya Sree.`
        });
        if (onOpenMeetingModal) onOpenMeetingModal();
        break;

      case 'analytics':
        newEntries.push({
          type: 'output',
          text: `Opening Private Telemetry & Analytics Dashboard...`
        });
        if (onOpenAnalyticsModal) onOpenAnalyticsModal();
        break;

      case 'date':
        newEntries.push({
          type: 'output',
          text: `System Timestamp: ${new Date().toString()}`
        });
        break;

      case 'whoami':
        newEntries.push({
          type: 'output',
          text: `guest@saranya-developer-portfolio [Session: Authorized Recruiter/Visitor]`
        });
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        newEntries.push({
          type: 'output',
          text: `Command not recognized: '${trimmed}'. Type 'help' to see valid commands.`
        });
    }

    setHistory(prev => [...prev, ...newEntries]);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = historyIdx + 1;
        if (nextIdx < commandHistory.length) {
          setHistoryIdx(nextIdx);
          setInputVal(commandHistory[commandHistory.length - 1 - nextIdx]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(commandHistory[commandHistory.length - 1 - nextIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputVal('');
      }
    }
  };

  return (
    <section id="terminal" className="py-24 relative overflow-hidden bg-white/40 dark:bg-zinc-950/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-lavender-500/10 border border-lavender-500/20 text-lavender-600 dark:text-lavender-400 text-xs font-semibold tracking-wide uppercase">
            <Terminal size={13} />
            <span>Developer Sandbox</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Interactive Developer Terminal
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            Query my credentials, explore my tech stack, and test working commands directly in an interactive Unix-style shell.
          </p>
        </div>

        {/* Terminal Window Container */}
        <div className="rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm">
          
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/90 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
              <span className="text-xs text-zinc-400 ml-2">saranya@fullstack-engine:~</span>
            </div>

            <div className="flex items-center gap-2 text-zinc-400 text-xs">
              <span className="hidden sm:inline text-[11px] text-zinc-500">Try typing 'help'</span>
              <button
                onClick={() => setHistory([{ type: 'system', text: "Terminal reset. Type 'help' for commands." }])}
                className="p-1 hover:text-white transition-colors"
                title="Reset Terminal"
              >
                <RotateCcw size={13} />
              </button>
            </div>
          </div>

          {/* Terminal Output Area */}
          <div className="p-5 sm:p-6 text-zinc-300 min-h-[280px] max-h-[380px] overflow-y-auto space-y-3">
            {history.map((entry, idx) => (
              <div key={idx} className="leading-relaxed">
                {entry.type === 'system' && (
                  <p className="text-lavender-400 font-semibold">{entry.text}</p>
                )}
                {entry.type === 'input' && (
                  <p className="text-emerald-400 font-bold">{entry.text}</p>
                )}
                {entry.type === 'output' && (
                  <pre className="text-zinc-300 whitespace-pre-wrap font-mono text-xs leading-relaxed">{entry.text}</pre>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Command Prompt Input */}
          <div className="px-5 py-3.5 bg-zinc-900/60 border-t border-zinc-800 flex items-center gap-2.5">
            <span className="text-emerald-400 font-bold">&gt;</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command (help, skills, projects, recruiter, resume)..."
              className="flex-1 bg-transparent text-white font-mono text-xs sm:text-sm focus:outline-none placeholder:text-zinc-600"
              autoFocus
            />
            <button
              onClick={() => handleCommand(inputVal)}
              className="px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-xs font-semibold border border-emerald-500/40 transition-colors"
            >
              Run
            </button>
          </div>

        </div>

        {/* Quick Suggestion Chips */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="text-zinc-500 font-mono text-[11px]">Quick Commands:</span>
          {['help', 'recruiter', 'skills', 'projects', 'experience', 'resume', 'contact'].map(cmd => (
            <button
              key={cmd}
              onClick={() => handleCommand(cmd)}
              className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:bg-lavender-500/20 hover:text-lavender-600 dark:hover:text-lavender-400 text-zinc-600 dark:text-zinc-400 font-mono text-[11px] border border-zinc-200 dark:border-zinc-800 transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
