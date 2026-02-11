import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const Resume: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMounted(true);
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col">
      {/* Header Section */}
      <div className="w-full max-w-5xl mx-auto px-6 md:px-12 lg:px-20 pt-24 md:pt-32 pb-12">
        <div
          className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
            isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-black dark:hover:text-white transition-colors mb-12 group uppercase tracking-wider"
          >
            <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>

          {/* Page Title */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-black dark:text-white mb-6 leading-tight tracking-tight">
            Resume
          </h1>

          {/* Divider */}
          <div className="mt-12 h-px bg-gray-200 dark:bg-gray-800"></div>
        </div>
      </div>

      {/* Coming Soon Message */}
      <div className="w-full max-w-5xl mx-auto px-6 md:px-12 lg:px-20 pb-24 flex-grow flex items-center justify-center">
        <div
          className={`transition-all duration-700 delay-200 ease-out motion-reduce:transition-none ${
            isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center max-w-2xl">
            {/* Main Message */}
            <div className="mb-8">
              <div className="inline-block px-4 py-2 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-sm mb-6">
                <span className="text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-wider">
                  Status
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-black dark:text-white mb-4 leading-tight">
                Currently working on it
              </h2>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed font-light">
                My resume is being finalized and will be available here soon.
              </p>
            </div>

            {/* Decorative Element */}
            <div className="flex justify-center gap-2 mb-12">
              <div className="w-2 h-2 bg-gray-300 dark:bg-gray-700 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-gray-300 dark:bg-gray-700 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-gray-300 dark:bg-gray-700 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>

            {/* Back Button */}
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
            >
              Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
