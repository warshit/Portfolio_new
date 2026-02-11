import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer 
      ref={ref}
      className={`py-12 md:py-16 border-t border-gray-200 dark:border-gray-800 transition-opacity duration-700 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 md:gap-12">
        
        {/* Left Side - Identity */}
        <div className="flex flex-col gap-2">
          <div className="font-display text-lg font-semibold text-black dark:text-white">
            B.V.
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-500">
            &copy; {new Date().getFullYear()} Baddam Varshith
          </div>
          <div className="text-xs text-gray-400 dark:text-gray-600 font-light">
            Full Stack Developer
          </div>
        </div>

        {/* Center/Right - Navigation */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8">
          <nav className="flex flex-col md:flex-row gap-4 md:gap-6">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200 relative group w-fit"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black dark:bg-white group-hover:w-full transition-all duration-300 ease-out"></span>
            </Link>
            <Link
              to="/"
              onClick={() => scrollToSection('about')}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200 relative group w-fit"
            >
              About
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black dark:bg-white group-hover:w-full transition-all duration-300 ease-out"></span>
            </Link>
            <Link
              to="/"
              onClick={() => scrollToSection('projects')}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200 relative group w-fit"
            >
              Work
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black dark:bg-white group-hover:w-full transition-all duration-300 ease-out"></span>
            </Link>
            <Link
              to="/"
              onClick={() => scrollToSection('achievements')}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200 relative group w-fit"
            >
              Achievements
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black dark:bg-white group-hover:w-full transition-all duration-300 ease-out"></span>
            </Link>
            <Link
              to="/"
              onClick={() => scrollToSection('experience')}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200 relative group w-fit"
            >
              Experience
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black dark:bg-white group-hover:w-full transition-all duration-300 ease-out"></span>
            </Link>
            <Link
              to="/"
              onClick={() => scrollToSection('contact')}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200 relative group w-fit"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-px bg-black dark:bg-white group-hover:w-full transition-all duration-300 ease-out"></span>
            </Link>
          </nav>
        </div>

        {/* Secondary Info */}
        <div className="text-xs text-gray-400 dark:text-gray-600 font-light md:text-right">
         Still scrolling? I like you already.
        </div>
      </div>
    </footer>
  );
};