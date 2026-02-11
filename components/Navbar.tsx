import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Track active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'skills', 'projects', 'achievements', 'experience', 'contact'];
      
      // If at the very top, set home as active
      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      // Find which section is most visible in the viewport
      let currentSection = '';
      let maxVisibility = 0;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          const viewportHeight = window.innerHeight;
          
          // Calculate how much of the section is visible
          const visibleTop = Math.max(0, rect.top);
          const visibleBottom = Math.min(viewportHeight, rect.bottom);
          const visibleHeight = Math.max(0, visibleBottom - visibleTop);
          
          // Calculate visibility percentage
          const visibility = visibleHeight / viewportHeight;
          
          // Section is considered "active" if it's in the upper portion of viewport
          // Prioritize sections whose top is near the top of viewport
          const distanceFromTop = Math.abs(rect.top - 100); // 100px offset for navbar
          const score = visibility - (distanceFromTop / 1000); // Reduce score based on distance from top
          
          if (score > maxVisibility) {
            maxVisibility = score;
            currentSection = sectionId;
          }
        }
      }

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    if (location.pathname === '/') {
      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [location.pathname]);

  const handleNavClick = (id: string, isRoute?: boolean) => {
    setMobileMenuOpen(false); // Close mobile menu on click
    
    if (isRoute) {
      navigate(`/${id}`);
      return;
    }
    
    if (location.pathname === '/') {
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    } else {
      if (id === 'home') {
        navigate('/');
      } else {
        navigate('/', { state: { scrollTo: id } });
      }
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact',isRoute: true },
    // { id: 'resume', label: 'Resume', isRoute: true },
  ];

  const navLinkClass = (id: string) => {
    const isActive = activeSection === id;
    return `text-sm font-medium transition-colors cursor-pointer select-none bg-transparent border-none relative group ${
      isActive 
        ? 'text-black dark:text-white' 
        : 'text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white'
    }`;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md transition-colors duration-200 border-b border-gray-100 dark:border-gray-900">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 h-16 md:h-20 flex justify-between items-center">
        {/* Left - Identity */}
        <button 
          className="font-display font-bold text-lg tracking-tight cursor-pointer text-black dark:text-white select-none hover:opacity-70 transition-opacity bg-transparent border-none p-0" 
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              navigate('/');
            }
          }}
          aria-label="Scroll to top"
        >
          Baddam Varshith
        </button>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <button 
              key={link.id}
              onClick={() => handleNavClick(link.id, link.isRoute)} 
              className={navLinkClass(link.id)}
            >
              {link.label}
              <span className={`absolute bottom-0 left-0 h-px bg-black dark:bg-white transition-all duration-300 ${
                activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </button>
          ))}
          
          <button 
            onClick={toggleTheme}
            className="ml-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors text-black dark:text-white"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={16} strokeWidth={2} /> : <Sun size={16} strokeWidth={2} />}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex lg:hidden items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors text-black dark:text-white"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={16} strokeWidth={2} /> : <Sun size={16} strokeWidth={2} />}
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-black dark:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 dark:border-gray-900 bg-white dark:bg-black">
          <div className="w-full max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id, link.isRoute)}
                className={`text-left text-base font-medium transition-colors ${
                  activeSection === link.id
                    ? 'text-black dark:text-white'
                    : 'text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};