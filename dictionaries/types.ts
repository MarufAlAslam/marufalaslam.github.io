export type Dictionary = {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  nav: {
    about: string;
    experience: string;
    skills: string;
    education: string;
    contact: string;
    menu: string;
    close: string;
    switchLabel: string;
  };
  hero: {
    badge: string;
    greeting: string;
    name: [string, string];
    roles: string[];
    intro: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ring: string;
    scroll: string;
    monogram: string;
  };
  about: {
    eyebrow: string;
    title: string;
    profile: string;
    highlights: { label: string; value: string }[];
    stats: { value: number; label: string }[];
  };
  experience: {
    eyebrow: string;
    title: string;
    items: {
      role: string;
      company: string;
      period: string;
      location: string;
      says: string;
      bullets: string[];
    }[];
  };
  skills: {
    eyebrow: string;
    title: string;
    categories: { name: string; items: string[] }[];
  };
  education: {
    eyebrow: string;
    title: string;
    items: {
      degree: string;
      school: string;
      period: string;
      detail?: string;
      current?: boolean;
    }[];
    languagesTitle: string;
    languages: { name: string; level: string; dots: number }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    email: string;
    copy: string;
    copied: string;
    location: string;
    social: { label: string; href: string }[];
  };
  loader: {
    welcome: [string, string, string];
    loading: string;
    skip: string;
  };
  robot: {
    experienceMobile: string;
    name: string;
    hero: { working: string; done: string };
    about: { reading: string; done: string };
    stats: string[];
    languages: string;
    education: string;
    skills: { verified: string; done: string };
    contact: string;
    thanks: string;
  };
  footer: {
    rights: string;
    builtWith: string;
    backToTop: string;
  };
};
