import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lightbulb, Target, ExternalLink, Activity, Zap } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const ProjectModal = ({ project, onClose }) => {
  // Prevent scrolling on body when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-[#0a0a0a] border border-gray-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-gray-800 text-gray-400 hover:text-white rounded-full transition-colors backdrop-blur-md"
            >
              <X size={24} />
            </button>

            <div className="overflow-y-auto overflow-x-hidden flex-grow custom-scrollbar">
              
              {/* Header Section */}
              <div className="relative pt-32 pb-12 px-8 md:px-12 border-b border-gray-800/50 overflow-hidden">
                {project.image ? (
                  <>
                    <div className="absolute inset-0">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-b from-gray-800/40 to-[#0a0a0a]" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:2rem_2rem]" />
                  </>
                )}
                
                <div className="relative z-10">
                  <div className="inline-block px-3 py-1 bg-primary/20 border border-primary/30 text-primary text-xs font-bold tracking-widest uppercase rounded-full mb-4 shadow-lg backdrop-blur-md">
                    {project.tagline || `${project.techStack[0]} Project`}
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-2xl">
                    {project.title.split(' - ')[0]}
                  </h2>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8 md:px-12 space-y-10">
                
                {/* What is it? */}
                {project.whatIsIt && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Lightbulb className="text-yellow-500" size={20} />
                      <h3 className="text-xl font-bold text-white">What is it?</h3>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-lg font-light">
                      {project.whatIsIt}
                    </p>
                  </div>
                )}

                {/* Problem / Solution Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* The Problem */}
                  {project.theProblem && (
                    <div className="bg-[#120a0a] border border-red-900/30 p-6 rounded-2xl">
                      <div className="flex items-center gap-2 mb-4">
                        <Activity className="text-red-500" size={20} />
                        <h4 className="text-lg font-bold text-red-500">The Problem</h4>
                      </div>
                      <p className="text-gray-400 leading-relaxed text-sm">
                        {project.theProblem}
                      </p>
                    </div>
                  )}

                  {/* Our Solution */}
                  {project.ourSolution && (
                    <div className="bg-[#0a120a] border border-green-900/30 p-6 rounded-2xl">
                      <div className="flex items-center gap-2 mb-4">
                        <Zap className="text-green-500" size={20} />
                        <h4 className="text-lg font-bold text-green-500">Our Solution</h4>
                      </div>
                      <p className="text-gray-400 leading-relaxed text-sm">
                        {project.ourSolution}
                      </p>
                    </div>
                  )}
                </div>

                {/* Target Audience */}
                {project.targetAudience && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Target className="text-blue-400" size={20} />
                      <h3 className="text-xl font-bold text-white">Target Audience</h3>
                    </div>
                    <div className="bg-[#0f1115] border border-gray-800 p-4 rounded-xl">
                      <p className="text-gray-300 font-medium">
                        {project.targetAudience}
                      </p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Footer / Tech Stack */}
              <div className="p-8 md:px-12 border-t border-gray-800/80 bg-[#080808] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-500 tracking-widest uppercase mb-3">Technologies Used</p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="px-3 py-1.5 bg-[#1a1a1a] border border-gray-700 text-gray-300 rounded-lg text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 w-full md:w-auto">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-[#111] hover:bg-[#222] border border-gray-700 text-white rounded-xl transition-colors font-medium text-sm"
                    >
                      <FaGithub size={18} />
                      Repo <ArrowUpRight className="ml-1 opacity-50" size={16} />
                    </a>
                  )}
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-[#FF7043] text-black rounded-xl transition-colors font-bold text-sm shadow-[0_0_15px_rgba(255,87,34,0.3)]"
                    >
                      <ExternalLink size={18} />
                      Live Site <ArrowUpRight className="ml-1 opacity-50" size={16} />
                    </a>
                  )}
                </div>

              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// Quick missing icon wrapper to prevent errors if ArrowUpRight isn't imported
const ArrowUpRight = ({ className, size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
);

export default ProjectModal;
