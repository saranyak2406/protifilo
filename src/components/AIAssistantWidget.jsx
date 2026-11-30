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
import { personalInfo } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';

const SUGGESTIONS = [
  "What is Saranya's tech stack?",
  "Tell me about her Python experience",
  "Which projects has she built?",
  "How can I interview or hire her?"
];

// Knowledge base processor
function answerQuery(query) {
  const q = query.toLowerCase();

  if (q.includes('stack') || q.includes('skill') || q.includes('technolog')) {
    return "Saranya's core tech stack spans **Python** and **FastAPI** for asynchronous backends, **React.js** and **Tailwind CSS** for modern frontends, and **PostgreSQL** & **MySQL** for relational databases. She also has automated testing expertise in **Playwright** and **Postman**.";
  }

  if (q.includes('python') || q.includes('backend') || q.includes('api')) {
    return "Saranya has 1 year of verified software engineering experience building full-stack web platforms and high-speed RESTful microservices with Python and FastAPI at **Lomaa IT Solutions** and **GrapleSoft**. She focuses on asynchronous non-blocking I/O, Pydantic validation schemas, and database query optimization.";
  }

  if (q.includes('project') || q.includes('work') || q.includes('case stud')) {
    return "Saranya has engineered 6 key real-world systems:\\n1. **AI Travel Planner** (Python, FastAPI, React)\\n2. **AI Skin Disease Detection** (OpenCV, CNN inference)\\n3. **AI Timetable Generator** (Constraint-satisfaction algorithm)\\n4. **MCA Cricket** (Live scoreboard & analytics)\\n5. **Smart QR Equipment Management** (Enterprise asset tracking at GrapleSoft)\\n6. **Manchipanulu Seva** (Community social welfare platform)";
  }

  if (q.includes('hire') || q.includes('interview') || q.includes('contact') || q.includes('email') || q.includes('meet')) {
    return `You can reach Saranya directly via email at **${personalInfo.email}** or connect on **LinkedIn**. She is actively open to Full-Time opportunities (Full Stack Python Developer, Backend Developer, REST API Engineer) and freelance product builds. You can also use the "Schedule Interview" button on this site to book a direct meeting!`;
  }

  if (q.includes('education') || q.includes('college') || q.includes('degree') || q.includes('cgpa')) {
    return "Saranya is graduating with a **B.Tech in Computer Science and Engineering** (Class of 2026) from **The Apollo University**, maintaining a **8.62 CGPA**.";
  }

  if (q.includes('experience') || q.includes('company') || q.includes('intern') || q.includes('lomaa') || q.includes('graple')) {
    return "Saranya has 1 year of verified industry experience:\\n• **Lomaa IT Solutions** (Full Stack Python Developer): Built production web apps with React & FastAPI, designed relational schemas, and ran Playwright test suites.\\n• **GrapleSoft** (Full Stack Project Developer): Engineered the Smart QR Equipment Management system for enterprise warehouse asset tracking.";
  }

  return "Saranya is a Full Stack Python Developer with 1 year of industry experience (Lomaa IT Solutions & GrapleSoft) and a B.Tech in CSE (8.62 CGPA). Would you like to know more about her technical stack, real projects, or schedule an interview?";
}

export default function AIAssistantWidget({ onOpenMeetingModal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hi! I'm **Saranya's Portfolio Assistant**. Ask me anything about her Python skills, real-world projects, verified experience, or how to schedule an interview!"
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
            aria-label="Open Saranya's Portfolio Assistant"
          >
            <div className="relative">
              <Bot size={18} className="text-emerald-400 dark:text-emerald-600" />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
            <span>Ask AI Assistant</span>
          </button>
        )}
      </div>

      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-6 right-4 sm:right-6 z-50 w-[92vw] sm:w-[390px] h-[540px] max-h-[85vh] rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          
          {/* Header */}
          <div className="p-4 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                <Bot size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <span>Saranya's Assistant</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                </h4>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">
                  Verified Portfolio Knowledge Base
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
              placeholder="Ask anything about Saranya..."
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

