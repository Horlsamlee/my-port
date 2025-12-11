'use client';
import React, { useState } from 'react';
import { Download, Sun, Moon, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import logoLight from "@/public/image/logoLight.svg";
import logoDark from "@/public/image/logoDark.svg";
import Image from 'next/image';

export default function Navbar({ isDark, toggleTheme }) {
  const [openMenu, setOpenMenu] = useState(false);
  
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setOpenMenu(false);
    }
  };

  return (
    <nav className="fixed top-4 sm:top-6 md:top-8 lg:top-12 left-1/2 -translate-x-1/2 w-[95%] sm:w-[92%] md:w-[90%] lg:w-[85%] xl:max-w-[1200px] z-50 px-2 sm:px-0">
      <div
        className={`px-3 sm:px-4 md:px-6 py-3 md:py-4 rounded-full shadow-lg flex items-center justify-between
        backdrop-blur-md transition-all duration-300 
        ${isDark 
          ? 'bg-[#2a2a2a]/95 border-gray-700' 
          : 'bg-[#FDFDFD]/95 border-gray-200'}`}
      >
        {/* Logo */}
        <div 
          className="flex items-center cursor-pointer flex-shrink-0" 
          onClick={() => scrollToSection('Home')}
        >
          <Image
            src={isDark ? logoDark : logoLight}
            alt="logo"
            width={150}
            height={40}
            className="w-[80px] sm:w-[100px] md:w-[120px] lg:w-[150px] 
            h-auto object-cover"
            priority
          />
        </div>

        {/* Desktop Nav - Hidden on tablet and below */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium">
          {portfolioData.navLinks.map((link, index) => (
            <React.Fragment key={link}>
              <button
                className={`transition-colors text-sm xl:text-base cursor-pointer font-medium whitespace-nowrap
                ${isDark ? 'text-white hover:opacity-80' : 'text-[#2A2A2A] hover:opacity-70'}`}
                onClick={() => scrollToSection(link)}
              >
                {link}
              </button>

              {index !== portfolioData.navLinks.length - 1 && (
                <span
                  className={`w-1.5 h-1.5 xl:w-2 xl:h-2 rounded-full 
                  ${isDark ? 'bg-white' : 'bg-[#2A2A2A]'}`}
                ></span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Resume Button - Hidden on mobile */}
          <button
            className={`hidden md:flex items-center gap-2 px-4 lg:px-6 py-2 lg:py-2.5 rounded-full font-medium text-sm lg:text-base whitespace-nowrap
            transition-transform hover:scale-105 active:scale-95
            ${isDark ? 'bg-white text-gray-900' : 'bg-[#2A2A2A] text-white'}`}
          >
            <span className="hidden lg:inline">Resume</span>
            <span className="lg:hidden">CV</span>
            <Download size={14} className="lg:w-4 lg:h-4" />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2 lg:p-2.5 rounded-full transition-colors cursor-pointer hover:opacity-80
            ${!isDark ? 'text-yellow-500 hover:bg-yellow-50' : 'text-white hover:bg-gray-700'}`}
            aria-label="Toggle theme"
          >
            {!isDark ? <Sun size={20} className="sm:w-5 sm:h-5 lg:w-6 lg:h-6" /> : <Moon size={20} className="sm:w-5 sm:h-5 lg:w-6 lg:h-6" />}
          </button>

          {/* Mobile Menu Toggle - Shows on tablet and below */}
          <button
            className="lg:hidden p-2 rounded-full cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setOpenMenu(!openMenu)}
            aria-label="Toggle menu"
          >
            {openMenu ? (
              <X size={22} className={`sm:w-6 sm:h-6 ${isDark ? 'text-white' : 'text-black'}`} />
            ) : (
              <Menu size={22} className={`sm:w-6 sm:h-6 ${isDark ? 'text-white' : 'text-black'}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Shows on tablet and below */}
      {openMenu && (
        <div
          className={`mt-2 sm:mt-3 lg:hidden rounded-2xl shadow-xl px-4 sm:px-6 py-4 sm:py-5 flex flex-col gap-3 sm:gap-4 backdrop-blur-lg animate-fadeIn
          ${isDark 
            ? 'bg-[#1c1c1c]/95 border border-gray-700' 
            : 'bg-white/95 border border-gray-200'}`}
        >
          {portfolioData.navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollToSection(link)}
              className={`py-2 sm:py-2.5 text-sm sm:text-base font-medium text-left cursor-pointer transition-colors hover:opacity-70
              ${isDark ? 'text-white' : 'text-[#2A2A2A]'}`}
            >
              {link}
            </button>
          ))}

          {/* Mobile Resume Button */}
          <button
            className={`flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-full font-medium text-sm sm:text-base w-full sm:w-auto
            transition-transform active:scale-95
            ${isDark ? 'bg-white text-gray-900' : 'bg-[#2A2A2A] text-white'}`}
          >
            Resume <Download size={14} className="sm:w-4 sm:h-4" />
          </button>
        </div>
      )}
    </nav>
  );
}