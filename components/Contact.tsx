import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../constants';
import { FadeIn } from './FadeIn';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(SOCIAL_LINKS.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <FadeIn>
      <section id="contact" className="scroll-mt-32 mb-24 md:mb-32">
        <h3 className="font-display text-2xl font-semibold mb-10 text-black dark:text-white">Get in Touch</h3>
        
        <p className="text-gray-600 dark:text-gray-400 mb-12 max-w-2xl leading-relaxed text-xl font-light">
          Open to new opportunities and interesting collaborations. 
          If you're building something that matters, I'd love to hear about it.
        </p>
        
        {/* Main Email - Clickable */}
        <div className="mb-8">
          <a 
            href={`mailto:${SOCIAL_LINKS.email}`} 
            className="inline-block font-display text-4xl md:text-6xl font-bold text-black dark:text-white hover:opacity-70 transition-opacity duration-200 tracking-tighter group relative"
          >
            {SOCIAL_LINKS.email}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black dark:bg-white group-hover:w-full transition-all duration-300 ease-out"></span>
          </a>
          
          {/* Copy to Clipboard Action */}
          <button
            onClick={handleCopyEmail}
            className="ml-4 text-sm font-mono text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200 uppercase tracking-wider"
            aria-label="Copy email to clipboard"
          >
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
        </div>

        {/* Availability Status */}
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-8 font-light">
          Currently open to internships and collaborations
        </p>

        {/* Secondary Contact Links */}
        <div className="flex flex-wrap gap-6 text-sm font-medium">
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200 relative group"
          >
            LinkedIn
            <span className="absolute bottom-0 left-0 w-0 h-px bg-black dark:bg-white group-hover:w-full transition-all duration-300 ease-out"></span>
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200 relative group"
          >
            GitHub
            <span className="absolute bottom-0 left-0 w-0 h-px bg-black dark:bg-white group-hover:w-full transition-all duration-300 ease-out"></span>
          </a>
          <a
            href={SOCIAL_LINKS.resume}
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-200 relative group"
          >
            Resume
            <span className="absolute bottom-0 left-0 w-0 h-px bg-black dark:bg-white group-hover:w-full transition-all duration-300 ease-out"></span>
          </a>
        </div>
      </section>
    </FadeIn>
  );
};