import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SOCIAL_LINKS } from '../constants';

export const Hero: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Staggered animation delays
  const getAnimClass = (delay: string) => {
    return `transform transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none ${
      isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
    } ${delay}`;
  };

  return (
    <section className="min-h-[85vh] flex flex-col justify-center pt-16 md:pt-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Content */}
        <div className="lg:col-span-7 flex flex-col justify-center relative z-10">
          <h1 className={`${getAnimClass("delay-100")} font-display text-7xl md:text-9xl lg:text-[10rem] font-bold tracking-tighter text-black dark:text-white mb-8 md:mb-10 leading-[0.85]`}>
            Baddam <br /> Varshith
          </h1>
          
          <div className="md:pl-2">
            <h2 className={`${getAnimClass("delay-200")} text-2xl md:text-3xl text-black dark:text-white font-medium leading-snug max-w-xl`}>
              Full Stack Developer building clean, <br className="hidden md:block" />
              scalable web systems.
            </h2>

            <p className={`${getAnimClass("delay-300")} mt-8 text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg font-light`}>
              Crafting accessible, pixel-perfect web experiences. Focused on clean lines, 
              robust architecture, and genuine user value.
            </p>

            <div className={`${getAnimClass("delay-500")} mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm font-medium`}>
              <HeroLink href="/resume" label="Resume" isInternal />
              <HeroLink href={SOCIAL_LINKS.github} label="GitHub" />
              <HeroLink href={SOCIAL_LINKS.linkedin} label="LinkedIn" />
              <HeroLink href={`mailto:${SOCIAL_LINKS.email}`} label="Email" />
            </div>
          </div>
        </div>

        {/* Right Column: Visual Balance (Hidden on mobile) */}
        <div className={`hidden lg:flex lg:col-span-5 relative h-[600px] w-full justify-center items-center select-none pointer-events-none ${getAnimClass("delay-700")}`}>
          
          {/* Abstract Typography Fragment / Doodle - Large Curve */}
          <div className="absolute top-0 right-0 w-full h-full text-black dark:text-white opacity-[0.15] dark:opacity-[0.25]">
            <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path 
                d="M50 350 C 150 350, 150 50, 350 50" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round"
              />
              <circle cx="350" cy="50" r="8" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Minimalist Organic Shape - Bottom Left */}
          <div className="absolute bottom-[15%] left-[5%] w-64 h-64 text-black dark:text-white opacity-[0.12] dark:opacity-[0.20] rotate-6">
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path 
                d="M40 160 C 20 100, 180 180, 160 40" 
                stroke="currentColor" 
                strokeWidth="1.2" 
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          
           {/* Subtle Grid Accent */}
           <div className="absolute top-[25%] right-[15%] flex gap-3 opacity-[0.2] dark:opacity-[0.30]">
              <div className="w-1 h-1 bg-black dark:bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-black dark:bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-black dark:bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-black dark:bg-white rounded-full"></div>
           </div>

        </div>
      </div>
    </section>
  );
};

const HeroLink = ({ href, label, isInternal = false }: { href: string; label: string; isInternal?: boolean }) => {
  const linkClasses = "text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors relative group pb-1";
  
  const content = (
    <>
      {label}
      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gray-300 dark:bg-gray-700 origin-left transform scale-x-100 transition-transform duration-300 group-hover:scale-x-0" />
      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-black dark:bg-white origin-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
    </>
  );

  if (isInternal) {
    return (
      <Link to={href} className={linkClasses}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noreferrer" className={linkClasses}>
      {content}
    </a>
  );
};