import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  User, 
  ChevronDown, 
  ExternalLink,
  Code2,
  Calendar,
  Briefcase,
  GraduationCap
} from 'lucide-react';
import { personalInfo, recruiterSummary, projectsData } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';

const SUGGESTIONS = [
  "What technologies does Saranya work with?",
  "Explain her AI projects",
  "What backend technologies does she use?",
  "Is she available for freelance work?",
  "How can I contact her?",
  "Show me her GitHub projects"
];

// Knowledge base processor - strictly verified information
function answerQuery(query) {
  const q = query.toLowerCase();

  if (q.includes('ai project') || q.includes('machine learning') || q.includes('vision') || q.includes('opencv')) {
    return "Saranya has engineered three prominent AI-driven platforms:\\n\\n1. **AI Travel Planner**: Generates personalized day-by-day itineraries with optimal geo-sequencing, packing recommendations, and budget optimization via a FastAPI Python backend.\\n2. **AI Skin Disease Detection**: Computer vision pipeline applying OpenCV preprocessing, adaptive histogram equalization (CLAHE), and a CNN model for non-invasive dermatological lesion screening.\\n3. **AI Timetable Generator**: Constraint-satisfaction algorithm with backtracking search that automatically schedules university batches, professors, and classrooms with zero collisions.";
  }

  if (q.includes('backend') || q.includes('fastapi') || q.includes('api') || q.includes('server')) {
    return "Saranya's primary backend technologies are **Python** and **FastAPI** for high-throughput asynchronous REST microservices. She also builds services with **Node.js** & **Express.js**, structures schemas in **PostgreSQL** & **MySQL**, and validates contracts with **Postman** and **Playwright**.";
  }

  if (q.includes('freelance') || q.includes('contract') || q.includes('services')) {
    return "Yes, Saranya is open to select freelance and contract development projects! Her services include turnkey web application development, custom Python automation & scraping systems, REST API architectures, and frontend modernization using React and Tailwind CSS. You can schedule a meeting or submit an inquiry directly through this site.";
  }

  if (q.includes('github') || q.includes('repo') || q.includes('open source')) {
    return `Saranya's GitHub profile is **@saranyak2406** (${personalInfo.github}). It features open-source repositories including her portfolio platform, AI Timetable Generator, AI Skin Disease Detection, and MCA Cricket Scoreboard. You can also inspect the live GitHub section on this site.`;
  }

  if (q.includes('technolog') || q.includes('stack') || q.includes('skill')) {
    return "Saranya's verified technology stack includes:\\n• **Frontend**: React.js, Tailwind CSS, JavaScript (ES6+), HTML5, CSS3\\n• **Backend**: Python, FastAPI, Node.js, Express.js, REST API Development\\n• **Databases**: PostgreSQL, MySQL\\n• **Testing & QA**: Playwright automated E2E testing, Manual Testing, Debugging\\n• **Tools**: Git, GitHub, VS Code, Postman";
  }

  if (q.includes('project') || q.includes('work') || q.includes('case stud')) {
    return "Saranya has engineered 6 real-world systems:\\n1. **AI Travel Planner** (Python, FastAPI, React)\\n2. **AI Skin Disease Detection** (OpenCV, CNN inference)\\n3. **AI Timetable Generator** (Constraint-satisfaction algorithm)\\n4. **MCA Cricket** (Live tournament scoring & analytics)\\n5. **Smart QR Equipment Management** (Enterprise asset tracking at GrapleSoft)\\n6. **Manchipanulu Seva** (Community social welfare platform)";
  }

  if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('interview') || q.includes('reach')) {
    return `You can reach Saranya directly via email at **${personalInfo.email}** or phone at **${personalInfo.phone}**. You can also connect with her on **LinkedIn** (${personalInfo.linkedin}). She is available immediately for Full-Time software engineering roles and freelance projects!`;
  }

  if (q.includes('education') || q.includes('college') || q.includes('degree') || q.includes('cgpa')) {
    return `Saranya is completing her **B.Tech in Computer Science and Engineering** (Class of 2026) at **The Apollo University**, maintaining an **8.62 CGPA**. She previously completed Intermediate with 96.5% and SSC with 98.6%.`;
  }

  if (q.includes('experience') || q.includes('company') || q.includes('intern') || q.includes('lomaa') || q.includes('graple')) {
    return "Saranya has 1 year of verified software engineering experience:\\n• **Lomaa IT Solutions** (Full Stack Python Developer): Engineered web applications with React.js & FastAPI, optimized relational databases in MySQL/PostgreSQL, and conducted Playwright test automation.\\n• **GrapleSoft** (Full Stack Project Developer): Developed the Smart QR Equipment Management platform for enterprise warehouse asset tracking.";
  }

  return "I am Saranya's AI Portfolio Guide. I can answer questions about her Python & React skills, her 6 engineering projects, her verified work experience at Lomaa IT Solutions & GrapleSoft, or help you schedule an interview. How can I help you today?";
}

export default function AIAssistantWidget({ onOpenMeetingModal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hi! I'm **Saranya's AI Portfolio Guide**. Ask me anything about her skills, projects, verified experience, or how to contact and interview her!"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleToggle = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      trackEvent('ai_assistant_opened', 'widget');
    }
  };

  const handleSend = (textToSend = inputValue) => {
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    trackEvent('ai_assistant_query', textToSend.slice(0, 30));

    setTimeout(() => {
      const response = answerQuery(textToSend);
      setMessages((prev) => [...prev, { sender: 'bot', text: response }]);
    }, 400);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isOpen && (
          <button
            onClick={handleToggle}
            className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-semibold text-xs shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border border-zinc-700 dark:border-zinc-300"
            aria-label="Open Saranya's AI Portfolio Guide"
          >
            <div className="relative">
              <Bot size={18} className="text-emerald-400 dark:text-emerald-600" />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
            <span>Saranya's AI Guide</span>
          </button>
        )}
      </div>

      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-6 right-4 sm:right-6 z-50 w-[92vw] sm:w-[410px] h-[550px] max-h-[85vh] rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          
          {/* Header */}
          <div className="p-4 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                <Bot size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <span>Saranya's AI Portfolio Guide</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                </h4>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">
                  Verified Engineering Assistant
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs sm:text-sm">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot size={13} />
                  </div>
                )}
                
                <div
                  className={`max-w-[82%] p-3 rounded-2xl leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 rounded-tr-none font-medium'
                      : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800/80 rounded-tl-none'
                  }`}
                >
                  {msg.text.split('\\n').map((line, lIdx) => (
                    <p key={lIdx} className="mb-1 last:mb-0">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Suggestions */}
          <div className="px-3 py-2 bg-zinc-50/50 dark:bg-zinc-900/40 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {SUGGESTIONS.map((sugg, sIdx) => (
              <button
                key={sIdx}
                onClick={() => handleSend(sugg)}
                className="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:border-lavender-500 hover:text-lavender-600 dark:hover:text-lavender-400 transition-colors shadow-2xs"
              >
                {sugg}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about skills, AI projects, hiring..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-lavender-500"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="p-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-all"
            >
              <Send size={14} />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
