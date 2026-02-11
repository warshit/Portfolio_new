import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { ArrowRight } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { Link } from 'react-router-dom';

export const Projects: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const initialCount = 4;
  const visibleProjects = showAll ? PROJECTS : PROJECTS.slice(0, initialCount);
  const hiddenCount = PROJECTS.length - initialCount;

  return (
    <FadeIn>
      <section id="projects" className="scroll-mt-32 w-full">
        <div className="flex justify-between items-end mb-12 md:mb-16">
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-black dark:text-white">Selected Work</h3>
          <span className="hidden md:block text-xs font-mono text-gray-400 dark:text-gray-500 uppercase tracking-widest">
            {PROJECTS.length} Projects
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
          {visibleProjects.map((project, index) => (
            <Link 
              key={project.slug} 
              to={`/project/${project.slug}`}
              className="group block"
            >
              <article className="
                h-full flex flex-col justify-between
                p-6 md:p-8
                bg-gray-50 dark:bg-gray-900/50
                border border-gray-100 dark:border-gray-800
                hover:border-gray-300 dark:hover:border-gray-600
                rounded-sm
                transition-all duration-300 ease-out
                hover:-translate-y-1 hover:shadow-sm
                cursor-pointer
              ">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="font-mono text-xs text-gray-400 dark:text-gray-600">
                      0{index + 1}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-300 dark:text-gray-700 group-hover:text-black dark:group-hover:text-white transition-colors duration-300 transform -rotate-45 group-hover:rotate-0" />
                  </div>

                  <h4 className="font-display text-xl md:text-2xl font-bold text-black dark:text-white mb-3 group-hover:underline decoration-1 underline-offset-4">
                    {project.title}
                  </h4>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-6 font-light">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.slice(0, 3).map(t => (
                    <span key={t} className="text-xs font-mono text-gray-500 dark:text-gray-500 bg-white dark:bg-black px-2 py-1 border border-gray-200 dark:border-gray-800">
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="text-xs font-mono text-gray-400 px-2 py-1">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
              </article>
            </Link>
          ))}
        </div>

        {PROJECTS.length > initialCount && (
          <div className="flex justify-center mt-12">
            {!showAll ? (
              <button
                onClick={() => setShowAll(true)}
                className="px-6 py-3 text-sm font-medium text-black dark:text-white border border-gray-300 dark:border-gray-700 hover:border-black dark:hover:border-white transition-colors"
              >
                View More Projects ({hiddenCount} more)
              </button>
            ) : (
              <button
                onClick={() => setShowAll(false)}
                className="px-6 py-3 text-sm font-medium text-black dark:text-white border border-gray-300 dark:border-gray-700 hover:border-black dark:hover:border-white transition-colors"
              >
                View Less
              </button>
            )}
          </div>
        )}
      </section>
    </FadeIn>
  );
};