import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Star, 
  GitFork, 
  ExternalLink, 
  Search, 
  Calendar, 
  Code2, 
  Sparkles,
  RefreshCw,
  Layers,
  Filter
} from 'lucide-react';
import { githubReposData, personalInfo } from '../data/portfolioData';

export default function GitHubSection() {
  const [repos, setRepos] = useState(githubReposData);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [sortBy, setSortBy] = useState('updated');

  useEffect(() => {
    // Attempt live fetch from public GitHub API with graceful fallback to verified repos
    async function fetchGitHubRepos() {
      try {
        setLoading(true);
        const res = await fetch(`https://api.github.com/users/${personalInfo.githubUsername}/repos?sort=updated&per_page=12`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            const mapped = data.map(repo => ({
              name: repo.name,
              fullName: repo.full_name,
              description: repo.description || 'Public software repository by K. Saranya Sree.',
              language: repo.language || 'Code',
              languageColor: repo.language === 'Python' ? '#3572A5' : repo.language === 'JavaScript' ? '#f7df1e' : repo.language === 'HTML' ? '#e34c26' : '#8b5cf6',
              stars: repo.stargazers_count,
              forks: repo.forks_count,
              updatedAt: repo.updated_at ? repo.updated_at.split('T')[0] : '2026',
              url: repo.html_url,
              topics: repo.topics && repo.topics.length > 0 ? repo.topics : ['web', 'software'],
              visibility: repo.visibility === 'public' ? 'Public' : 'Public'
            }));
            setRepos(mapped);
          }
        }
      } catch (err) {
        // Fallback to verified local repos seamlessly
        console.log('Using verified repository records:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchGitHubRepos();
  }, []);

  // Filter languages
  const languages = ['All', ...new Set(repos.map(r => r.language).filter(Boolean))];

  const filteredRepos = repos.filter(repo => {
    const matchesSearch = repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLang = selectedLanguage === 'All' || repo.language === selectedLanguage;
    return matchesSearch && matchesLang;
  }).sort((a, b) => {
    if (sortBy === 'stars') return b.stars - a.stars;
    return new Date(b.updatedAt) - new Date(a.updatedAt);
  });

  return (
    <section id="github" className="py-24 relative overflow-hidden bg-white/40 dark:bg-zinc-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide uppercase">
            <Github size={13} />
            <span>Open Source &amp; Code Repositories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            GitHub Technical Proof
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            Real public repositories, code commits, and project architectures directly from my active GitHub profile.
          </p>
        </div>

        {/* Filter and Search Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Language filter pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-white dark:bg-zinc-900 p-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm w-full md:w-auto">
            {languages.map(lang => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  selectedLanguage === lang
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-semibold shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-60">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Search repositories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-lavender-500 transition-colors shadow-sm"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 focus:outline-none focus:border-lavender-500 shadow-sm"
            >
              <option value="updated">Recently Updated</option>
              <option value="stars">Most Stars</option>
            </select>
          </div>

        </div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRepos.map((repo) => (
            <div
              key={repo.name}
              className="p-6 rounded-3xl bg-white dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:border-lavender-500/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Github size={16} className="text-lavender-600 dark:text-lavender-400" />
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-lavender-600 dark:group-hover:text-lavender-400 transition-colors line-clamp-1"
                    >
                      {repo.name}
                    </a>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
                    {repo.visibility}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-4 line-clamp-2">
                  {repo.description}
                </p>

                {/* Topics / Tags */}
                {repo.topics && repo.topics.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {repo.topics.slice(0, 3).map((topic) => (
                      <span
                        key={topic}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-lavender-500/10 text-lavender-600 dark:text-lavender-400 border border-lavender-500/20"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Metrics */}
              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5">
                    <span 
                      className="w-2.5 h-2.5 rounded-full inline-block" 
                      style={{ backgroundColor: repo.languageColor || '#3572A5' }}
                    ></span>
                    <span>{repo.language}</span>
                  </span>

                  <span className="flex items-center gap-1">
                    <Star size={12} className="text-amber-400" />
                    <span>{repo.stars}</span>
                  </span>

                  <span className="flex items-center gap-1">
                    <GitFork size={12} />
                    <span>{repo.forks}</span>
                  </span>
                </div>

                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  title="View on GitHub"
                >
                  <ExternalLink size={14} />
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* GitHub Profile Banner CTA */}
        <div className="mt-12 p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950">
              <Github size={22} />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white">
                Explore All Repositories on GitHub
              </h4>
              <p className="text-xs text-zinc-500 font-mono">
                @saranyak2406 &bull; Verified Full Stack Commits
              </p>
            </div>
          </div>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 dark:bg-zinc-100 hover:bg-lavender-600 dark:hover:bg-lavender-400 text-white dark:text-zinc-950 text-xs font-bold transition-all shadow-sm"
          >
            <span>Visit GitHub Profile</span>
            <ExternalLink size={13} />
          </a>
        </div>

      </div>
    </section>
  );
}

