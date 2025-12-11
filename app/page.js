'use client';
import About from "@/components/About";
import Contact from "@/components/Contact";
import CallToAction from "@/components/Cta";
import Hero from "@/components/Hero";
import Layout from "@/components/Layout";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [isDark, setIsDark] = useState(false);
  const [activePage, setActivePage] = useState('Home');
   useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  return (
    <Layout isDark={isDark} 
      toggleTheme={() => setIsDark(!isDark)} >
       <Hero isDark={isDark}/>
        <About isDark={isDark} />
        <Services isDark={isDark}/>
        <Projects isDark={isDark}/>
        <CallToAction isDark={isDark}/>
        <Contact isDark={isDark} />
    </Layout>

  );
}
