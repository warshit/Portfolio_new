import React, { useEffect, useState, useRef } from 'react';
import { FadeIn } from './FadeIn';

export const Achievements: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress (0 to 1)
      // Element enters from bottom and exits from top
      const enterPoint = windowHeight * 0.8; // Start animating when 80% down viewport
      const exitPoint = windowHeight * 0.2;  // Finish when 20% from top
      
      let progress = 0;
      
      if (rect.top <= enterPoint && rect.top >= exitPoint) {
        // Element is in the animation range
        progress = (enterPoint - rect.top) / (enterPoint - exitPoint);
      } else if (rect.top < exitPoint) {
        // Element has fully entered
        progress = 1;
      }
      
      // Apply easing for smoother feel (ease-out cubic)
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setScrollProgress(easedProgress);
    };

    handleScroll(); // Initial check
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Interpolate values based on scroll progress
  const opacity = 0.85 + (scrollProgress * 0.15); // 0.85 → 1
  const translateY = (1 - scrollProgress) * 20; // 20px → 0
  const scale = 0.97 + (scrollProgress * 0.03); // 0.97 → 1

  return (
    <FadeIn>
      <section id="achievements" className="scroll-mt-32">
        <h3 className="font-display text-2xl font-semibold mb-12 text-black dark:text-white">Achievements</h3>
        
        <div
          ref={ref}
          className="motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:scale-100"
          style={{
            opacity,
            transform: `translateY(${translateY}px) scale(${scale})`,
            transition: 'opacity 0.1s ease-out, transform 0.1s ease-out',
          }}
        >
          <div className="max-w-3xl">
            {/* Achievement Title */}
            <h4 className="font-display text-2xl md:text-3xl font-bold text-black dark:text-white mb-4 leading-tight">
              Hack 4 Health Hackathon — Winner
            </h4>

            {/* Metadata */}
            <div className="flex flex-wrap gap-4 mb-6 text-xs font-mono text-gray-400 dark:text-gray-600 uppercase tracking-wider">
              <span>2025</span>
              <span>•</span>
              <span>Winner</span>
              <span>•</span>
              <span>HealthTech</span>
            </div>

            {/* Description */}
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed font-light">
              Won at the Hack 4 Health Hackathon for building a healthcare-focused solution aimed at improving patient outcomes through technology. Developed a real-time symptom tracking platform that helps doctors identify patterns in chronic conditions more efficiently. The project was recognized for its clean UX, practical implementation, and real-world clinical applicability.
              </p>
          </div>
        </div>
      </section>
    </FadeIn>
  );
};
