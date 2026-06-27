import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-black text-white">
      <div className="container mx-auto px-6 max-w-5xl">
        
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-12"
          >
            <Briefcase className="text-primary" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
          </motion.div>

          <div className="relative border-l border-gray-700 ml-4 md:ml-0 md:pl-8 space-y-12">
            {portfolioData.experience.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 md:pl-0"
              >
                <div className="absolute w-4 h-4 bg-primary rounded-full -left-[1.35rem] md:-left-[2.4rem] top-1 border-4 border-black" />
                <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 hover:border-primary/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-100">{exp.role}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    <span className="text-gray-400 text-sm mt-2 md:mt-0 bg-gray-900 px-3 py-1 rounded-full border border-gray-700">
                      {exp.duration}
                    </span>
                  </div>
                  <ul className="list-disc list-outside ml-5 text-gray-400 space-y-2">
                    {exp.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-12"
          >
            <GraduationCap className="text-primary" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold">Education</h2>
          </motion.div>

          <div className="relative border-l border-gray-700 ml-4 md:ml-0 md:pl-8 space-y-12">
            {portfolioData.education.map((edu, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 md:pl-0"
              >
                <div className="absolute w-4 h-4 bg-primary rounded-full -left-[1.35rem] md:-left-[2.4rem] top-1 border-4 border-black" />
                <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 hover:border-primary/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-100">{edu.institution}</h3>
                      <p className="text-primary font-medium">{edu.degree}</p>
                      <p className="text-gray-400 text-sm mt-1">{edu.location}</p>
                    </div>
                    <span className="text-gray-400 text-sm mt-2 md:mt-0 bg-gray-900 px-3 py-1 rounded-full border border-gray-700">
                      {edu.duration}
                    </span>
                  </div>
                  <p className="text-gray-300 font-semibold bg-gray-700/30 inline-block px-3 py-1 rounded-md">
                    {edu.details}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
