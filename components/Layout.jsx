'use client';
import React from 'react';
import Navbar from './Navbar';
import { portfolioData } from '../data/portfolio';
import { Github, Linkedin, Mail, Twitter, TwitterIcon, X, XIcon } from 'lucide-react';
import Link from 'next/link';

export default function Layout({ children, isDark, toggleTheme, activePage, setActivePage }) {
 const {socials} = portfolioData;
  return (
    <div className={`min-h-screen w-full relative transition-colors duration-500 ${isDark ? 'bg-[#000000] text-white' : 'bg-white text-gray-900'} font-sans overflow-x-hidden`}>
      <Navbar isDark={isDark} toggleTheme={toggleTheme} activePage={activePage} setActivePage={setActivePage} />
      {children}
  <div className={`${isDark ? 'bg-black border-[#262626]' : 'bg-[#FDFDFD] border-[#AFADAD]'} py-8 md:py-10 px-8 md:px-16 border-t`}>
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-6">
    
    {/* Left Side */}
    <p className="text-base md:text-lg font-normal text-center md:text-start">
      © 2025, Abdulsalam Olonade (Horlsam)
    </p>

    {/* Right Side */}
    <div className="flex items-center gap-4 justify-center md:justify-end">
      {socials.map((social, index) => (
        <Link key={index} href={social.href}>
          <social.icon
            className={`w-6 h-6 ${isDark ? 'text-[#FDFDFD]' : 'text-[#2A2A2A]'}`}
          />
        </Link>
      ))}
    </div>

  </div>
</div>
    </div>
  );
}