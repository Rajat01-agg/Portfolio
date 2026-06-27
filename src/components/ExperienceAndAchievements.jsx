import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Trophy, Medal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ExperienceAndAchievements = () => {
  return (
    <section id="experience" className="py-24 bg-transparent text-white border-t border-gray-900/30">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            Experience & <span className="text-gray-500">Achievements</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column - Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <Briefcase className="text-gray-400" size={24} />
              <h3 className="text-2xl font-semibold">Experience</h3>
            </div>

            <div className="relative border-l border-gray-800 ml-3 md:ml-4 space-y-10 pl-8">
              {portfolioData.experience.map((exp, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <div className="absolute w-2 h-2 bg-gray-500 rounded-full -left-[2.35rem] top-2" />
                  
                  <div className="group">
                    <h4 className="text-xl font-medium text-gray-100 mb-1">{exp.role}</h4>
                    <p className="text-primary font-medium text-sm mb-4">{exp.company} <span className="text-gray-600 mx-2">•</span> {exp.duration}</p>
                    
                    <ul className="list-disc list-outside ml-4 text-gray-400 space-y-2 text-sm leading-relaxed">
                      {exp.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column - Achievements */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <Trophy className="text-gray-400" size={24} />
              <h3 className="text-2xl font-semibold">Achievements</h3>
            </div>

            <div className="space-y-4">
              {portfolioData.achievements.map((achievement, index) => {
                // simple split logic to make first part bold if it has a hyphen or colon
                let title = achievement;
                let desc = "";
                if(achievement.includes(" - ")) {
                  const parts = achievement.split(" - ");
                  title = parts[0];
                  desc = parts.slice(1).join(" - ");
                } else if(achievement.includes(": ")) {
                  const parts = achievement.split(": ");
                  title = parts[0];
                  desc = parts.slice(1).join(": ");
                } else if(achievement.includes(", ")) {
                  const parts = achievement.split(", ");
                  title = parts[0];
                  desc = parts.slice(1).join(", ");
                }

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + (index * 0.1), duration: 0.6, ease: "easeOut" }}
                    className="flex items-start gap-4 p-5 rounded-2xl border border-gray-800/40 bg-[#080808] hover:bg-[#0a0a0a] transition-colors"
                  >
                    <div className="mt-1 text-primary/80 flex-shrink-0">
                      <Medal size={20} />
                    </div>
                    <div>
                      <h4 className="text-base font-medium text-gray-200 mb-1">
                        {title}
                      </h4>
                      {desc && (
                        <p className="text-gray-500 text-sm leading-relaxed">
                          {desc}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ExperienceAndAchievements;
