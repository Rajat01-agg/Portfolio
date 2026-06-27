import React, { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
  ];

  const { personalInfo } = portfolioData;

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 backdrop-blur-md bg-black/70 border-b border-gray-900/50' : 'py-6'}`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="text-2xl font-extrabold text-white tracking-tighter">
          Rajat Aggarwal<span className="text-primary">.</span>
        </a>

        {/* Center Links (Desktop) */}
        <div className="hidden md:flex items-center gap-2 bg-[#141414] rounded-full p-1.5 border border-gray-800/60 shadow-lg">
          {navLinks.map((link, idx) => (
            <a 
              key={idx}
              href={link.href}
              className="px-6 py-2 text-sm font-medium text-gray-400 rounded-full hover:text-primary hover:bg-gray-800/50 transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right CTA */}
        <div className="flex items-center gap-4">
          <a 
            href="/resume.pdf"
            download="Rajat_Aggarwal_Resume.pdf"
            className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-transparent border border-gray-700 hover:border-primary text-gray-300 hover:text-white rounded-full transition-all text-sm font-semibold group"
          >
            <Download size={16} className="text-primary group-hover:scale-110 transition-transform" />
            Resume
          </a>

          <a 
            href={`mailto:${personalInfo.email}`}
            className="hidden md:inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-black bg-primary hover:bg-[#FF7043] rounded-full transition-all hover:scale-105 shadow-[0_0_15px_rgba(255,87,34,0.2)]"
          >
            Connect
          </a>

          <button 
            className="md:hidden text-white hover:text-primary transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-lg border-b border-gray-800 py-6 px-6 flex flex-col gap-4 shadow-2xl">
          {navLinks.map((link, idx) => (
            <a 
              key={idx}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-primary text-lg font-medium"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="/resume.pdf"
            download="Rajat_Aggarwal_Resume.pdf"
            className="flex items-center gap-2 px-4 py-3 bg-gray-900 border border-gray-700 text-white rounded-lg mt-2"
          >
            <Download size={18} className="text-primary" />
            Download Resume
          </a>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
