import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { ProjectDetail } from './components/ProjectDetail';
import { Resume } from './components/Resume';

// Wrapper to handle scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
      setTheme(savedTheme);
    } else if (systemPrefersDark) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <LayoutWrapper theme={theme} toggleTheme={toggleTheme} />
    </BrowserRouter>
  );
};

const LayoutWrapper: React.FC<{ theme: 'light' | 'dark'; toggleTheme: () => void }> = ({ theme, toggleTheme }) => {
  const location = useLocation();
  const isResumePage = location.pathname === '/resume';

  if (isResumePage) {
    // Resume page: No Navbar, No Footer, No container
    return (
      <div className="min-h-screen bg-white dark:bg-black transition-colors duration-200">
        <Routes>
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </div>
    );
  }

  // All other pages: Include Navbar and Footer
  return (
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-200 flex flex-col">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:slug" element={<ProjectDetail />} />
        </Routes>
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <Footer />
      </div>
    </div>
  );
};

export default App;