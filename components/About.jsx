// import React from 'react';

import { portfolioData } from "@/data/portfolio";
import three from "@/public/image/3d.png"
import Image from "next/image";


export default function About({ isDark }) {
    const { personal } = portfolioData;
  return (
    <div className={`min-h-screen p-8 md:p-16 ${isDark ? 'bg-black' : 'bg-white'}`} id="about">
      {/* About Me Section */}
      <div className="max-w-7xl mx-auto mb-20">
        <div className="inline-flex flex-col items-start">
        <h1 className={`text-[24px] sm:text-3xl md:text-[32px] font-bold`}>
          ABOUT ME
        </h1>
         <span className="h-[3px] w-full bg-linear-to-r from-[#2A2A2A] to-[#F4F4F4]"></span>
        </div>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start mt-10 md:mt-12">
          {/* Profile Image */}
          <div className="flex justify-center md:justify-start">
            <div className="w-full max-w-md bg-linear-to-br from-gray-600 to-gray-800 rounded-3xl overflow-hidden  flex items-center justify-center">
              {personal.profileImage ? (
                <Image 
                  src={personal.profileImage} 
                  alt={personal.fullName}
                  className="w-full h-full object-cover grayscale-100 hover:grayscale-0"
                />
              ) : (
                <div className="text-gray-400 text-center p-8">
                  <div className="text-6xl mb-4">👤</div>
                  <p className="text-sm">Professional Photo</p>
                </div>
              )}
            </div>
          </div>
          
          {/* About Text */}
          <div className="space-y-5 md:space-y-6">
            {personal.bio.map((paragraph, index) => (
              <p key={index} className="text-base sm:text-lg leading-relaxed">
                {index === 0 ? (
                  <>
                    I'm <strong>{personal.fullName}</strong>, {paragraph.split(personal.fullName + ', ')[1] || paragraph}
                  </>
                ) : (
                  paragraph
                )}
              </p>
            ))}
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 md:gap-8 pt-4 md:pt-8">
              <div>
                <div className="text-4xl sm:text-[40px] md:text-5xl font-bold mb-2">{personal.stats.experience}</div>
                <div className={`whitespace-nowrap
                ${isDark ? "text-[#BDBDBD]" : "text-[#3E3E3E]"}`}>{personal.stats.experienceLabel}</div> 
              </div>
              <div>
                <div className="text-4xl sm:text-[40px] md:text-5xl font-bold mb-2">{personal.stats.projects}</div>
                <div className={`whitespace-nowrap
                ${isDark ? "text-[#BDBDBD]" : "text-[#3E3E3E]"}`}>{personal.stats.projectsLabel}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Skills Section */}
      <div className="max-w-7xl mx-auto">
        <div className="inline-flex flex-col items-start">
        <h2 className={`text-[24px] sm:text-3xl md:text-[32px] font-bold`}>
          SKILLS
        </h2>
                <span className="h-[3px] w-full bg-linear-to-r from-[#2A2A2A] to-[#F4F4F4]"></span>
                </div>
                
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mt-10 md:mt-12">
          {/* Skills List */}
          <div className="space-y-8">
            {Object.entries(personal.skills).map(([category, skills]) => (
              <div key={category}>
                <h3 className="text-xl font-semibold mb-4 capitalize">{category}</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-6 py-2 border-2 border-gray-300 rounded-full hover:border-[#2a2a2a] transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                    
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Image src={three} alt="threed"/>
          {/* 3D Illustration */}
          {/* <div className="flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-square">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-4/5 h-4/5 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl shadow-2xl transform rotate-6 hover:rotate-3 transition-transform duration-500">
               
                  <div className="absolute inset-0 p-8 font-mono text-gray-600">
                    <div className="text-4xl mb-4">{'{ }'}</div>
                    <div className="text-2xl mb-2">{'</>'}</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex gap-2">
                        <div className="w-12 h-1 bg-gray-400 rounded"></div>
                        <div className="w-20 h-1 bg-gray-400 rounded"></div>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-16 h-1 bg-gray-400 rounded"></div>
                        <div className="w-12 h-1 bg-gray-400 rounded"></div>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-8 h-1 bg-gray-400 rounded"></div>
                        <div className="w-24 h-1 bg-gray-400 rounded"></div>
                      </div>
                    </div>
                  </div>
                  
              
                  <div className="absolute top-4 right-4 w-8 h-8 border-2 border-gray-500 rounded"></div>
                  <div className="absolute bottom-8 left-8 w-6 h-6 border-2 border-gray-500 rounded"></div>
                  <div className="absolute top-1/2 right-8 w-4 h-4 bg-gray-500 rounded-full"></div>
                </div>
              </div>
              
          
              <div className="absolute top-0 right-0 w-12 h-12 border-2 border-gray-400 rounded animate-bounce" style={{animationDuration: '3s'}}></div>
              <div className="absolute bottom-12 left-0 w-8 h-8 border-2 border-gray-400 rounded-lg animate-bounce" style={{animationDuration: '4s', animationDelay: '1s'}}></div>
              <div className="absolute top-1/3 right-12 w-6 h-6 bg-gray-400 rounded-full animate-bounce" style={{animationDuration: '3.5s', animationDelay: '0.5s'}}></div>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}