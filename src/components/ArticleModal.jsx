import React, { useEffect } from 'react';
import { 
  X, 
  Clock, 
  Calendar, 
  Tag, 
  BookOpen, 
  Share2, 
  ArrowLeft,
  Sparkles,
  Check
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';

export default function ArticleModal({ article, onClose }) {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    if (article) {
      trackEvent('blog_article_view', article.id);
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Blurred Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto animate-fade-in">
        
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-lavender-500/10 text-lavender-600 dark:text-lavender-400 text-xs font-mono font-medium border border-lavender-500/20">
                {article.category}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                <Clock size={13} className="text-zinc-400" />
                <span>{article.readTime}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                <Calendar size={13} className="text-zinc-400" />
                <span>{article.date}</span>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white leading-tight">
              {article.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              title="Share Article Link"
            >
              {copied ? <Check size={18} className="text-emerald-500" /> : <Share2 size={18} />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-zinc-700 dark:text-zinc-300 leading-relaxed text-sm sm:text-base">
          <p className="text-base sm:text-lg font-medium text-zinc-900 dark:text-zinc-100 italic border-l-2 border-lavender-500 pl-4 py-1 bg-lavender-50/40 dark:bg-zinc-900/40 rounded-r-xl">
            {article.excerpt}
          </p>

          <div className="prose dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300 space-y-4">
            {article.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white pt-4">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.includes('```')) {
                const cleaned = paragraph.replace(/```[a-z]*/g, '').trim();
                return (
                  <div key={index} className="rounded-2xl bg-zinc-900 p-4 font-mono text-xs sm:text-sm text-zinc-200 overflow-x-auto border border-zinc-800 my-4 shadow-inner">
                    <pre><code>{cleaned}</code></pre>
                  </div>
                );
              }
              return (
                <p key={index} className="leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono uppercase text-zinc-400 font-semibold mr-1">
              Tagged:
            </span>
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 bg-zinc-50 dark:bg-zinc-900/60 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500 font-mono">
          <span>Author: K. Saranya Sree</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-semibold hover:opacity-90 transition-opacity"
          >
            Back to Articles
          </button>
        </div>

      </div>
    </div>
  );
}

