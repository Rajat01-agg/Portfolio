import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 bg-[#050505] text-white">
      <div className="container mx-auto px-6 max-w-4xl">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-16"
        >
          <Trophy className="text-primary" size={36} />
          <h2 className="text-4xl md:text-5xl font-bold">Achievements</h2>
        </motion.div>

        <div className="space-y-4">
          {portfolioData.achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-4 bg-[#0a0a0a] p-6 rounded-xl border border-gray-800 hover:border-primary/30 transition-colors"
            >
              <div className="mt-1 flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                {achievement}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
