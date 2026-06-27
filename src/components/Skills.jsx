import React from 'react';
import { motion } from 'framer-motion';
import { Layout, TerminalSquare, Cpu, Database, Cloud, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const getIconForCategory = (category) => {
  switch(category) {
    case "Frontend Development": return <Layout size={24} className="text-primary" />;
    case "Backend Engineering": return <TerminalSquare size={24} className="text-primary" />;
    case "AI & Data Science": return <Cpu size={24} className="text-primary" />;
    case "Databases": return <Database size={24} className="text-primary" />;
    case "DevOps & Cloud": return <Cloud size={24} className="text-primary" />;
    case "Core Languages": return <TerminalSquare size={24} className="text-primary" />;
    default: return <Layout size={24} className="text-primary" />;
  }
};

const SkillCategory = ({ title, description, tags, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="bg-[#0f0f0f] rounded-[2rem] p-8 border border-gray-800/60 hover:border-primary/30 transition-colors"
  >
    <div className="w-12 h-12 rounded-2xl border border-gray-800 flex items-center justify-center mb-6 bg-black">
      {getIconForCategory(title)}
    </div>
    
    <h3 className="text-2xl font-bold text-gray-100 mb-2 tracking-tight">{title}</h3>
    <p className="text-gray-400 mb-8">{description}</p>
    
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, i) => (
        <span 
          key={i}
          className="px-3 py-1.5 bg-[#1a1a1a] text-gray-400 rounded-md text-[0.65rem] font-bold tracking-widest uppercase cursor-default"
        >
          {tag}
        </span>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-24 bg-transparent text-white relative">
      {/* Background radial gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Technical <span className="text-gray-500">Expertise</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((cat, idx) => (
            <SkillCategory 
              key={idx} 
              index={idx} 
              title={cat.category} 
              description={cat.description}
              tags={cat.tags} 
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
