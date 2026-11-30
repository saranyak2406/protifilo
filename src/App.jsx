import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueProposition from './components/ValueProposition';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import DevelopmentJourney from './components/DevelopmentJourney';
import Education from './components/Education';
import ResumeSection from './components/ResumeSection';
import ServicesSection from './components/ServicesSection';
import TestimonialsSection from './components/TestimonialsSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return true; // Default dark Apple/Linear style
  });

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
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Sections */}
      <main>
        {/* 1. Hero Section – Strong First Impression */}
        <Hero />

        {/* 2. Professional Value – What I Bring to the Table */}
        <ValueProposition />

        {/* 3. About Me – More About Me */}
        <About />

        {/* 4. Technical Skills */}
        <Skills />

        {/* 5. Professional Experience */}
        <Experience />

        {/* 6. Featured Projects – Most Important Section */}
        <Projects />

        {/* 7. My Development Journey */}
        <DevelopmentJourney />

        {/* 8. Education & Certifications */}
        <Education />

        {/* 9. Resume Section – Want to Know More About My Experience? */}
        <ResumeSection />

        {/* 10. Freelancing and Services – What I Can Build for You */}
        <ServicesSection />

        {/* 11. Testimonials & Recommendations */}
        <TestimonialsSection />

        {/* 12. Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
