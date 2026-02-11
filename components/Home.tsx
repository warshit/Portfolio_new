import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from './Hero';
import { About } from './About';
import { Skills } from './Skills';
import { Experience } from './Experience';
import { Projects } from './Projects';
import { Achievements } from './Achievements';
import { Contact } from './Contact';

export const Home: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    // Check if there is a hash or state to scroll to
    if (location.state && (location.state as any).scrollTo) {
      const id = (location.state as any).scrollTo;
      const element = document.getElementById(id);
      if (element) {
        // Short timeout to ensure DOM is ready/layout is settled
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
      // Clear state to avoid scrolling on refresh (optional, but cleaner)
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
      <main className="space-y-24 md:space-y-32 pb-32">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Experience />
        <Contact />
      </main>
    </div>
  );
};