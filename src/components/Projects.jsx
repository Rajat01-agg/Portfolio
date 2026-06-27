import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

// Helper to generate unique placeholder gradients based on title
const generateGradient = (title) => {
  const gradients = [
    'from-orange-500/20 to-primary/10',
    'from-blue-500/20 to-cyan-500/10',
    'from-purple-500/20 to-pink-500/10',
    'from-emerald-500/20 to-teal-500/10',
    'from-rose-500/20 to-red-500/10',
  ];
  const index = title.length % gradients.length;
  return gradients[index];
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 bg-transparent text-white border-t border-gray-900/30 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">
              Selected <span className="text-gray-500">Projects</span>
            </h2>
            <p className="text-gray-400">Some things I've built recently.</p>
          </div>
          <div className="flex items-center pb-1">
            <a href={portfolioData.personalInfo.github} target="_blank" rel="noreferrer" className="text-sm font-semibold text-white flex items-center gap-1 hover:text-primary transition-colors border-b-2 border-primary pb-0.5">
              View GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
              onClick={() => setSelectedProject(project)}
              className="group relative bg-[#0a0a0a]/80 backdrop-blur-sm border border-gray-800/60 rounded-3xl overflow-hidden hover:border-primary/50 transition-all flex flex-col h-full hover:shadow-[0_0_30px_rgba(255,107,53,0.15)] hover:-translate-y-1 cursor-pointer"
            >
              {/* Image Area */}
              <div className="h-56 w-full bg-[#111] relative overflow-hidden flex items-center justify-center border-b border-gray-800/50">
                {project.image ? (
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${generateGradient(project.title)}`} />
                )}
                {/* Overlay gradient for dark aesthetic */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-80" />
              </div>

              {/* Content Area */}
              <div className="p-6 md:p-8 flex-grow flex flex-col">
                <div className="flex-grow">
                  {project.tagline && (
                    <p className="text-primary text-[10px] font-bold tracking-widest uppercase mb-3">
                      {project.tagline}
                    </p>
                  )}
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {project.title.split(' - ')[0]}
                  </h3>
                  <p className="text-gray-400 font-light text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>
                
                {/* Footer (Links & Tech) */}
                <div className="pt-6 border-t border-gray-800/50 mt-auto flex items-center justify-between">
                  <div className="flex flex-wrap gap-2 truncate">
                    <span className="text-xs text-gray-500 font-medium">
                      {project.techStack.slice(0, 3).map(t => `#${t}`).join(' ')}
                    </span>
                  </div>
                  <div className="flex gap-3">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="text-gray-400 hover:text-white transition-colors z-20" title="View Source">
                        <FaGithub size={20} />
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="text-gray-400 hover:text-primary transition-colors z-20" title="View Live">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
