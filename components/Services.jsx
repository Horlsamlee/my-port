import React from 'react';
import { Code, Database, Layers } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';



export default function Services({ isDark }) {
    const {services} = portfolioData;
  return (
    <div id="services" 
    className={`p-8 md:p-16 ${isDark ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
         <div className="inline-flex flex-col items-start">
        <h2 className={`text-[24px] sm:text-3xl md:text-[32px] font-bold`}>
          SERVICES
        </h2>
         <span className="h-[3px] w-full bg-linear-to-r from-[#2A2A2A] to-[#F4F4F4]"></span>
        </div>
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-10 md:mt-12">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className={`${isDark ?"bg-black border-[0.75px] border-[#262626]" : "bg-white border-[0.75px] border-[#E3E1E1]"} 
                rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border`}
              >
                {/* Icon */}
                <div className={`
                ${isDark ? "bg-[#383838]" : "bg-[#F5F5F5]"} w-[50px] h-[50px] flex items-center justify-center mb-6 rounded-full`}>
                  <IconComponent className={`
                ${isDark ? "text-white" : "text-[#2A2A2A]"} w-6 h-6 `} strokeWidth={2} />
                </div>
                
                {/* Title */}
                <h3 className={`
                ${isDark ? "text-white" : "text-[#2A2A2A]"} text-xl md:text-2xl font-bold mb-4
                 `}>
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className={`
                ${isDark ? "text-white" : "text-[#2A2A2A]"}text-gray-600 leading-relaxed text-sm md:text-base`}>
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}