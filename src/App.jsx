import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecruiterQuickViewSection from './components/RecruiterQuickViewSection';
import ValueProposition from './components/ValueProposition';
import About from './components/About';
import Skills from './components/Skills';
import InteractiveSkillsMap from './components/InteractiveSkillsMap';
import Experience from './components/Experience';
import Projects from './components/Projects';
import GitHubSection from './components/GitHubSection';
import CodingPlayground from './components/CodingPlayground';
import DeveloperTerminal from './components/DeveloperTerminal';
import DevelopmentJourney from './components/DevelopmentJourney';
import Education from './components/Education';
import HireMeSection from './components/HireMeSection';
import TechnicalBlogSection from './components/TechnicalBlogSection';
import LearningCorner from './components/LearningCorner';
import ServicesSection from './components/ServicesSection';
import TestimonialsSection from './components/TestimonialsSection';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Modals & Floating Widgets
import RecruiterQuickViewModal from './components/RecruiterQuickViewModal';
import ResumeModal from './components/ResumeModal';
import MeetingRequestModal from './components/MeetingRequestModal';
import AnalyticsDashboardModal from './components/AnalyticsDashboardModal';
import AIAssistantWidget from './components/AIAssistantWidget';
import { trackEvent } from './utils/analytics';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return true; // Default dark Apple/Linear style
  });

  const [isRecruiterModalOpen, setIsRecruiterModalOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);
  const [isAnalyticsModalOpen, setIsAnalyticsModalOpen] = useState(false);

  useEffect(() => {
    trackEvent('pageview', 'main_portfolio');
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen selection:bg-lavender-500/30 selection:text-lavender-900 dark:selection:text-lavender-200 ${
      darkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-[#fafbfc] text-zinc-900'
    } transition-colors duration-300 font-sans`}>
      
      {/* Sticky Navigation Bar */}
      <Navbar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        onOpenRecruiterModal={() => setIsRecruiterModalOpen(true)}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
      />

      {/* Main Sections */}
      <main>
        {/* 1. Hero Section – Strong First Impression */}
        <Hero onOpenMeetingModal={() => setIsMeetingModalOpen(true)} />

        {/* 2. Recruiter Quick-View Dashboard – High-Density Executive Snapshot */}
        <RecruiterQuickViewSection 
          onOpenRecruiterModal={() => setIsRecruiterModalOpen(true)}
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
          onOpenMeetingModal={() => setIsMeetingModalOpen(true)}
        />

        {/* 3. Professional Value Proposition – Core Engineering Pillars */}
        <ValueProposition />

        {/* 3. About Me – Background & Philosophy */}
        <About />

        {/* 4. Technical Skills */}
        <Skills />

        {/* 5. Interactive Skills Network Map */}
        <InteractiveSkillsMap />

        {/* 6. Professional Experience */}
        <Experience />

        {/* 7. Featured Projects & Engineering Case Studies */}
        <Projects />

        {/* 8. Live GitHub Repositories Showcase */}
        <GitHubSection />

        {/* 9. Sandboxed Mini Coding Playground */}
        <CodingPlayground />

        {/* 10. Interactive Developer Terminal */}
        <DeveloperTerminal 
          onOpenRecruiterModal={() => setIsRecruiterModalOpen(true)}
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
          onOpenAnalyticsModal={() => setIsAnalyticsModalOpen(true)}
          onOpenMeetingModal={() => setIsMeetingModalOpen(true)}
        />

        {/* 11. My Development Journey */}
        <DevelopmentJourney />

        {/* 12. Education & Academic Background */}
        <Education />

        {/* 13. Dedicated Hire Me Section */}
        <HireMeSection 
          onOpenMeetingModal={() => setIsMeetingModalOpen(true)}
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
        />

        {/* 14. Engineering Insights & Technical Blog */}
        <TechnicalBlogSection />

        {/* 15. Continuous Growth & Learning Corner */}
        <LearningCorner />

        {/* 16. Freelancing and Services */}
        <ServicesSection />

        {/* 17. Testimonials & Recommendations */}
        <TestimonialsSection />

        {/* 18. Resume Section */}
        <ResumeSection />

        {/* 19. Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenAnalyticsModal={() => setIsAnalyticsModalOpen(true)} />

      {/* Floating AI Assistant Widget */}
      <AIAssistantWidget onOpenMeetingModal={() => setIsMeetingModalOpen(true)} />

      {/* Modals */}
      {isRecruiterModalOpen && (
        <RecruiterQuickViewModal onClose={() => setIsRecruiterModalOpen(false)} />
      )}

      {isResumeModalOpen && (
        <ResumeModal onClose={() => setIsResumeModalOpen(false)} />
      )}

      {isMeetingModalOpen && (
        <MeetingRequestModal 
          isOpen={isMeetingModalOpen} 
          onClose={() => setIsMeetingModalOpen(false)} 
        />
      )}

      {isAnalyticsModalOpen && (
        <AnalyticsDashboardModal 
          isOpen={isAnalyticsModalOpen} 
          onClose={() => setIsAnalyticsModalOpen(false)} 
        />
      )}
    </div>
  );
}
