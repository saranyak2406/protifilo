import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  RotateCcw, 
  Copy, 
  Check, 
  Code2, 
  Sparkles, 
  Monitor, 
  Smartphone, 
  Eye, 
  Layers, 
  FileCode, 
  FileText, 
  Terminal,
  ShieldCheck
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const TEMPLATES = {
  fastapi: {
    id: 'fastapi',
    name: 'FastAPI Data Visualizer',
    description: 'Simulates client-side visualization of an asynchronous Python FastAPI payload.',
    html: `<div class="card">
  <div class="header">
    <div class="badge">FastAPI Async API</div>
    <h2>Server Performance Metric</h2>
  </div>
  <p class="subtitle">Real-time simulated telemetry from high-speed Python backend service.</p>
  
  <div class="metrics-grid">
    <div class="stat-box">
      <div class="stat-label">P99 Latency</div>
      <div class="stat-value" id="latency">14 ms</div>
    </div>
    <div class="stat-box">
      <div class="stat-label">Requests / Sec</div>
      <div class="stat-value" id="rps">1,480</div>
    </div>
    <div class="stat-box">
      <div class="stat-label">Error Rate</div>
      <div class="stat-value text-green" id="errorRate">0.00%</div>
    </div>
  </div>

  <div class="action-row">
    <button id="refreshBtn" onclick="simulateRequest()">Simulate API Call</button>
    <span class="status-indicator" id="statusMsg">API Ready &bull; Status 200 OK</span>
  </div>
</div>`,
    css: `body {
  font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif;
  background: #0f172a;
  color: #f8fafc;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  padding: 16px;
  box-sizing: border-box;
}
.card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 20px;
  padding: 24px;
  max-width: 480px;
  width: 100%;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.badge {
  background: rgba(16, 185, 129, 0.15);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.3);
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 9999px;
  font-weight: 600;
  font-family: monospace;
}
h2 {
  font-size: 18px;
  margin: 0;
  font-weight: 700;
}
.subtitle {
  color: #94a3b8;
  font-size: 13px;
  margin: 0 0 20px 0;
}
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}
.stat-box {
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 12px;
  text-align: center;
}
.stat-label {
  font-size: 11px;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}
.stat-value {
  font-size: 18px;
  font-weight: 800;
  font-family: monospace;
  color: #8b5cf6;
}
.text-green {
  color: #10b981;
}
.action-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px solid #334155;
}
button {
  background: #8b5cf6;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}
button:hover {
  background: #7c3aed;
  transform: translateY(-1px);
}
.status-indicator {
  font-size: 11px;
  color: #34d399;
  font-family: monospace;
}`,
    js: `function simulateRequest() {
  const btn = document.getElementById('refreshBtn');
  const status = document.getElementById('statusMsg');
  const latency = document.getElementById('latency');
  const rps = document.getElementById('rps');
  
  btn.disabled = true;
  btn.innerText = 'Fetching...';
  status.innerText = 'POST /api/v1/telemetry...';
  status.style.color = '#a78bfa';
  
  setTimeout(() => {
    const newLatency = Math.floor(Math.random() * 8) + 11;
    const newRps = Math.floor(Math.random() * 400) + 1300;
    
    latency.innerText = newLatency + ' ms';
    rps.innerText = newRps.toLocaleString();
    
    btn.disabled = false;
    btn.innerText = 'Simulate API Call';
    status.innerText = 'Status: 200 OK (' + newLatency + 'ms)';
    status.style.color = '#34d399';
  }, 450);
}`
  },
  card: {
    id: 'card',
    name: 'Interactive Glass Card',
    description: 'A responsive developer profile badge with live status toggle.',
    html: `<div class="badge-card">
  <div class="avatar">KS</div>
  <h3>K. Saranya Sree</h3>
  <p class="role">Full Stack Python Developer</p>
  <div class="tags">
    <span class="tag">Python</span>
    <span class="tag">FastAPI</span>
    <span class="tag">React</span>
  </div>
  <button onclick="toggleAvailability()" id="hireBtn">Available for Hire &bull; Immediate</button>
</div>`,
    css: `body {
  font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif;
  background: #fafbfc;
  color: #0f172a;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  padding: 16px;
}
.badge-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 24px;
  padding: 32px 24px;
  text-align: center;
  max-width: 360px;
  width: 100%;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.08);
}
.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 800;
  margin: 0 auto 16px auto;
}
h3 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}
.role {
  color: #64748b;
  font-size: 13px;
  margin: 6px 0 16px 0;
}
.tags {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 24px;
}
.tag {
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 8px;
  font-family: monospace;
}
button {
  width: 100%;
  background: #0f172a;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
}`,
    js: `let available = true;
function toggleAvailability() {
  available = !available;
  const btn = document.getElementById('hireBtn');
  if (available) {
    btn.innerText = 'Available for Hire • Immediate';
    btn.style.background = '#0f172a';
  } else {
    btn.innerText = 'Open to Technical Discussions';
    btn.style.background = '#8b5cf6';
  }
}`
  }
};

export default function CodingPlayground() {
  const [activeTemplate, setActiveTemplate] = useState('fastapi');
  const [htmlCode, setHtmlCode] = useState(TEMPLATES.fastapi.html);
  const [cssCode, setCssCode] = useState(TEMPLATES.fastapi.css);
  const [jsCode, setJsCode] = useState(TEMPLATES.fastapi.js);
  const [activeTab, setActiveTab] = useState('html');
  const [copied, setCopied] = useState(false);
  const [viewportMode, setViewportMode] = useState('desktop'); // desktop | mobile
  const [srcDoc, setSrcDoc] = useState('');

  // Update compiled output
  const updatePreview = (h = htmlCode, c = cssCode, j = jsCode) => {
    const combined = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <style>${c}</style>
        </head>
        <body>
          ${h}
          <script>
            try {
              ${j}
            } catch (err) {
              console.error(err);
            }
          </script>
        </body>
      </html>
    `;
    setSrcDoc(combined);
  };

  useEffect(() => {
    updatePreview(htmlCode, cssCode, jsCode);
  }, []);

  const handleTemplateChange = (tmplKey) => {
    setActiveTemplate(tmplKey);
    const tmpl = TEMPLATES[tmplKey];
    setHtmlCode(tmpl.html);
    setCssCode(tmpl.css);
    setJsCode(tmpl.js);
    updatePreview(tmpl.html, tmpl.css, tmpl.js);
    trackEvent('playground_template_switch', tmplKey);
  };

  const handleRunCode = () => {
    updatePreview(htmlCode, cssCode, jsCode);
    trackEvent('playground_run_code', activeTemplate);
  };

  const handleReset = () => {
    const tmpl = TEMPLATES[activeTemplate];
    setHtmlCode(tmpl.html);
    setCssCode(tmpl.css);
    setJsCode(tmpl.js);
    updatePreview(tmpl.html, tmpl.css, tmpl.js);
  };

  const handleCopy = () => {
    const code = activeTab === 'html' ? htmlCode : activeTab === 'css' ? cssCode : jsCode;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="playground" className="py-24 bg-zinc-50/70 dark:bg-zinc-950/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide uppercase">
            <Sparkles size={13} />
            <span>Interactive Code Sandbox</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Mini Coding Playground
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            Experiment live with front-end micro-components and simulated FastAPI client responses inside a safe, sandboxed container.
          </p>
        </div>

        {/* Toolbar & Template Selector */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 uppercase">
              Templates:
            </span>
            <div className="flex items-center gap-1.5 bg-white dark:bg-zinc-900 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
              {Object.keys(TEMPLATES).map((key) => (
                <button
                  key={key}
                  onClick={() => handleTemplateChange(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    activeTemplate === key
                      ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {TEMPLATES[key].name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRunCode}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-sm shadow-emerald-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play size={13} fill="currentColor" />
              <span>Run Code</span>
            </button>
            <button
              onClick={handleReset}
              className="p-2 rounded-xl bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white border border-zinc-200 dark:border-zinc-800 shadow-sm transition-colors"
              title="Reset Code"
            >
              <RotateCcw size={14} />
            </button>
            <button
              onClick={handleCopy}
              className="p-2 rounded-xl bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white border border-zinc-200 dark:border-zinc-800 shadow-sm transition-colors"
              title="Copy Code"
            >
              {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        {/* Playground Split Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Editor (7 cols) */}
          <div className="lg:col-span-7 flex flex-col rounded-3xl bg-zinc-900 border border-zinc-800 shadow-xl overflow-hidden">
            {/* Editor Tabs */}
            <div className="flex items-center justify-between px-4 py-3 bg-zinc-950 border-b border-zinc-800">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setActiveTab('html')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
                    activeTab === 'html'
                      ? 'bg-zinc-800 text-orange-400 border border-zinc-700'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <FileCode size={13} />
                  <span>HTML</span>
                </button>
                <button
                  onClick={() => setActiveTab('css')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
                    activeTab === 'css'
                      ? 'bg-zinc-800 text-blue-400 border border-zinc-700'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Layers size={13} />
                  <span>CSS</span>
                </button>
                <button
                  onClick={() => setActiveTab('js')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
                    activeTab === 'js'
                      ? 'bg-zinc-800 text-amber-400 border border-zinc-700'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Terminal size={13} />
                  <span>JavaScript</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                <ShieldCheck size={13} className="text-emerald-400" />
                <span>Isolated Sandbox</span>
              </div>
            </div>

            {/* Code Textarea */}
            <div className="relative flex-1 p-4 bg-zinc-900/90 font-mono text-xs sm:text-sm">
              {activeTab === 'html' && (
                <textarea
                  value={htmlCode}
                  onChange={(e) => setHtmlCode(e.target.value)}
                  className="w-full h-80 sm:h-96 bg-transparent text-zinc-100 resize-none focus:outline-none leading-relaxed font-mono selection:bg-lavender-500/30"
                  spellCheck="false"
                />
              )}
              {activeTab === 'css' && (
                <textarea
                  value={cssCode}
                  onChange={(e) => setCssCode(e.target.value)}
                  className="w-full h-80 sm:h-96 bg-transparent text-zinc-100 resize-none focus:outline-none leading-relaxed font-mono selection:bg-lavender-500/30"
                  spellCheck="false"
                />
              )}
              {activeTab === 'js' && (
                <textarea
                  value={jsCode}
                  onChange={(e) => setJsCode(e.target.value)}
                  className="w-full h-80 sm:h-96 bg-transparent text-zinc-100 resize-none focus:outline-none leading-relaxed font-mono selection:bg-lavender-500/30"
                  spellCheck="false"
                />
              )}
            </div>
            
            <div className="px-4 py-2 bg-zinc-950 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
              <span>Edit any tab, then press "Run Code" to update output</span>
              <span>UTF-8</span>
            </div>
          </div>

          {/* Right Column: Live Sandboxed Iframe (5 cols) */}
          <div className="lg:col-span-5 flex flex-col rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden">
            {/* Preview Toolbar */}
            <div className="flex items-center justify-between px-4 py-3 bg-zinc-100/80 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                </div>
                <span className="text-xs font-mono font-medium text-zinc-600 dark:text-zinc-400 ml-2">
                  Live Viewport
                </span>
              </div>

              <div className="flex items-center gap-1 bg-white dark:bg-zinc-900 p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800">
                <button
                  onClick={() => setViewportMode('desktop')}
                  className={`p-1.5 rounded-md text-xs transition-colors ${
                    viewportMode === 'desktop'
                      ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white'
                      : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
                  }`}
                  title="Desktop Viewport"
                >
                  <Monitor size={14} />
                </button>
                <button
                  onClick={() => setViewportMode('mobile')}
                  className={`p-1.5 rounded-md text-xs transition-colors ${
                    viewportMode === 'mobile'
                      ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white'
                      : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
                  }`}
                  title="Mobile Viewport"
                >
                  <Smartphone size={14} />
                </button>
              </div>
            </div>

            {/* Sandboxed iframe container */}
            <div className="flex-1 flex items-center justify-center p-3 bg-zinc-100 dark:bg-zinc-950/50 min-h-[350px]">
              <div 
                className={`transition-all duration-300 bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-inner border border-zinc-200 dark:border-zinc-800 w-full h-[380px] sm:h-[420px] ${
                  viewportMode === 'mobile' ? 'max-w-[320px]' : 'max-w-full'
                }`}
              >
                <iframe
                  title="Playground Preview"
                  srcDoc={srcDoc}
                  sandbox="allow-scripts"
                  className="w-full h-full border-none"
                />
              </div>
            </div>

            <div className="px-4 py-2 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 text-[11px] font-mono text-zinc-500 text-center">
              Sandboxed runtime strictly isolated from parent storage &amp; cookies
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

