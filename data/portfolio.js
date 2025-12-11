import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { Code, Database, Layers } from 'lucide-react';
import wealth from "@/public/image/wealth.png"
import recaply from "@/public/image/recaply.png"
import resume from "@/public/image/resume.png"
import vault from "@/public/image/vault.png"
import smallPics from "@/public/image/myPicssmall.png"
import ctadark from "@/public/image/ctadark.png"
import ctalight from "@/public/image/ctalight.png"
export const portfolioData = {
  personal: {
    name: "Abdulsalam",
    fullName: "Abdulsalam Olonade",
    role: "Full-Stack Developer",
    tagline: "Building Fast, Scalable & Clean Digital Experiences",
    secondaryTagline: "Crafting Digital Experiences from Design to Deployment",
    available: true,
    location: "Lagos, Nigeria",
    email: "hello@horlsam.com",
      bio: [
      "I'm a Full-Stack Developer passionate about building fast, scalable and user-focused digital products.",
      "I specialize in building full-stack web applications using React, Next.js, Php, and Java.",
      "My work focuses on clean code, performance, and seamless user experience.",
      "I blend frontend precision with backend architecture, turning ideas into fully functional products."
    ],
        stats: {
      experience: "4+",
      experienceLabel: "Years Experience",
      projects: "20+",
      projectsLabel: "Projects Completed"
    },
    profileImage: smallPics, // Add your image URL here
    skills: {
    frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    backend: ["PHP", "Java", "C#", "Python"],
    databases: ["PostgreSQL", "MySQL", "MongoDB", "Firebird"],
    tools: ["Git", "Docker", "Postman", "AWS"]
  },
  },
  
  socials: [
    { icon: Github, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Mail, href: "mailto:hello@horlsam.com" }
  ],
  navLinks: ["Home", "About", "Services", "Projects", "Contact"],
  projects: [
    { title: "E-Commerce Dashboard", category: "React / Node.js", description: "A complete analytical dashboard for online stores." },
    { title: "Fintech Mobile App", category: "React Native", description: "Secure banking application with biometric authentication." },
    { title: "AI Image Generator", category: "Next.js / OpenAI", description: "SaaS platform for generating marketing assets." },
  ],
  services: [
  {
    id: 1,
    icon: Code,
    title: "Frontend Development",
    description: "Building responsive, performant web applications using modern frameworks and best practices. I transform designs into pixel-perfect, interactive experiences that work seamlessly across all devices and browsers."
  },
  {
    id: 2,
    icon: Database,
    title: "Backend Development",
    description: "Developing robust server-side solutions with clean, scalable architecture. I create efficient RESTful APIs, manage databases, implement authentication, and ensure your application's foundation is secure and performant."
  },
  {
    id: 3,
    icon: Layers,
    title: "UI/UX Design",
    description: "Creating intuitive, user-centered designs that blend aesthetics with functionality. From wireframes to high-fidelity prototypes, I ensure every pixel serves a purpose and delights users."
  }
],
projects: [
  {
    id: 1,
    title: "Wealth Flow - Personal Finance App",
    image: wealth,
    tags: ["Design", "Development"],
    link: "#"
  },
  {
    id: 2,
    title: "Recaply - AI Meeting Summaries",
    image: recaply,
    tags: ["Design", "Development"],
    link: "#"
  },
  {
    id: 3,
    title: "Resume Builder - Build Your CV Effortlessly",
    image: resume,
    tags: ["Design", "Development"],
    link: "#"
  },
  {
    id: 4,
    title: "Vault Verse - Web3 Landing Page",
    image: vault,
    tags: ["Design", "Development"],
    link: "#"
  }
],
 cta: {
    heading: "Ready to Bring Your Project to Life?",
    description: "I'm currently available for freelance work and full-time opportunities. Let's discuss how I can help transform your ideas into exceptional digital experiences.",
    buttonText: "Get In Touch",
    buttonLink: "#contact",
    backgroundImage: {
      light: ctalight,  // Your light mode pattern
      dark: ctadark,    // Your dark mode pattern
    },
    theme: "light" // Default theme
  },
  contactData: {
    heading: "Let's Start a Conversation",
    description: "Have a project in mind or want to discuss opportunities? Feel free to reach out through any of the channels below.",
    email: "Use the form →",
    location: "Famagusta, Cyprus"
  }

};