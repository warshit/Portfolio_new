import React, { useEffect, useRef } from 'react';

interface AboutBlockProps {
  title: string;
  text: string;
  align: 'left' | 'right';
}

const AboutBlock: React.FC<AboutBlockProps> = ({ title, text, align }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  // Physics state
  // target: the destination value (0-1) based on scroll position
  // current: the actual interpolated value (0-1) used for rendering
  const physics = useRef({
    target: 0,
    current: 0
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    // Immediate static state for reduced motion
    if (mediaQuery.matches && ref.current) {
        Object.assign(ref.current.style, {
            opacity: '1',
            transform: 'none'
        });
        return;
    }

    let rafId: number;
    
    const loop = () => {
      if (!ref.current) return;
      
      const { target, current } = physics.current;
      
      // Damping factor: Determines the "weight" of the animation.
      // 0.06 means the value moves ~6% towards the target per frame.
      // This creates a noticeable lag/inertia (approx 1s to settle), giving a "heavy" premium feel.
      const damping = 0.06; 
      
      const diff = target - current;
      let next = current + diff * damping;
      
      // Snap to target if very close to stop micro-calculations
      if (Math.abs(diff) < 0.0001) {
        next = target;
      }
      
      physics.current.current = next;
      
      // Interpolate values based on current physics state
      // Opacity: 0.8 -> 1 (Slow fade, never fully invisible to maintain presence)
      const opacity = 0.8 + (next * 0.2);
      
      // Scale: 0.94 -> 1 (Subtle depth zoom)
      const scale = 0.94 + (next * 0.06);
      
      // Translate X: +/- 50px -> 0 (Deliberate lateral movement)
      const maxOffset = 50;
      const direction = align === 'left' ? -1 : 1;
      const translateX = (1 - next) * maxOffset * direction;
      
      ref.current.style.opacity = opacity.toFixed(4);
      ref.current.style.transform = `translateX(${translateX.toFixed(2)}px) scale(${scale.toFixed(4)})`;
      
      rafId = requestAnimationFrame(loop);
    };

    const onScroll = () => {
      if (!ref.current) return;
      
      const rect = ref.current.getBoundingClientRect();
      const winH = window.innerHeight;
      
      // Animation Window Configuration
      // Start: When element top enters the viewport (bottom)
      // End: When element top is at 25% of viewport height (near top)
      // This extended distance (75% of viewport) slows down the animation relative to scroll speed.
      const startY = winH; 
      const endY = winH * 0.25;  
      const distance = startY - endY;
      
      // Calculate target progress (0 to 1)
      let progress = (startY - rect.top) / distance;
      progress = Math.max(0, Math.min(progress, 1));
      
      physics.current.target = progress;
    };

    // Setup listeners
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    
    // Initial calculation
    onScroll();
    
    // Start animation loop
    loop();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [align]);

  return (
    <div
      ref={ref}
      className={`
        flex flex-col gap-4 py-16 md:py-24
        ${align === 'left' ? 'items-start text-left' : 'items-end text-right ml-auto'}
        will-change-transform
        max-w-2xl w-full
        /* Initial state handled by JS, default to base visibility */
        opacity-[0.8]
      `}
    >
      <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium text-black dark:text-white leading-tight tracking-tight">
        {title}
      </h3>
      <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed max-w-lg">
        {text}
      </p>
    </div>
  );
};

export const About: React.FC = () => {
  const content = [
    {
      title: "Curiosity as the starting point.",
      text: "I didn't get into tech just to write code—I wanted to understand what's happening behind the screen. That curiosity shaped how I learn, build, and think as an engineer."
    },
    {
      title: "Engineering over implementation.",
      text: "For me, code is a tool, not the goal. I focus on designing systems that are scalable, maintainable, and intentional—whether I'm working on the frontend, backend, or the logic in between."
    },
    {
      title: "Clarity beats complexity.",
      text: "I believe the best solutions are often the simplest ones. Removing what's unnecessary leads to cleaner systems, better performance, and fewer things that can break."
    },
    {
      title: "Built with real-world impact in mind.",
      text: "I enjoy solving problems independently and building products that actually work in real scenarios. Precision matters. Reliability matters. I build with both in mind."
    }
  ];

  return (
    <section id="about" className="py-24 md:py-32 w-full overflow-hidden">
      <div className="flex flex-col w-full px-4 md:px-0">
        
        {/* Section Header */}
        <div className="mb-20 md:mb-28 pl-4 md:pl-0">
           <h3 className="font-display text-3xl font-bold text-black dark:text-white tracking-tight">About</h3>
           <p className="mt-4 text-gray-500 dark:text-gray-400 font-mono text-sm uppercase tracking-wider max-w-md">
             Philosophy & Perspective
           </p>
        </div>

        {content.map((item, index) => (
          <AboutBlock
            key={index}
            title={item.title}
            text={item.text}
            align={index % 2 === 0 ? 'left' : 'right'}
          />
        ))}
      </div>
      
      {/* Education Footer */}
      <div className="mt-24 pt-8 border-t border-gray-100 dark:border-gray-900 flex justify-center opacity-50 hover:opacity-100 transition-opacity duration-500">
        <p className="text-sm font-mono text-gray-400 dark:text-gray-600 uppercase tracking-widest">
           B.Tech Computer Science in Artificial Intelligence & Machine Learning  • IARE
        </p>
      </div>
    </section>
  );
};