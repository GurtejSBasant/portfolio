import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import './App.css';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Navigation from './components/Navigation';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import WorkSection from './components/WorkSection';
import ContactSection from './components/ContactSection';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [hasScrolled, setHasScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  // Removed transform values since we no longer need them for the hero image

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'experience', 'work', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      // Set hasScrolled state based on scroll position
      setHasScrolled(scrollPosition > 300);

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="App">
      <Header />
      <Navigation 
        activeSection={activeSection} 
        onSectionClick={scrollToSection}
      />
      
      {/* Dynamic Hero Image removed as requested */}

      {/* Main Content */}
      <main className={`main-content ${hasScrolled ? 'scrolled' : ''}`}>
        <section id="hero">
          <HeroSection />
        </section>
        <section id="about">
          <AboutSection />
        </section>
        <section id="experience">
          <ExperienceSection />
        </section>
        <section id="work">
          <WorkSection />
        </section>
        <section id="contact">
          <ContactSection />
        </section>
      </main>
    </div>
  );
}

export default App;
