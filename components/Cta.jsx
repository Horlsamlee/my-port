import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function CallToAction({ isDark = false }) {
  const { cta } = portfolioData;
  
  // Get the correct background image based on theme
  const backgroundImage = isDark ? cta.backgroundImage.dark : cta.backgroundImage.light;

  return (
    <div className={`relative md:min-h-screen  flex items-start justify-center overflow-hidden py-24 md:py-32`}>
      {/* Background Image/Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-20 md:opacity-100"
        style={{
          backgroundImage: `url(${backgroundImage.src || backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        //   opacity: isDark ? 0.15 : 0.08
        }}
      >
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 py-10 md:py-20 text-center">
        {/* Heading */}
        <h2 className={`text-3xl sm:text-4xl md:text-5xl  font-bold mb-5 sm:mb-6 lg:whitespace-nowrap ${
          isDark ? 'text-white' : 'text-black'
        }`}>
          {cta.heading}
        </h2>
        
        {/* Description */}
        <p className={`text-base sm:text-lg md:text-xl mb-4 sm:mb-7 md:mb-10 max-w-3xl mx-auto md:leading-relaxed ${
          isDark ? 'text-white' : 'text-black'
        }`}>
          {cta.description}
        </p>
        
        {/* CTA Button */}
        <a
          href={cta.buttonLink}
          className={`inline-flex items-center gap-2 px-7 md:px-8 py-3 md:py-4 rounded-full text-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl group ${
            isDark 
              ? 'bg-white text-black hover:bg-gray-100' 
              : 'bg-[#2A2A2A] text-white hover:bg-gray-800'
          }`}
        >
          {cta.buttonText}
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
        </a>
      </div>
         <div className={`absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t z-5 ${
        isDark ? 'from-black' : 'from-white'
      } to-transparent`}></div>
    </div>
  );
}