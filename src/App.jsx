import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Skills from './components/Skills';
import ExperienceAndAchievements from './components/ExperienceAndAchievements';
import Projects from './components/Projects';
import Contact from './components/Contact';
import BackgroundAnimation from './components/BackgroundAnimation';

function App() {
  return (
    <div className="bg-[#030303] min-h-screen text-gray-100 selection:bg-primary/30 selection:text-orange-200 font-sans relative">
      <BackgroundAnimation />
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <Skills />
        <ExperienceAndAchievements />
        <Projects />
        <Contact />
        
        <footer className="py-8 text-center text-gray-600 border-t border-gray-900/50 text-sm font-medium">
          <p>© {new Date().getFullYear()} Rajat Aggarwal. Built with React & Tailwind CSS.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
