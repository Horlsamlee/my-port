import React from 'react';
import { ArrowDown } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import myPics from "@/public/image/mypic.png";
import down from "@/public/image/down.svg";
import downli from "@/public/image/downli.svg";
import Image from 'next/image';

export default function Hero({ isDark }) {
  const { personal } = portfolioData;

  const dottedBackground = {
    backgroundImage: `radial-gradient(${isDark ? '#2e2e2e' : '#F1F1F1'} 1.5px, transparent 1px)`,
    backgroundSize: '24px 24px',
  };

  return (
    <main
      id="home"
      className="relative pt-32 pb-10 min-h-[90vh] md:h-screen flex flex-col justify-end items-center"
      style={dottedBackground}
    >
      {/* Background Text */}
      <div className="absolute top-[16%] md:top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 pointer-events-none select-none px-2">
        <h1
          className={`text-[15vw] lg:text-[10vw] xl:text-[215px] font-bold leading-none transition-colors duration-300 ${
            isDark ? 'text-[#FDFDFD]' : 'text-[#2a2a2a]'
          }`}
        >
          {personal.name}
        </h1>
      </div>

      <div className="relative z-10 w-full max-w-7xl px-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-end h-full">
        {/* Left Column - Desktop Layout */}
        <div className="hidden md:flex md:col-span-3 pb-10 lg:pb-18 xl:pb-40 order-2 md:order-1 text-center md:text-left flex-col">
          <div className="space-y-4 max-w-xs mx-auto md:mx-0">
            <p
              className={`text-base sm:text-lg md:text-xl font-medium ${
                isDark ? 'text-white' : 'text-[#0A0A0A]'
              }`}
            >
              Hello, I'm {personal.fullName}. <br />
              {personal.role} • {personal.tagline}
            </p>
          </div>

          {personal.available && (
            <div className={`mt-6 md:mt-16 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-medium shadow-xl ${!isDark ? 'bg-gray-900 text-white' : 'bg-[#FDFDFD] text-[#020202]'}`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Available for new opportunities
            </div>
          )}
        </div>

        {/* Image Column */}
        <div className="md:col-span-6 order-1 md:order-2 flex justify-center relative w-full">
          <div
            className={`absolute bottom-0 w-full bg-linear-to-t ${
              isDark ? 'from-gray-900' : 'from-gray-50'
            } to-transparent z-20`}
          ></div>

          <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl  flex items-end justify-center overflow-hidden pb-14 sm:pb-24">
            <Image
              src={myPics}
              alt="my-pics"
              className="object-cover w-full h-full object-top"
              priority
              style={{
                maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
              }}
            />
          </div>
        </div>

        {/* Right Column - Desktop Layout */}
        <div className="hidden md:flex md:col-span-3 pb-10 order-3 flex-col items-center md:items-end text-center md:text-right">
          <div className="mb-10 lg:mb-20 xl:mb-40 max-w-xs">
            <p
              className={`text-base sm:text-lg md:text-xl font-medium ${
                isDark ? 'text-white' : 'text-[#0A0A0A]'
              }`}
            >
              {personal.secondaryTagline}
            </p>
          </div>

          <div
            className="mt-12 animate-bounce cursor-pointer"
            onClick={() => {
              document.getElementById("about")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            <Image src={isDark ? downli : down} alt="arrow-down" />
          </div>
        </div>

        {/* Mobile Layout - Bottom Content */}
        <div className="md:hidden order-2 w-full space-y-3 pb-6">
          {/* Intro Text */}
          <div className="text-center px-2">
            <p
              className={`text-lg font-medium leading-relaxed ${
                isDark ? 'text-white' : 'text-[#0A0A0A]'
              }`}
            >
              Hello, I'm {personal.fullName}. <br />
              {personal.role}
            </p>
          </div>

          {/* Secondary Tagline */}
          <div className="text-center px-4">
            <p
              className={`text-base font-medium leading-relaxed   ${
                isDark ? 'text-white/90' : 'text-[#0A0A0A]/90'
              }`}
            >
              {personal.secondaryTagline}
            </p>
          </div>

          {/* Available Badge */}
          {personal.available && (
            <div className="flex justify-center">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium shadow-lg ${!isDark ? 'bg-gray-900 text-white' : 'bg-[#FDFDFD] text-[#020202]'}`}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Available for new opportunities
              </div>
            </div>
          )}

          {/* Scroll Down Arrow - Mobile */}
          <div className="flex justify-center pt-2">
            <div
              className="animate-bounce cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
              onClick={() => {
                document.getElementById("about")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              <Image src={isDark ? downli : down} alt="scroll down" className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}