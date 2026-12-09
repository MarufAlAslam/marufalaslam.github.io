import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Maruf Hossain | Web Developer (React, Next.js, TypeScript)",
    description:
      "Portfolio of Maruf Hossain: web developer with experience in React, Next.js, TypeScript, Node.js and API integrations. Based in Dortmund, Germany.",
    ogLocale: "en_US",
  },
  nav: {
    about: "About",
    experience: "Experience",
    skills: "Skills",
    education: "Education",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    switchLabel: "Language",
  },
  hero: {
    badge: "Open to new opportunities",
    greeting: "Hi, I'm",
    name: ["Maruf", "Hossain"],
    roles: [
      "Frontend & Full-Stack Developer",
      "React & Next.js Engineer",
      "E-Commerce Builder",
      "Automation & Robotics Student",
    ],
    intro:
      "I build fast, scalable web applications and the systems behind them, with React, Next.js and TypeScript at the core.",
    ctaPrimary: "Get in touch",
    ctaSecondary: "View experience",
    ring: "WEB DEVELOPER · REACT · NEXT.JS · TYPESCRIPT · ",
    scroll: "Scroll",
    monogram: "MH",
  },
  about: {
    eyebrow: "About",
    title: "About me",
    profile:
      "Web developer with several years of professional experience building and maintaining production web applications. My focus is React, Next.js, JavaScript/TypeScript, Node.js and API integrations. I have experience in e-commerce, scalable application architecture and technical team coordination. Currently an M.Sc. student in Automation and Robotics at TU Dortmund.",
    highlights: [
      { label: "Based in", value: "Dortmund, Germany" },
      { label: "Work authorization", value: "Student employment permit in place" },
      { label: "Focus", value: "React · Next.js · TypeScript" },
    ],
    stats: [
      { value: 4, label: "employers" },
      { value: 3, label: "countries with work or study experience" },
      { value: 3, label: "languages spoken" },
    ],
  },
  experience: {
    eyebrow: "Experience",
    title: "Work experience",
    items: [
      {
        role: "Lead Web Developer",
        company: "Bloxley US Inc.",
        period: "Feb. 2025 – Aug. 2026",
        location: "Remote, USA",
        says: "Shipped apps. Herded humans. Still bolts.",
        bullets: [
          "Developed and maintained web applications with React, Next.js, Node.js, MySQL, MongoDB, JavaScript and Python.",
          "Shaped scalable, high-performance architecture; coordinated and mentored the developer team.",
          "Worked with interdisciplinary teams on user-centred digital solutions.",
        ],
      },
      {
        role: "Software Developer",
        company: "Taskco Digital",
        period: "Aug. 2024 – Mar. 2025",
        location: "Dhaka, Bangladesh",
        says: "Laravel and APIs. Delivered, not dented.",
        bullets: [
          "Developed Laravel front ends, integrated APIs and maintained client and internal websites.",
        ],
      },
      {
        role: "Web Developer",
        company: "Independent Television",
        period: "Dec. 2023 – Apr. 2024",
        location: "Dhaka, Bangladesh",
        says: "Kept the website fresh. Ask my dust bin.",
        bullets: ["Maintained the corporate website and kept digital content up to date."],
      },
      {
        role: "Software Engineer",
        company: "Jadroo E-Commerce Ltd.",
        period: "Apr. 2023 – Nov. 2023",
        location: "Dhaka, Bangladesh",
        says: "Payments? Integrated. Cart? Ka-ching.",
        bullets: [
          "Developed e-commerce websites with front-end and back-end features; integrated payment gateways and third-party APIs.",
        ],
      },
    ],
  },
  skills: {
    eyebrow: "Skills",
    title: "Technical skills",
    categories: [
      { name: "Languages", items: ["JavaScript", "TypeScript", "PHP", "Python", "HTML", "CSS"] },
      { name: "Frontend", items: ["React", "Next.js", "Redux", "Tailwind CSS"] },
      { name: "Backend", items: ["Node.js", "Express.js", "Laravel", "API integration"] },
      { name: "Databases & tools", items: ["MySQL", "MongoDB", "Git", "Docker", "Postman", "Jira"] },
    ],
  },
  education: {
    eyebrow: "Education",
    title: "Education & languages",
    items: [
      {
        degree: "M.Sc. Automation and Robotics",
        school: "TU Dortmund, Dortmund",
        period: "since Oct. 2026",
        current: true,
      },
      {
        degree: "B.Sc. Computer Science",
        school: "Patuakhali Science and Technology University, Bangladesh",
        period: "2017 – 2022",
        detail: "Thesis: fruit and vegetable image recognition with MobileNet and EfficientDet.",
      },
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "Bengali", level: "Native", dots: 6 },
      { name: "English", level: "C1 spoken & reading · B2 writing", dots: 5 },
      { name: "German", level: "A1 (self-assessed)", dots: 1 },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk.",
    text: "Have a role, a project or a question? My inbox is open.",
    email: "marufalaslam@gmail.com",
    copy: "Copy email",
    copied: "Copied!",
    location: "Dortmund, Germany",
    social: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/webdevmaruf" },
      { label: "GitHub", href: "https://github.com/marufalaslam" },
    ],
  },
  loader: {
    welcome: [
      "Welcome! I'm Maruf's robot.",
      "Hehe, that tickles! Click again.",
      "Okay, okay, the site is almost ready!",
    ],
    loading: "Loading",
    skip: "Skip intro",
  },
  robot: {
    experienceMobile: "Due to lack of space I can't go down with you. Don't forget to check everything here, it's important!",
    name: "Maruf",
    hero: {
      working: "Maruf broke his name and went to sleep. I'm fixing it for you.",
      done: "Name fixed, scroll down and I'll guide you.",
    },
    about: { reading: "Read it thoroughly, it's important for your exams.", done: "You finished! Gold star." },
    stats: [
      "Maruf can't jump like me, hehe.",
      "Wobble... but still perfectly balanced!",
      "Hop, hop, hop. Okay, I'm tired now.",
    ],
    languages: "Walking upside-down? Gravity is optional.",
    education: "Studying is hard. See? I'm still studying...",
    skills: { verified: "Verified:", done: "All skills verified by me. I don't make mistakes." },
    contact: "Click the email now. I dare you.",
    thanks: "You scrolled all the way. Back to top?",
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Built with Next.js & motion",
    backToTop: "Back to top",
  },
};
