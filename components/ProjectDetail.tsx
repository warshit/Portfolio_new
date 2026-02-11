import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../constants';

// Helper function to extract YouTube video ID from URL
const extractYouTubeId = (url: string): string => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : '';
};

// Scroll-triggered fade-in component (legacy - kept for header)
const ScrollFadeIn: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },

      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {children}
    </div>
  );
};

// Advanced scroll-linked animation component with bidirectional support
const ScrollReveal: React.FC<{ 
  children: React.ReactNode; 
  delay?: number;
  direction?: 'up' | 'left' | 'right';
  distance?: number;
}> = ({ children, delay = 0, direction = 'up', distance = 20 }) => {
  const [progress, setProgress] = useState(0);
  const ref = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementTop = rect.top;
      
      // Calculate progress (0 to 1) based on element position in viewport
      const startPoint = windowHeight * 0.85;
      const endPoint = windowHeight * 0.15;
      
      let scrollProgress = 0;
      
      if (elementTop <= startPoint && elementTop >= endPoint) {
        scrollProgress = 1 - ((elementTop - endPoint) / (startPoint - endPoint));
      } else if (elementTop < endPoint) {
        scrollProgress = 1;
      }
      
      setProgress(scrollProgress);
    };

    // Initial check
    handleScroll();
    
    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth easing function (cubic)
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
  const easedProgress = easeOutCubic(Math.max(0, Math.min(1, progress)));

  // Calculate transform based on direction
  const getTransform = () => {
    const offset = distance * (1 - easedProgress);
    switch (direction) {
      case 'left':
        return `translate3d(${-offset}px, 0, 0)`;
      case 'right':
        return `translate3d(${offset}px, 0, 0)`;
      case 'up':
      default:
        return `translate3d(0, ${offset}px, 0)`;
    }
  };

  const opacity = 0.85 + (0.15 * easedProgress);
  const scale = 0.98 + (0.02 * easedProgress);

  return (
    <div
      ref={ref}
      style={{
        opacity,
        transform: `${getTransform()} scale(${scale})`,
        transition: 'opacity 0.15s ease-out, transform 0.15s ease-out',
        transitionDelay: `${delay}ms`,
        willChange: 'opacity, transform'
      }}
    >
      {children}
    </div>
  );
};

// Subtle fade-in animation for editorial sections
// Features: Minimal motion, opacity-focused, natural easing
const EditorialSection: React.FC<{ 
  children: React.ReactNode; 
  delay?: number;
}> = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -80px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'
      }`}
      style={{
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {children}
    </div>
  );
};

// Staggered fade-in for list items
const StaggeredItem: React.FC<{ 
  children: React.ReactNode; 
  index: number;
}> = ({ children, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 60);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ease-out motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
      }`}
    >
      {children}
    </div>
  );
};

// Space object with controlled floating for remaining sections
const SpaceObject: React.FC<{ 
  children: React.ReactNode; 
  xOffset: number;
  yOffset: number;
  depth: number;
  floatDuration: number;
  driftAmount: number;
}> = ({ children, xOffset, yOffset, depth, floatDuration, driftAmount }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const ref = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setScrollProgress(1);
      return;
    }

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementTop = rect.top;
      
      const startPoint = windowHeight * 0.85;
      const endPoint = windowHeight * 0.2;
      
      let progress = 0;
      if (elementTop <= startPoint && elementTop >= endPoint) {
        progress = 1 - ((elementTop - endPoint) / (startPoint - endPoint));
      } else if (elementTop < endPoint) {
        progress = 1;
      }
      
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Premium easing for smooth, sophisticated motion
  const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);
  const easedProgress = easeOutQuart(scrollProgress);

  const baseOpacity = 0.86 + (depth * 0.14);
  const opacity = baseOpacity + (easedProgress * 0.14);
  const scale = 0.97 + (easedProgress * 0.03);
  const translateY = (1 - easedProgress) * 30;
  const blur = (1 - easedProgress) * 2;

  return (
    <div
      ref={ref}
      className="motion-reduce:opacity-100 motion-reduce:scale-100"
      style={{
        opacity,
        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
        filter: `blur(${blur}px)`,
        transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), filter 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
        animation: `feature-float ${floatDuration}s cubic-bezier(0.45, 0, 0.55, 1) infinite`,
        animationDelay: `${depth * -2}s`,
        willChange: 'opacity, transform, filter'
      }}
    >
      {children}
    </div>
  );
};

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6">
        <h2 className="text-2xl font-display font-bold mb-4 text-black dark:text-white">Project not found</h2>
        <Link to="/" state={{ scrollTo: 'projects' }} className="text-gray-500 hover:text-black dark:hover:text-white transition-colors">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* PROJECT HEADER - Above the fold */}
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 lg:px-20 pt-24 md:pt-32 pb-16 md:pb-20 min-h-[75vh] flex flex-col justify-center">
        <div className="max-w-4xl">
          {/* Back link */}
          <Link 
            to="/" 
            state={{ scrollTo: 'projects' }}
            className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-black dark:hover:text-white transition-colors mb-12 group uppercase tracking-wider"
          >
            <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-1" />
            Back
          </Link>

          {/* Project name */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-black dark:text-white mb-8 leading-[0.95] tracking-tight">
            {project.title}
          </h1>

          {/* One-line summary */}
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 font-light leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-3 mb-10">
            {project.tech.map(t => (
              <span key={t} className="text-xs font-mono text-gray-400 dark:text-gray-600">
                {t}
              </span>
            ))}
          </div>

          {/* External links */}
          <div className="flex flex-wrap gap-6 text-sm font-medium">
            {project.liveUrl && (
              <a 
                href={project.liveUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400 transition-colors"
              >
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400 transition-colors"
              >
                GitHub
              </a>
            )}
            <Link 
              to="/" 
              state={{ scrollTo: 'projects' }}
              className="text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            >
              All Projects
            </Link>
          </div>
        </div>
      </div>

      {/* PROJECT PREVIEW */}
      <ScrollFadeIn>
        <div className="w-full max-w-6xl mx-auto px-6 md:px-12 lg:px-20 pb-24 md:pb-32">
          <div className="relative group">
            {/* Mentora AI: Theme-aware static images with next-level animations */}
            {project.slug === 'mentora-ai' && project.lightThemeImage && project.darkThemeImage ? (
              <div className="w-full aspect-[16/9] bg-white dark:bg-black flex items-center justify-center relative overflow-hidden animated-border mentora-container">
                {/* Animated gradient orbs background */}
                <div className="absolute inset-0 opacity-30 dark:opacity-20">
                  <div className="gradient-orb gradient-orb-1"></div>
                  <div className="gradient-orb gradient-orb-2"></div>
                  <div className="gradient-orb gradient-orb-3"></div>
                </div>
                
                {/* Animated grid overlay */}
                <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] grid-overlay"></div>
                
                {/* Spotlight effect that follows cursor */}
                <div className="spotlight"></div>
                
                {/* Light theme image */}
                <img
                  src={project.lightThemeImage}
                  alt="Mentora AI logo – light theme"
                  className="block dark:hidden w-full h-full object-contain transition-all duration-700 ease-out mentora-image relative z-10"
                  loading="lazy"
                />
                {/* Dark theme image */}
                <img
                  src={project.darkThemeImage}
                  alt="Mentora AI logo – dark theme"
                  className="hidden dark:block w-full h-full object-contain transition-all duration-700 ease-out mentora-image relative z-10"
                  loading="lazy"
                />
                
                {/* Floating particles */}
                <div className="particle particle-1"></div>
                <div className="particle particle-2"></div>
                <div className="particle particle-3"></div>
                <div className="particle particle-4"></div>
                <div className="particle particle-5"></div>
              </div>
            ) : project.videoUrl ? (
              /* YouTube Video Player - Privacy Enhanced */
              <div className="w-full aspect-[16/9] bg-black relative overflow-hidden animated-border">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${extractYouTubeId(project.videoUrl)}?modestbranding=1&rel=0&showinfo=0&controls=1&playsinline=1&color=white`}
                  title="Project Demo Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  style={{ border: 'none' }}
                />
              </div>
            ) : (
              /* Fallback: Static Image Placeholder */
              <div className="w-full aspect-[16/9] bg-gray-100 dark:bg-gray-900 flex items-center justify-center relative overflow-hidden animated-border">
                <div 
                  className="absolute inset-0 opacity-[0.03] dark:opacity-[0.08]" 
                  style={{ 
                    backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', 
                    backgroundSize: '32px 32px' 
                  }}
                />
                <span className="font-display text-3xl md:text-5xl text-gray-300 dark:text-gray-700 font-bold tracking-tight relative z-10">
                  {project.title}
                </span>
              </div>
            )}
          </div>
        </div>
      </ScrollFadeIn>

      <style>{`
        .animated-border {
          border: 2px solid transparent;
          background: 
            linear-gradient(#ffffff, #ffffff) padding-box,
            conic-gradient(
              from var(--angle),
              transparent 0deg,
              transparent 60deg,
              rgba(0, 0, 0, 0.2) 90deg,
              rgba(0, 0, 0, 0.4) 120deg,
              rgba(0, 0, 0, 0.2) 150deg,
              transparent 180deg,
              transparent 360deg
            ) border-box;
          animation: rotateBorder 10s linear infinite;
        }
        
        .dark .animated-border {
          background: 
            linear-gradient(#000000, #000000) padding-box,
            conic-gradient(
              from var(--angle),
              transparent 0deg,
              transparent 60deg,
              rgba(255, 255, 255, 0.2) 90deg,
              rgba(255, 255, 255, 0.4) 120deg,
              rgba(255, 255, 255, 0.2) 150deg,
              transparent 180deg,
              transparent 360deg
            ) border-box;
        }
        
        @property --angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        
        @keyframes rotateBorder {
          0% {
            --angle: 0deg;
          }
          100% {
            --angle: 360deg;
          }
        }
        
        .group:hover .animated-border {
          animation-duration: 8s;
        }
        
        .group:hover .animated-border {
          background: 
            linear-gradient(#ffffff, #ffffff) padding-box,
            conic-gradient(
              from var(--angle),
              transparent 0deg,
              transparent 60deg,
              rgba(0, 0, 0, 0.25) 90deg,
              rgba(0, 0, 0, 0.5) 120deg,
              rgba(0, 0, 0, 0.25) 150deg,
              transparent 180deg,
              transparent 360deg
            ) border-box;
        }
        
        .dark .group:hover .animated-border {
          background: 
            linear-gradient(#000000, #000000) padding-box,
            conic-gradient(
              from var(--angle),
              transparent 0deg,
              transparent 60deg,
              rgba(255, 255, 255, 0.25) 90deg,
              rgba(255, 255, 255, 0.5) 120deg,
              rgba(255, 255, 255, 0.25) 150deg,
              transparent 180deg,
              transparent 360deg
            ) border-box;
        }
        
        @media (prefers-reduced-motion: reduce) {
          .animated-border {
            animation: none !important;
            border: 1px solid #e5e7eb;
            background: #ffffff;
          }
          .dark .animated-border {
            border: 1px solid #1f2937;
            background: #000000;
          }
        }
      `}</style>

      {/* Main Content - Editorial left-aligned layout */}
      <div className="w-full max-w-4xl mx-auto px-6 md:px-12 pb-32">
        
        {/* PROJECT OVERVIEW - Clean editorial flow */}
        <section className="mb-40 md:mb-56">
          
          {/* Section Header */}
          <EditorialSection>
            <div className="mb-20 pb-6 border-b border-gray-200 dark:border-gray-800">
              <h2 className="font-display text-sm font-mono uppercase tracking-widest text-gray-400 dark:text-gray-600">
                Project Overview
              </h2>
            </div>
          </EditorialSection>

          {/* Content with consistent left alignment */}
          <div className="space-y-20">
            {/* Problem */}
            <EditorialSection delay={50}>
              <div>
                <h3 className="text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-4 opacity-70">
                  Problem
                </h3>
                <p className="text-lg text-black dark:text-white leading-relaxed mb-4 max-w-3xl">
                  {project.problemStatement}
                </p>
                {project.targetUser && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
                    <span className="font-medium">Target: </span>
                    {project.targetUser}
                  </p>
                )}
              </div>
            </EditorialSection>

            {/* Why It Matters */}
            {project.whyImportant && (
              <EditorialSection delay={100}>
                <div>
                  <h3 className="text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-4 opacity-70">
                    Why It Matters
                  </h3>
                  <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl">
                    {project.whyImportant}
                  </p>
                </div>
              </EditorialSection>
            )}

            {/* Solution */}
            <EditorialSection delay={150}>
              <div>
                <h3 className="text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-4 opacity-70">
                  Solution
                </h3>
                <p className="text-lg text-black dark:text-white leading-relaxed max-w-3xl">
                  {project.solutionOverview}
                </p>
              </div>
            </EditorialSection>
          </div>

        </section>

        <style>{`
          @keyframes zone-float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-10px);
            }
          }
          
          @keyframes feature-float {
            0%, 100% {
              transform: translateY(0px);
            }
            33% {
              transform: translateY(-6px);
            }
            66% {
              transform: translateY(-10px);
            }
          }
          
          @keyframes knowledge-float {
            0%, 100% {
              transform: translateY(0px);
            }
            40% {
              transform: translateY(-8px);
            }
            60% {
              transform: translateY(-12px);
            }
          }
          
          @media (prefers-reduced-motion: reduce) {
            @keyframes zone-float,
            @keyframes feature-float,
            @keyframes knowledge-float {
              0%, 100% {
                transform: translateY(0px);
              }
            }
          }
        `}</style>

        {/* KEY FEATURES - Left-aligned editorial list */}
        {project.features && project.features.length > 0 && (
          <section className="mb-40 md:mb-56">
            <ScrollReveal delay={0} distance={16}>
              <div className="mb-20 pb-6 border-b border-gray-200 dark:border-gray-800">
                <h2 className="font-display text-sm font-mono uppercase tracking-widest text-gray-400 dark:text-gray-600">
                  Key Features
                </h2>
              </div>
            </ScrollReveal>
            
            {/* Clean vertical list with consistent left alignment */}
            <div className="space-y-10">
              {project.features.map((feature, idx) => (
                <SpaceObject
                  key={idx}
                  xOffset={0}
                  yOffset={0}
                  depth={0.7 + (idx % 3) * 0.1}
                  floatDuration={16 + (idx * 1.5)}
                  driftAmount={6}
                >
                  <div className="flex gap-4 items-start max-w-3xl">
                    <span className="font-mono text-xs text-gray-400 dark:text-gray-600 mt-1 flex-shrink-0 opacity-60">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                      {feature}
                    </p>
                  </div>
                </SpaceObject>
              ))}
            </div>
          </section>
        )}

        {/* TECHNICAL IMPLEMENTATION - Left-aligned blocks */}
        {(project.technicalImplementation || project.architectureDetails) && (
          <section className="mb-40 md:mb-56">
            <ScrollReveal delay={0} distance={16}>
              <div className="mb-20 pb-6 border-b border-gray-200 dark:border-gray-800">
                <h2 className="font-display text-sm font-mono uppercase tracking-widest text-gray-400 dark:text-gray-600">
                  Technical Implementation
                </h2>
              </div>
            </ScrollReveal>
            
            {/* Stacked content blocks */}
            <div className="space-y-16">
              {project.technicalImplementation && (
                <SpaceObject
                  xOffset={0}
                  yOffset={0}
                  depth={0.7}
                  floatDuration={18}
                  driftAmount={8}
                >
                  <div className="max-w-3xl">
                    <h3 className="text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-4 opacity-70">
                      Stack & Tooling
                    </h3>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                      {project.technicalImplementation}
                    </p>
                  </div>
                </SpaceObject>
              )}

              {project.architectureDetails && (
                <SpaceObject
                  xOffset={0}
                  yOffset={0}
                  depth={0.6}
                  floatDuration={20}
                  driftAmount={10}
                >
                  <div className="max-w-3xl">
                    <h3 className="text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-4 opacity-70">
                      Architecture
                    </h3>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                      {project.architectureDetails}
                    </p>
                  </div>
                </SpaceObject>
              )}
            </div>
          </section>
        )}

        {/* ENGINEERING SIGNALS - Left-aligned list */}
        {(project.challenges && project.challenges.length > 0) || project.tradeoffs ? (
          <section className="mb-40 md:mb-56">
            <ScrollReveal delay={0} distance={16}>
              <div className="mb-20 pb-6 border-b border-gray-200 dark:border-gray-800">
                <h2 className="font-display text-sm font-mono uppercase tracking-widest text-gray-400 dark:text-gray-600">
                  Engineering Signals
                </h2>
              </div>
            </ScrollReveal>
            
            {/* Vertical list */}
            <div className="space-y-12">
              {project.challenges && project.challenges.slice(0, 4).map((challenge, idx) => (
                <SpaceObject
                  key={idx}
                  xOffset={0}
                  yOffset={0}
                  depth={0.6 + (idx * 0.08)}
                  floatDuration={17 + (idx * 1.5)}
                  driftAmount={7}
                >
                  <div className="max-w-3xl">
                    <span className="font-mono text-xs text-gray-400 dark:text-gray-600 opacity-60 block mb-3">
                      Signal {idx + 1}
                    </span>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                      {challenge}
                    </p>
                  </div>
                </SpaceObject>
              ))}

              {project.tradeoffs && (
                <SpaceObject
                  xOffset={0}
                  yOffset={0}
                  depth={0.8}
                  floatDuration={15}
                  driftAmount={6}
                >
                  <div className="max-w-3xl pt-6">
                    <h3 className="text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-4 opacity-70">
                      Constraints
                    </h3>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                      {project.tradeoffs}
                    </p>
                  </div>
                </SpaceObject>
              )}
            </div>
          </section>
        ) : null}

        {/* IMPACT FIELD - Left-aligned groups */}
        {(project.outcome || (project.learnings && project.learnings.length > 0)) && (
          <section className="mb-40 md:mb-56">
            <ScrollReveal delay={0} distance={16}>
              <div className="mb-20 pb-6 border-b border-gray-200 dark:border-gray-800">
                <h2 className="font-display text-sm font-mono uppercase tracking-widest text-gray-400 dark:text-gray-600">
                  Impact & Insights
                </h2>
              </div>
            </ScrollReveal>
            
            {/* Stacked groups */}
            <div className="space-y-16">
              {project.outcome && (
                <SpaceObject
                  xOffset={0}
                  yOffset={0}
                  depth={0.8}
                  floatDuration={16}
                  driftAmount={7}
                >
                  <div className="max-w-3xl">
                    <h3 className="text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-4 opacity-70">
                      Impact
                    </h3>
                    <p className="text-base md:text-lg text-black dark:text-white leading-relaxed">
                      {project.outcome}
                    </p>
                  </div>
                </SpaceObject>
              )}

              {project.learnings && project.learnings.length > 0 && (
                <SpaceObject
                  xOffset={0}
                  yOffset={0}
                  depth={0.6}
                  floatDuration={19}
                  driftAmount={8}
                >
                  <div className="max-w-3xl">
                    <h3 className="text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-5 opacity-70">
                      Insights
                    </h3>
                    <div className="space-y-5">
                      {project.learnings.slice(0, 4).map((learning, idx) => (
                        <div key={idx} className="flex gap-3 items-start">
                          <span className="font-mono text-xs text-gray-400 dark:text-gray-600 opacity-60 mt-1 flex-shrink-0">
                            {idx + 1}
                          </span>
                          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                            {learning}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </SpaceObject>
              )}
            </div>
          </section>
        )}

        {/* FUTURE SIGNALS - Left-aligned minimal list */}
        {project.futureImprovements && project.futureImprovements.length > 0 && (
          <section className="mb-40 md:mb-56">
            <ScrollReveal delay={0} distance={16}>
              <div className="mb-20 pb-6 border-b border-gray-200 dark:border-gray-800">
                <h2 className="font-display text-sm font-mono uppercase tracking-widest text-gray-400 dark:text-gray-600">
                  Future Signals
                </h2>
              </div>
            </ScrollReveal>
            
            {/* Compact list */}
            <div className="space-y-6">
              {project.futureImprovements.slice(0, 3).map((improvement, idx) => (
                <SpaceObject
                  key={idx}
                  xOffset={0}
                  yOffset={0}
                  depth={0.4 + (idx * 0.1)}
                  floatDuration={21 + (idx * 1.5)}
                  driftAmount={5}
                >
                  <div className="max-w-3xl">
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {improvement}
                    </p>
                  </div>
                </SpaceObject>
              ))}
            </div>
          </section>
        )}

        {/* CTA Section - Left-aligned editorial */}
        {(project.githubUrl || project.liveUrl) && (
          <ScrollFadeIn delay={100}>
            <section className="pt-16 border-t border-gray-200 dark:border-gray-800">
              <p className="text-base text-gray-600 dark:text-gray-400 mb-6 leading-relaxed max-w-3xl">
                Interested in discussing this project or the technical decisions behind it?
              </p>
              <div className="flex flex-wrap gap-4">
                {project.githubUrl && (
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
                  >
                    View Source Code
                    <ExternalLink size={14} />
                  </a>
                )}
                {project.liveUrl && (
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-700 text-black dark:text-white text-sm font-medium hover:border-black dark:hover:border-white transition-colors"
                  >
                    Live Demo
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </section>
          </ScrollFadeIn>
        )}

      </div>
    </>
  );
};
