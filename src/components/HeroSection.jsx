import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const HeroSection = () => {
  const { personalInfo } = portfolioData;

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-transparent pt-24 pb-12 border-b border-gray-900/30">
      
      {/* Background radial glow */}
      <div className="absolute top-[0%] left-[50%] -translate-x-1/2 w-[70%] h-[70%] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04] mix-blend-overlay pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 flex justify-center">
        
        {/* Centered Content Area */}
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.15, delayChildren: 0.2 }}
          className="max-w-4xl flex flex-col items-center text-center"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            SIH 2025 National Finalist
          </motion.div>

          <motion.h1 variants={fadeUp} className="text-5xl md:text-[5rem] font-black tracking-tight text-white mb-6 leading-[1.1]">
            Hi, I'm {personalInfo.name.split(' ')[0]}. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FF9800]">
              Full-Stack & AI/ML
            </span> Enthusiast
          </motion.h1>

          <motion.div variants={fadeUp} className="text-gray-400 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-2xl mx-auto">
            <p className="mb-4">
              B.Tech CSE @ DTU. Building intelligent solutions that solve real-world problems.
            </p>
            <p className="text-gray-200 font-medium">
              15+ Hackathons • 5x Finalist
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-5">
            <a 
              href="#projects"
              className="px-8 py-4 bg-primary text-black hover:bg-[#FF7043] font-bold rounded-full transition-all flex items-center gap-2 group shadow-[0_0_25px_rgba(255,87,34,0.3)] hover:-translate-y-1"
            >
              View My Work
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            
            <div className="flex gap-4">
              <a 
                href={personalInfo.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3.5 bg-[#0a0a0a] border border-gray-800 hover:border-primary text-gray-400 hover:text-primary rounded-full transition-colors"
              >
                <FaGithub size={18} />
              </a>
              <a 
                href={personalInfo.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3.5 bg-[#0a0a0a] border border-gray-800 hover:border-primary text-gray-400 hover:text-primary rounded-full transition-colors"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
