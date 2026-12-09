import type { Dictionary } from "./types";

export const de: Dictionary = {
  meta: {
    title: "Maruf Hossain | Webentwickler (React, Next.js, TypeScript)",
    description:
      "Portfolio von Maruf Hossain: Webentwickler mit Erfahrung in React, Next.js, TypeScript, Node.js und API-Integrationen. Wohnhaft in Dortmund.",
    ogLocale: "de_DE",
  },
  nav: {
    about: "Über mich",
    experience: "Erfahrung",
    skills: "Kenntnisse",
    education: "Ausbildung",
    contact: "Kontakt",
    menu: "Menü",
    close: "Schließen",
    switchLabel: "Sprache",
  },
  hero: {
    badge: "Offen für neue Chancen",
    greeting: "Hallo, ich bin",
    name: ["Maruf", "Hossain"],
    roles: [
      "Frontend- & Full-Stack-Entwickler",
      "React- & Next.js-Entwickler",
      "E-Commerce-Entwickler",
      "Masterstudent Automation & Robotik",
    ],
    intro:
      "Ich entwickle schnelle, skalierbare Webanwendungen und die Systeme dahinter, mit React, Next.js und TypeScript im Mittelpunkt.",
    ctaPrimary: "Kontakt aufnehmen",
    ctaSecondary: "Berufserfahrung ansehen",
    ring: "WEBENTWICKLER · REACT · NEXT.JS · TYPESCRIPT · ",
    scroll: "Scrollen",
    monogram: "MH",
  },
  about: {
    eyebrow: "Profil",
    title: "Über mich",
    profile:
      "Webentwickler mit mehrjähriger Berufserfahrung in der Entwicklung und Wartung produktiver Webanwendungen. Schwerpunkte sind React, Next.js, JavaScript/TypeScript, Node.js und API-Integrationen. Erfahrung mit E-Commerce, skalierbarer Anwendungsarchitektur sowie technischer Teamkoordination. Derzeit Masterstudent der Automation und Robotik an der TU Dortmund.",
    highlights: [
      { label: "Standort", value: "Dortmund, Deutschland" },
      { label: "Arbeitserlaubnis", value: "Für studentische Beschäftigung vorhanden" },
      { label: "Schwerpunkt", value: "React · Next.js · TypeScript" },
    ],
    stats: [
      { value: 4, label: "Arbeitgeber" },
      { value: 3, label: "Länder mit Arbeits- oder Studienerfahrung" },
      { value: 3, label: "Sprachen" },
    ],
  },
  experience: {
    eyebrow: "Erfahrung",
    title: "Berufserfahrung",
    items: [
      {
        role: "Lead Web Developer",
        company: "Bloxley US Inc.",
        period: "Feb. 2025 – Aug. 2026",
        location: "Remote, USA",
        says: "Apps gebaut. Menschen geführt. Immer noch Schrauben.",
        bullets: [
          "Webanwendungen mit React, Next.js, Node.js, MySQL, MongoDB, JavaScript und Python entwickelt und gewartet.",
          "Architektur und skalierbare, performante Lösungen mitgestaltet; Entwicklerteam koordiniert und begleitet.",
          "Mit interdisziplinären Teams an nutzerorientierten digitalen Lösungen gearbeitet.",
        ],
      },
      {
        role: "Software Developer",
        company: "Taskco Digital",
        period: "Aug. 2024 – März 2025",
        location: "Dhaka, Bangladesch",
        says: "Laravel & APIs. Geliefert, nicht verbeult.",
        bullets: [
          "Laravel-Frontends entwickelt, APIs integriert und Kunden- sowie interne Websites gewartet.",
        ],
      },
      {
        role: "Web Developer",
        company: "Independent Television",
        period: "Dez. 2023 – Apr. 2024",
        location: "Dhaka, Bangladesch",
        says: "Website frisch gehalten. Frag meinen Staubsauger.",
        bullets: ["Unternehmenswebsite betreut und digitale Inhalte aktualisiert."],
      },
      {
        role: "Software Engineer",
        company: "Jadroo E-Commerce Ltd.",
        period: "Apr. 2023 – Nov. 2023",
        location: "Dhaka, Bangladesch",
        says: "Zahlungen? Drin. Warenkorb? Kling!",
        bullets: [
          "E-Commerce-Websites mit Frontend- und Backend-Funktionen entwickelt sowie Zahlungs-Gateways und Drittanbieter-APIs integriert.",
        ],
      },
    ],
  },
  skills: {
    eyebrow: "Kenntnisse",
    title: "Technische Kenntnisse",
    categories: [
      { name: "Programmiersprachen", items: ["JavaScript", "TypeScript", "PHP", "Python", "HTML", "CSS"] },
      { name: "Frontend", items: ["React", "Next.js", "Redux", "Tailwind CSS"] },
      { name: "Backend", items: ["Node.js", "Express.js", "Laravel", "API-Integration"] },
      { name: "Datenbanken & Tools", items: ["MySQL", "MongoDB", "Git", "Docker", "Postman", "Jira"] },
    ],
  },
  education: {
    eyebrow: "Ausbildung",
    title: "Ausbildung & Sprachen",
    items: [
      {
        degree: "M.Sc. Automation und Robotik",
        school: "TU Dortmund, Dortmund",
        period: "seit Okt. 2026",
        current: true,
      },
      {
        degree: "B.Sc. Computer Science",
        school: "Patuakhali Science and Technology University, Bangladesch",
        period: "2017 – 2022",
        detail: "Abschlussarbeit: Bilderkennung für Obst und Gemüse mit MobileNet und EfficientDet.",
      },
    ],
    languagesTitle: "Sprachen",
    languages: [
      { name: "Bengalisch", level: "Muttersprache", dots: 6 },
      { name: "Englisch", level: "C1 mündlich & Lesen · B2 schriftlich", dots: 5 },
      { name: "Deutsch", level: "A1 (Selbsteinschätzung)", dots: 1 },
    ],
  },
  contact: {
    eyebrow: "Kontakt",
    title: "Lassen Sie uns sprechen.",
    text: "Sie haben eine Stelle, ein Projekt oder eine Frage? Schreiben Sie mir.",
    email: "marufalaslam@gmail.com",
    copy: "E-Mail kopieren",
    copied: "Kopiert!",
    location: "Dortmund, Deutschland",
    social: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/webdevmaruf" },
      { label: "GitHub", href: "https://github.com/marufalaslam" },
    ],
  },
  loader: {
    welcome: [
      "Willkommen! Ich bin Marufs Roboter.",
      "Hihi, das kitzelt! Klicken Sie nochmal.",
      "Okay, okay, die Seite ist fast fertig!",
    ],
    loading: "Lädt",
    skip: "Überspringen",
  },
  robot: {
    experienceMobile: "Wegen Platzmangel kann ich nicht mit Ihnen nach unten. Schauen Sie hier unbedingt alles an, es ist wichtig!",
    name: "Maruf",
    hero: {
      working: "Maruf hat seinen Namen kaputt gemacht und ist eingeschlafen. Ich repariere ihn für Sie.",
      done: "Name repariert. Scrollen Sie nach unten, ich führe Sie.",
    },
    about: { reading: "Lesen Sie es gründlich, das ist wichtig für Ihre Prüfungen.", done: "Fertig gelesen! Goldener Stern." },
    stats: [
      "Maruf kann nicht springen wie ich, hehe.",
      "Wackelig... aber immer noch im Gleichgewicht!",
      "Hopp, hopp, hopp. Jetzt bin ich müde.",
    ],
    languages: "Kopfüber laufen? Schwerkraft ist optional.",
    education: "Lernen ist schwer. Sehen Sie? Ich lerne immer noch...",
    skills: { verified: "Geprüft:", done: "Alle Kenntnisse von mir geprüft. Ich mache keine Fehler." },
    contact: "Klicken Sie jetzt auf die E-Mail. Trauen Sie sich!",
    thanks: "Ganz nach unten gescrollt. Zurück nach oben?",
  },
  footer: {
    rights: "Alle Rechte vorbehalten.",
    builtWith: "Gebaut mit Next.js & motion",
    backToTop: "Nach oben",
  },
};
