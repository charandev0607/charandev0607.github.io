// Site-wide copy and links, ported verbatim from the legacy page (v1-legacy).
// Copy rewrites are scheduled for Phase 2.

export interface ExternalLink {
  label: string;
  href: string;
}

export const site = {
  name: 'Charan Dev S',
  title: 'Charan Dev S | Game Developer',
  description:
    'Charan Dev S, Unreal Engine 5 game developer (C++ & Blueprints). Portfolio of games and projects.',
  url: 'https://charandev0607.github.io',
  ogImage: '/images/vn_night.jpg',
  ogImageAlt: 'Virudhunagar 2089: player at the temple junction at night',
  email: 'charandevsubramanian@gmail.com',
  resume: '/RESUME.pdf',
  github: 'https://github.com/charandev0607',
  itch: 'https://charan-dev0607.itch.io/',
  linkedin: 'https://www.linkedin.com/in/charandevs',
} as const;

export const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Other Work', href: '#other' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const hero = {
  tag: 'Unreal Engine 5 · C++ · Blueprints',
  greeting: "Hi, I'm",
  role: 'Game Developer',
  intro:
    'Computer Science student at PSG College of Technology. I build games in Unreal Engine 5 with C++ and Blueprints: shooters, puzzle dungeons, a mobile horror game, and a playable 3D recreation of my hometown, Virudhunagar.',
  stats: [
    { value: '8', label: 'Featured projects' },
    { value: 'UE 5.5 – 5.7', label: 'Engine versions' },
    { value: 'C++ · C# · BP', label: 'Gameplay programming' },
  ],
} as const;

export const skills = [
  {
    title: 'Game Engines',
    body: 'Unreal Engine 5 (C++ & Blueprints), Unity 6. Level design, lighting, materials, Niagara, packaging for PC and Android.',
  },
  {
    title: 'Gameplay Systems',
    body: 'Enhanced Input, Game AI (Behavior Trees, StateTree, EQS), Animation Blueprints, physics & collision, UI/HUD.',
  },
  { title: 'Languages', body: 'C++, C#, C, Python, Java, SQL, MATLAB.' },
  { title: 'Tools', body: 'Visual Studio, VS Code, Git & GitHub, FFmpeg, CapCut (video editing).' },
] as const;

export const education = [
  {
    title: 'B.E. Computer Science & Engineering',
    detail: 'PSG College of Technology · CGPA 7.29 · 2028 (expected)',
  },
  { title: 'Class XII', detail: 'Suguna PIP School · 88.4% · 2024' },
  { title: 'Class X', detail: 'Suguna PIP School · 88.6% · 2022' },
] as const;
