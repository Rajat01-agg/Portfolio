import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  return (
    <section className="py-32 bg-transparent text-white border-t border-gray-900/50">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black tracking-tight mb-8"
        >
          Let's work <span className="text-white">together.</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl text-gray-400 font-medium leading-relaxed max-w-3xl mx-auto mb-16"
        >
          I'm currently available for freelance projects and full-time opportunities in AI/ML and Full-Stack Development.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <a 
            href={`mailto:${portfolioData.personalInfo.email}`}
            className="inline-block px-12 py-5 bg-white hover:bg-gray-200 text-black font-black text-xl rounded-full transition-transform hover:scale-105 shadow-xl"
          >
            Get In Touch
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
