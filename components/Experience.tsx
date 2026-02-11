import React, { useEffect, useState, useRef } from 'react';
import { EXPERIENCE } from '../constants';
import { FadeIn } from './FadeIn';

// Individual experience item with bi-directional horizontal scroll animation
const ExperienceItem: React.FC<{ job: typeof EXPERIENCE[0]; index: number }> = ({ job, index }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Determine if this item enters from left or right
  const fromLeft = index % 2 === 0;

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress (0 to 1)
      const enterPoint = windowHeight * 0.85; // Start animating when 85% down viewport
      const exitPoint = windowHeight * 0.25;  // Finish when 25% from top
      
      let progress = 0;
      
      if (rect.top <= enterPoint && rect.top >= exitPoint) {
        // Element is in the animation range
        progress = (enterPoint - rect.top) / (enterPoint - exitPoint);
      } else if (rect.top < exitPoint) {
        // Element has fully entered
        progress = 1;
      }
      
      // Apply easing for smoother feel (ease-out cubic with slight resistance)
      const easedProgress = 1 - Math.pow(1 - progress, 3.5);
      
      // Add subtle stagger delay based on index
      const staggerDelay = index * 0.12; // 12% delay per item
      const staggeredProgress = Math.max(0, Math.min(1, (easedProgress - staggerDelay) / (1 - staggerDelay)));
      
      setScrollProgress(staggeredProgress);
    };

    handleScroll(); // Initial check
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [index]);

  // Interpolate values based on scroll progress
  const opacity = 0.85 + (scrollProgress * 0.15); // 0.85 → 1
  const translateX = fromLeft 
    ? (1 - scrollProgress) * -40  // Left items: -40px → 0
    : (1 - scrollProgress) * 40;  // Right items: +40px → 0
  const scale = 0.97 + (scrollProgress * 0.03); // 0.97 → 1

  return (
    <div
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex flex-col md:flex-row gap-4 md:gap-16 motion-reduce:opacity-100 motion-reduce:translate-x-0 motion-reduce:scale-100"
      style={{
        opacity,
        transform: `translateX(${translateX}px) scale(${scale})`,
        transition: 'opacity 0.15s ease-out, transform 0.15s ease-out',
      }}
    >
      <div className="md:w-1/3 flex-shrink-0">
        <h4 className={`font-display font-medium text-xl text-black dark:text-white mb-1 transition-opacity duration-200 ${
          isHovered ? 'opacity-100' : 'opacity-90'
        }`}>
          {job.company}
        </h4>
        <div className={`text-base text-gray-500 dark:text-gray-400 transition-all duration-200 ${
          isHovered ? 'opacity-100' : 'opacity-90'
        }`}>
          {job.role}
        </div>
        <div className="text-xs text-gray-400 dark:text-gray-600 mt-2 font-mono uppercase tracking-wide">
          {job.period}
        </div>
      </div>
      <div className="md:w-2/3">
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg font-light">
          {job.description}
        </p>
      </div>
    </div>
  );
};

export const Experience: React.FC = () => {
  return (
    <FadeIn>
      <section id="experience" className="scroll-mt-32">
        <h3 className="font-display text-2xl font-semibold mb-16 text-black dark:text-white">Experience</h3>
        <div className="space-y-16">
          {EXPERIENCE.map((job, index) => (
            <ExperienceItem key={index} job={job} index={index} />
          ))}
        </div>
      </section>
    </FadeIn>
  );
};
