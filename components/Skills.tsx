import React, { useEffect, useRef, useState } from 'react';
import { SKILLS } from '../constants';

interface SkillGroupProps {
  title: string;
  skills: string[];
  delayBase: number;
}

const SkillGroup: React.FC<SkillGroupProps> = ({ title, skills, delayBase }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (mediaQuery.matches) {
            setIsVisible(true);
        } else {
            setIsVisible(entry.isIntersecting);
        }
      },
      {
        threshold: 0.1, 
        rootMargin: '0px 0px -10% 0px' 
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex flex-col relative">
      {/* Category Header with Hover Effect */}
      <h4 
        className={`
          font-mono text-xs font-bold uppercase tracking-widest text-black dark:text-white mb-6 
          border-b border-black dark:border-white pb-2 w-full
          cursor-default
          transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform
          hover:tracking-[0.2em]
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
        `}
        style={{ transitionDelay: `${delayBase}ms` }}
      >
        {title}
      </h4>
      
      {/* Skills List with Staggered Animation & Hover Nudge */}
      <ul className="flex flex-col gap-3">
        {skills.map((skill, index) => (
          <li 
            key={skill}
            className={`
              transform transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform
              ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-[0.98]'}
            `}
            style={{ 
              transitionDelay: `${delayBase + 120 + (index * 60)}ms`
            }}
          >
             {/* Interaction Wrapper */}
             <span className="
               inline-block relative group/item cursor-default py-0.5
               text-sm md:text-base text-gray-500 dark:text-gray-400
               transition-all duration-200 ease-out
               hover:text-black dark:hover:text-white
               hover:translate-x-1
             ">
               {skill}
               {/* Subtle Underline Animation */}
               <span className="
                 absolute bottom-0 left-0 w-full h-px 
                 bg-gray-200 dark:bg-gray-800
                 origin-left scale-x-0 
                 transition-transform duration-300 ease-out
                 group-hover/item:scale-x-100
               "></span>
             </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="w-full py-24 md:py-32">
      <div className="flex flex-col w-full px-4 md:px-0">
        
        {/* Section Header */}
        <div className="mb-20 md:mb-28">
           <h3 className="font-display text-3xl font-bold text-black dark:text-white tracking-tight">Technical Skills</h3>
           <p className="mt-4 text-gray-500 dark:text-gray-400 font-mono text-sm uppercase tracking-wider max-w-md">
             Core competencies & Development Stack
           </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 lg:gap-x-12">
          {SKILLS.map((category, index) => (
            <SkillGroup
              key={category.title}
              title={category.title}
              skills={category.skills}
              delayBase={index * 100} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};