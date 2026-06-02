/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PortfolioData } from './types';
import aboutPortrait from './assets/post.jpg';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  accentColor: 'violet',
  themeMode: 'dark',
  hero: {
    name: 'Umubyeyi Sylvie',
    roles: [
      'Senior Full-Stack Engineer',
      'UI/UX Product Designer',
      'Website Developer & Consultant',
      ' ',
      'Open-Source Enthusiast',
    ],
    tagline: 'Bridging the gap between robust scale automation and beautiful, human-centric design. Crafting high-performance digital architectures with a refined minimalist touch.',
    ctaText: 'View Selected Work',
    secondaryCtaText: 'Let\'s Discuss Project',
  },
  about: {
    bio: 'I am a passionate, detail-oriented software engineer and UI/UX designer with 8+ years of professional industry experience. I specialize in building highly responsive, performant, and elegant web solutions. By combining technical excellence in backend systems (Node, Go, SQL) with precise artistic craft in frontend execution (React, Tailwind, Motion), I help tech startups and enterprises translate high-level vision into scalable, polished products.',
    portrait: aboutPortrait,
    facts: [
      { label: 'Location', value: 'Huye, CA (Open to Remote)' },
      { label: 'Experience', value: '5+ Years' },
      { label: 'Completed Projects', value: '12+ Successful Deliveries' },
      { label: 'Open Source', value: '10+ Created Packages' },
    ],
    resumeUrl: '#',
  },
  experience: [
    {
      id: 'exp-1',
      role: 'Lead Architect & Senior Engineer',
      company: 'Nova Technologies',
      location: 'Muhima, Kigali-Nyarugenge(Remote,Hybrid)',
      duration: '2023 - Present',
      description: 'Oversee technical architecture and system design for enterprise Web applications, handling client-side engagement and driving visual and API overhaul.',
      highlights: [
        'Redesigned core SaaS product with React and Vite, reducing lighthouse load-time from 5.4s to 1.1s.',
        'Migrated monolithic services into a unified microservices system, serving over 2M monthly active users.',
        'Mentored 12+ developers across two engineering cycles and standardizing tailwind-component designs.',
      ],
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Vite', 'GraphQL'],
    },
    {
      id: 'exp-2',
      role: 'Full-Stack Developer & UI Designer',
      company: 'Nova Technologies',
      location: 'Muhima, Kigali-Nyarugenge,  (On-site)',
      duration: ' May - August 2022',
      description: 'Crafted bespoke digital systems and customized interactive platforms for VC-backed early stage startups.',
      highlights: [
        'Led UI/UX prototyping phases and translated structural design layouts into performant React interfaces.',
        'Integrated multi-channel payment flows, analytics platforms, and web sockets for secure collaborative workspaces.',
        'Built dynamic content distribution systems using state-of-the-art key-value caches and serverless functions.',
      ],
      skills: ['Next.js', 'Tailwind CSS', 'MongoDB', 'Redis', 'Figma', 'motion', 'RESTful APIs'],
    },
    {
      id: 'exp-3',
      role: 'Frontend Systems Engineer',
      company: 'Nova Technologies .',
      location: 'Muhima, Kigali-Nyarugenge,  (On-site)',
      duration: ' May - Jully 2026',
      description: 'Authored core components, built out modular design patterns, and managed responsive layouts for complex digital applications.',
      highlights: [
        'Collaborated directly with product teams to build reusable interface libraries utilized across 4 global offices.',
        'Optimized client-side rendering bottlenecks and asset delivery processes, slicing data loads by 40%.',
        'Built full accessibility compliance (WCAG AA standards) into the primary digital commerce checkouts.',
      ],
      skills: ['React', 'JavaScript', 'HTML5/CSS3', 'Git', 'Webpack', 'Sass', 'Sentry'],
    },
  ],
  skills: [
    {
      id: 'skg-1',
      category: 'Frontend & UI Craft',
      items: [
        { name: 'React / Next.js', level: 96 },
        { name: 'TypeScript', level: 94 },
        { name: 'Tailwind CSS', level: 98 },
        { name: 'Animation (motion)', level: 88 },
        { name: 'UI/UX Visual Design', level: 90 },
      ],
    },
    {
      id: 'skg-2',
      category: 'Backend, Scale & Databases',
      items: [
        { name: 'Node.js & Express', level: 92 },
        { name: 'Go / Python', level: 78 },
        { name: 'SQL (PostgreSQL)', level: 85 },
        { name: 'NoSQL (MongoDB/Redis)', level: 82 },
        { name: 'GraphQL / REST APIs', level: 95 },
      ],
    },
    {
      id: 'skg-3',
      category: 'Infrastructure & Tooling',
      items: [
        { name: 'Git & Agile CI/CD', level: 94 },
        { name: 'Cloud Deployments (GCP, AWS)', level: 84 },
        { name: 'Docker Containers', level: 80 },
        { name: 'Bundlers (Vite, Esbuild)', level: 89 },
        { name: 'Testing (Jest, Playwright)', level: 86 },
      ],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Business Analytics Dashboard',
      description: 'A premium, real-time analytics suite enabling enterprises to visualize financial metrics, user retention logs, and sales workflows in a high-density, performant layout.',
      category: 'SaaS Platforms',
      tags: ['React', 'TypeScript', 'SaaS', 'Tailwind CSS', 'Recharts'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      links: {
        live: 'https://example.com/apex-demo',
        github: 'https://github.com/example/apex-analytics',
      },
      features: [
        'High-density dashboards rendering real-time streaming transactional databases.',
        'Interactive customizable dashboard grid enabling custom metric widgets.',
        'Dynamic full color accent theme customization.',
        'Export formats support including PDF, SVG, and CSV spreadsheet generations.',
      ],
      techDetails: 'Fully optimized SPA leveraging memoized hooks and windowed canvas layers for rendering massive datasets without performance lag.',
    },
    
    {
      id: 'proj-2',
      title: 'Solstice Minimal Commerce',
      description: 'An elegant, fluid web visual commerce storefront engineered for luxury apparel, built with deep focus on spatial typography, smooth slide transitions, and quick payment processing.',
      category: 'E-Commerce',
      tags: ['Next.js', 'Tailwind CSS', 'motion', 'Stripe SDK', 'Sanity CMS'],
      image: 'https://picsum.photos/seed/solstice/800/600',
      links: {
        live: 'https://example.com/solstice',
        github: 'https://github.com/example/solstice-commerce',
      },
      features: [
        'Fluid layout transitioning matching high-end design standards.',
        'Instantaneous global shopping cart syncing and multi-currency exchange checks.',
        'Optimized responsive image matrices serving webp/avif dynamic sizes.',
      ],
      techDetails: 'Optimized static generation coupled with lazy incremental rehydration, delivering near-instant loading and 100/100 Lighthouse performance metrics.',
    },
    {
      id: 'proj-3',
      title: 'Visual Note Board',
      description: 'A real-time whiteboard canvas system designed to organize thoughts, draw flows, write markdown card stacks, and group tasks interactively.',
      category: 'Interactive Tools',
      tags: ['React', 'motion', 'HTML5 Canvas', 'LocalForage', 'Tailwind'],
      image: 'https://picsum.photos/seed/zephyr/800/600',
      links: {
        live: 'https://example.com/zephyr-demo',
        github: 'https://github.com/example/zephyr-board',
      },
      features: [
        'Unlimited zoom and panning canvas with flawless physics calculations.',
        'Hierarchical tags and fully content-indexable search arrays.',
        'Immediate local recovery backup ensuring no typed keystroke gets lost.',
      ],
      techDetails: 'Draw elements and shapes are translated into flat spatial matrices and managed using unified React state paired with dynamic Canvas callbacks.',
    },
  ],
  services: [
    {
      id: 'srv-1',
      title: 'Full-Stack Web Development',
      description: 'End-to-end craft of high-performance web applications tailored to your business rules. From robust database schema declarations to elegant frontend transitions.',
      icon: 'Code',
      pricing: 'Starting at $5,000',
      features: [
        'Modern React & Next.js architectures',
        'State-of-the-art TypeScript security integration',
        'Comprehensive database setups & indexing',
        'Secure API & Webhook orchestrations',
      ],
    },
    {
      id: 'srv-2',
      title: 'UI/UX Interface & Design Systems',
      description: 'Converting abstract ideas into precise wireframes, custom prototypes, and highly systemized, responsive design assets styled directly in clean, maintainable Tailwind components.',
      icon: 'Palette',
      pricing: 'Starting at $3,500',
      features: [
        'Functional interactive wireframings',
        'Custom Tailwind layout libraries and tokens',
        'Micro-interactions and motion choreographies',
        'Accessible color grids (WCAG compliance)',
      ],
    },
    {
      id: 'srv-3',
      title: 'Performance & Architecture Auditing',
      description: 'Analyzing existing web ecosystems to pinpoint rendering bottlenecks, slow API payloads, uncompressed script blocks, and search engine optimization deficits.',
      icon: 'Cpu',
      pricing: 'Starting at $2,000',
      features: [
        'Deep Core Web Vitals report analysis',
        'Bundle size audits and tree-shaking refactorings',
        'API endpoint latency optimizations',
        'Production ready deployment consulting',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Advanced Diploma in Information Technology',
      school: 'Runda Technical Secondary School ',
      duration: '2020 - 2023',
      gpa: '3.8/4.0',
      achievements: [
        'Specialization in Human-Computer Interaction & Database Systems',
        'Conducted research in real-time document sync protocols',
        'Specialization in System analysis and Web development',
      ],
    },
    {
      id: 'edu-2',
      degree: 'Advanced UX Design Certification',
      school: 'Nova Technologies',
      duration: '2023',
      achievements: [
        'Immersive training in goal-oriented persona designs',
        'Practiced advanced direct-manipulation interface patterns',
      ],
    },
    
  ],
  contact: {
    email: 'umubyeyinicesylvie@gmail.com', // Preloaded with user's email for helpfulness!
    phone: '0793432026',
    location: 'Huye, Rwanda ,Remote',
    socials: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',

    },
  },
};
