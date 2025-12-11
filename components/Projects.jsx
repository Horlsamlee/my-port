import React from 'react';
import { ExternalLink } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import Image from 'next/image';

// Projects Data Structure


export default function Projects({isDark}) {
    const {projects} = portfolioData;
  return (
    <div id="projects" className={`min-h-screen p-8 md:p-16 ${isDark ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
         <div className="inline-flex flex-col items-start">
        <h2 className={`text-[24px] sm:text-3xl md:text-[32px] font-bold`}>
         PROJECTS
        </h2>
         <span className="h-[3px] w-full bg-linear-to-r from-[#2A2A2A] to-[#F4F4F4]"></span>
        </div>
        
        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-7 md:gap-8 mt-10 md:mt-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`group rounded-[20px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 px-5 py-6 ${isDark ? 'bg-[#171717]' : 'bg-[#F8F8F8]'}`}
            >
              {/* Project Image */}
              <div className="relative aspect-[4/3] overflow-hidden  rounded-[14px]">
                <Image
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>
              
              {/* Project Info */}
              <div className="py-8">
                <h3 className={`text-xl md:text-2xl font-bold mb-4 
                    ${isDark ? 'text-[#FDFDFD]' : 'text-[#2A2A2A]'}`}>
                  {project.title}
                </h3>
                
                <div className="flex flex-wrap gap-2  items-center justify-between">
                  {/* Tags */}
                  <div className="flex gap-3">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className={`px-4
                             py-1.5  text-sm rounded-lg ${isDark ? 
                         'text-[#FDFDFD] bg-[#252525]' : 'text-[#2A2A2A] bg-[#EEEEEE]'}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* External Link Button */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-xl flex items-center justify-center   transition-colors duration-300 group/link 
                        ${isDark ? 
                         'text-white bg-[#2A2A2A] hover:bg-white hover:text-[#2A2A2A]' : 'text-[#000000] bg-[#FDFDFD] shadow-xl hover:bg-[#2A2A2A] hover:text-white'}`}
                    aria-label={`View ${project.title}`}
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}