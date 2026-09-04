import React, { useState, useEffect } from 'react';

// Self-contained clean SVG icons
const Icons = {
  Instagram: () => (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  ),
  Linkedin: () => (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  ),
  Globe: () => (
    <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Github: () => (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  ),
  ExternalLink: () => (
    <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  ),
  Code: () => (
    <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  WhatsApp: () => (
    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
      <path d="M12.031 0C5.398 0 0 5.397 0 12.031c0 2.12.553 4.188 1.603 6.009L0 24l6.148-1.571a11.97 11.97 0 0 0 5.883 1.52h.005c6.633 0 12.031-5.398 12.031-12.031A12.007 12.007 0 0 0 12.031 0zm-.005 21.986h-.004a9.98 9.98 0 0 1-5.086-1.391l-.365-.216-3.774.966.997-3.676-.237-.377A9.97 9.97 0 0 1 2.054 12.03c0-5.5 4.477-9.977 9.977-9.977 2.665 0 5.17 1.038 7.054 2.923a9.92 9.92 0 0 1 2.923 7.054c0 5.5-4.477 9.978-9.977 9.978zm5.467-7.467c-.3-.15-1.774-.874-2.049-.974-.275-.1-.475-.15-.675.15s-.775.974-.95 1.174-.35.225-.65.075a8.19 8.19 0 0 1-2.413-1.488 9.03 9.03 0 0 1-1.671-2.08c-.175-.3-.019-.462.131-.612.135-.135.3-.35.45-.525s.2-.3.3-.5a.68.68 0 0 0-.033-.65c-.075-.15-.675-1.624-.925-2.224-.243-.585-.49-.506-.675-.515h-.575c-.2 0-.525.075-.8.375s-1.05 1.025-1.05 2.5 1.075 2.899 1.225 3.1 2.115 3.23 5.124 4.529c.716.31 1.275.495 1.71.634.718.228 1.372.196 1.888.119.575-.086 1.774-.725 2.024-1.424.25-.7.25-1.3.175-1.424-.075-.124-.275-.2-.575-.35z"/>
    </svg>
  ),
};

function FlipCard({ company }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="h-48 w-full cursor-pointer select-none"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div
        className="relative w-full h-full rounded-2xl transition-transform duration-500"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 bg-[#181818]/90 border border-white/5 rounded-2xl p-6 flex flex-col justify-between shadow-lg"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5700] mb-4 shadow-[0_0_8px_#FF5700]" />
            <h3 className="text-lg font-bold text-gray-100">{company.name}</h3>
          </div>
          <div className="pt-3 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs text-gray-400 font-medium">{company.role}</span>
            <span className="text-[10px] text-[#FF5700] font-mono">HOVER ↻</span>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 bg-[#161616] border border-[#FF5700]/50 rounded-2xl p-6 flex flex-col items-center justify-center shadow-xl"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className="w-20 h-20 rounded-xl bg-[#1f1f1f] border border-white/10 p-3 flex items-center justify-center shadow-inner">
            <img
              src={company.logo}
              alt={`${company.name} logo`}
              className="max-h-full max-w-full object-contain filter drop-shadow"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                if (e.currentTarget.nextSibling) {
                  e.currentTarget.nextSibling.style.display = 'flex';
                }
              }}
            />
            <span className="hidden text-xl font-extrabold text-[#FF5700]">
              {company.name.slice(0, 2).toUpperCase()}
            </span>
          </div>
          <span className="text-xs font-semibold text-gray-300 mt-3 tracking-wide text-center">
            {company.name}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [formStatus, setFormStatus] = useState({ state: 'idle', message: '' });

  // Automatic scrollspy navigation
  useEffect(() => {
    const sections = document.querySelectorAll('main[id], section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.25 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => sections.forEach((sec) => observer.unobserve(sec));
  }, []);

  const stats = [
    { value: '10+', label: 'Experiences' },
    { value: '20+', label: 'Project done' },
    { value: '20+', label: 'Happy Clients' },
  ];

  const socialLinks = [
    { icon: Icons.Instagram, href: 'https://www.instagram.com/_._anuar' },
    { icon: Icons.Linkedin, href: 'https://www.linkedin.com/in/anwari-mntangi-74382342a/' },
    { icon: Icons.Globe, href: 'https://anwarimtangi.netlify.app' },
    { icon: Icons.Github, href: 'https://github.com/Anuar22' },
  ];

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About me', href: '#about' },
    { name: 'Companies', href: '#companies' },
    { name: 'Skills', href: '#skills' },
    { name: 'Activity', href: '#activity' }, // <-- Added
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact me', href: '#contact' },
  ];

  const companies = [
    { 
      name: 'The School of St Jude', 
      role: 'Corporate Applications Intern',
      logo: '/logos/jude-logo.jpeg'
    },
    { 
      name: 'AjiraLink', 
      role: 'Software Developer',
      logo: '/logos/ajiralink-logo.png'
    },
    { 
      name: 'Kiwovele Solutions', 
      role: 'IT Administrator & Web Developer',
      logo: '/logos/kiwovele.png'
    },
    { 
      name: 'Kivo Food Ordering App', 
      role: 'Core Product Engineering',
      logo: '/logos/Kivo-logo.png'
    },
  ];

  const techStack = [
    {
      category: 'Frontend & UI',
      skills: [
        {
          name: 'Next.js',
          level: 'Advanced',
          icon: () => (
            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.66 18.23l-6.49-8.4v8.4H9.42V7.47h1.75l6.49 8.4V7.47h1.75v10.76z" />
            </svg>
          ),
        },
        {
          name: 'React',
          level: 'Advanced',
          icon: () => (
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(30 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(90 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(150 12 12)" />
              <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
            </svg>
          ),
        },
        {
          name: 'Tailwind CSS',
          level: 'Advanced',
          icon: () => (
            <svg className="w-4 h-4 fill-[#06B6D4]" viewBox="0 0 24 24">
              <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
            </svg>
          ),
        },
        {
          name: 'TypeScript',
          level: 'Intermediate',
          icon: () => (
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <rect width="24" height="24" rx="4" fill="#3178C6" />
              <path fill="#ffffff" d="M13.72 16.64c.73.44 1.66.69 2.54.69 1.48 0 2.29-.68 2.29-1.65 0-1.01-.76-1.5-2.09-2.01-1.68-.64-2.73-1.42-2.73-2.98 0-1.77 1.42-3.04 3.54-3.04.99 0 1.95.26 2.64.66l-.54 1.47c-.6-.35-1.39-.56-2.12-.56-1.2 0-1.92.6-1.92 1.48 0 .94.7 1.37 2.01 1.88 1.8.71 2.82 1.47 2.82 3.12 0 1.94-1.47 3.18-3.79 3.18-1.12 0-2.22-.32-2.92-.77l.54-1.55zM6.9 10.36H4.88V8.81h5.83v1.55H8.69v8.52H6.9v-8.52z"/>
            </svg>
          ),
        },
        {
          name: 'Figma',
          level: 'Intermediate',
          icon: () => (
            <svg className="w-4 h-4" viewBox="0 0 38 57">
              <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/>
              <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/>
              <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/>
              <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/>
              <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/>
            </svg>
          ),
        },
      ],
    },
    {
      category: 'Backend & Systems',
      skills: [
        {
          name: 'Node.js',
          level: 'Advanced',
          icon: () => (
            <svg className="w-4 h-4 fill-[#339933]" viewBox="0 0 24 24">
              <path d="M12 2l10 5.8v11.6L12 22 2 19.4V7.8L12 2zm1 4.5l-6 3.5v7l6 3.5 6-3.5v-7l-6-3.5z" />
            </svg>
          ),
        },
        {
          name: 'Laravel / PHP',
          level: 'Advanced',
          icon: () => (
            <svg className="w-4 h-4 fill-[#FF2D20]" viewBox="0 0 24 24">
              <path d="M23.633 6.166l-9.84-5.682a2.036 2.036 0 0 0-2.035 0L1.917 6.166A2.037 2.037 0 0 0 .899 7.93v11.365c0 .73.4 1.4 1.018 1.764l9.84 5.682a2.036 2.036 0 0 0 2.036 0l9.84-5.682a2.037 2.037 0 0 0 1.018-1.764V7.93a2.037 2.037 0 0 0-1.018-1.764zM12 2.628l8.243 4.76-3.23 1.865-8.242-4.76L12 2.628z"/>
            </svg>
          ),
        },
        {
          name: 'Python',
          level: 'Proficient',
          icon: () => (
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#3776AB" d="M11.91 0c-3.1 0-4.91.4-4.91 2.37v2.44h4.97v.75H5.06C2.26 5.56 0 7.42 0 10.53c0 3.1 2.05 4.8 4.7 4.8h1.43v-2.07c0-1.84 1.54-3.37 3.4-3.37h5.18c1.55 0 2.8-1.25 2.8-2.8V2.37C17.51.4 15.65 0 11.91 0zm-2.48 1.48a.74.74 0 1 1 0 1.48.74.74 0 0 1 0-1.48z" />
              <path fill="#FFD43B" d="M12.09 24c3.1 0 4.91-.4 4.91-2.38v-2.43h-4.97v-.75h6.91c2.8 0 5.06-1.86 5.06-4.97 0-3.1-2.06-4.8-4.7-4.8h-1.43v2.07c0 1.84-1.54 3.37-3.4 3.37h-5.19c-1.55 0-2.8 1.26-2.8 2.8v4.71c0 1.98 1.86 2.38 5.6 2.38zm2.48-1.48a.74.74 0 1 1 0-1.48.74.74 0 0 1 0 1.48z" />
            </svg>
          ),
        },
        {
          name: 'REST & GraphQL',
          level: 'Advanced',
          icon: () => (
            <svg className="w-4 h-4 fill-[#E10098]" viewBox="0 0 24 24">
              <path d="M12 2a3 3 0 0 0-2.83 2H5.66A3.001 3.001 0 0 0 3 6.66v10.68A3.001 3.001 0 0 0 5.66 20h3.51a3 3 0 1 0 5.66 0h3.51A3.001 3.001 0 0 0 21 17.34V6.66A3.001 3.001 0 0 0 18.34 4h-3.51A3 3 0 0 0 12 2zm0 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm0 16a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
            </svg>
          ),
        },
        {
          name: 'System Architecture',
          level: 'Proficient',
          icon: () => (
            <svg className="w-4 h-4 fill-none stroke-[#FF5700] stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="8" height="8" rx="2" />
              <rect x="14" y="2" width="8" height="8" rx="2" />
              <rect x="8" y="14" width="8" height="8" rx="2" />
              <line x1="6" y1="10" x2="6" y2="18" />
              <line x1="18" y1="10" x2="18" y2="18" />
              <line x1="6" y1="18" x2="18" y2="18" />
            </svg>
          ),
        },
      ],
    },
    {
      category: 'Database & Cloud',
      skills: [
        {
          name: 'PostgreSQL',
          level: 'Advanced',
          icon: () => (
            <svg className="w-4 h-4 fill-[#4169E1]" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5v-3.8h2.3c1.2 0 2.2-.9 2.2-2.1s-1-2.1-2.2-2.1H11v8h2zm-2-6.5h2.1c.4 0 .7.3.7.7s-.3.7-.7.7H11v-1.4z"/>
            </svg>
          ),
        },
        {
          name: 'Supabase',
          level: 'Advanced',
          icon: () => (
            <svg className="w-4 h-4 fill-[#3ECF8E]" viewBox="0 0 24 24">
              <path d="M21.362 9.354H12V.396a.396.396 0 0 0-.716-.233L.362 12.639A.396.396 0 0 0 .684 13.29H10.046v8.958a.396.396 0 0 0 .716.233l10.922-12.476a.396.396 0 0 0-.322-.651z"/>
            </svg>
          ),
        },
        {
          name: 'Prisma ORM',
          level: 'Advanced',
          icon: () => (
            <svg className="w-4 h-4 fill-[#2D3748]" viewBox="0 0 24 24">
              <path fill="#5A67D8" d="M21.5 17.5L13.8 2.2a2 2 0 0 0-3.6 0L2.5 17.5a2 2 0 0 0 1.8 2.9h15.4a2 2 0 0 0 1.8-2.9zM12 5.5l6.5 13H5.5L12 5.5z"/>
            </svg>
          ),
        },
        {
          name: 'SQLite',
          level: 'Proficient',
          icon: () => (
            <svg className="w-4 h-4 fill-none stroke-[#003B57] stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
              <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            </svg>
          ),
        },
        {
          name: 'Docker',
          level: 'Intermediate',
          icon: () => (
            <svg className="w-4 h-4 fill-[#2496ED]" viewBox="0 0 24 24">
              <path d="M13.98 11.08h-2.1V8.98h2.1v2.1zm-2.8 0H9.08V8.98h2.1v2.1zm-2.8 0H6.28V8.98h2.1v2.1zm8.4 0h-2.1V8.98h2.1v2.1zm-2.8-2.8h-2.1V6.18h2.1v2.1zm-2.8 0H9.08V6.18h2.1v2.1zm8.4 2.8h-2.1V8.98h2.1v2.1zm2.8 0h-2.1V8.98h2.1v2.1zm2.34 1.8c-.37-.25-.97-.33-1.63-.22-.22-.84-.79-1.55-1.57-1.95l-.57-.29-.36.52c-.67.97-.83 2.18-.46 3.32-.4.18-.89.27-1.42.27H1.5c-.28 0-.5.22-.5.5 0 4.14 3.36 7.5 7.5 7.5 5.86 0 10.6-3.88 11.66-9.15.53-.08 1.13-.3 1.61-.75.31-.29.49-.67.43-1.02-.06-.34-.33-.58-.86-.73z"/>
            </svg>
          ),
        },
      ],
    },
    {
      category: 'DevOps & Tooling',
      skills: [
        {
          name: 'Git & GitHub',
          level: 'Advanced',
          icon: () => (
            <svg className="w-4 h-4 fill-[#F05032]" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          ),
        },
        {
          name: 'Linux / Hosting',
          level: 'Proficient',
          icon: () => (
            <svg className="w-4 h-4 fill-[#FCC624]" viewBox="0 0 24 24">
              <path d="M12 2a5 5 0 0 0-5 5v3a4 4 0 0 0-3 3.87V17a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3.13A4 4 0 0 0 17 10V7a5 5 0 0 0-5-5zm-1.5 5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm3 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/>
            </svg>
          ),
        },
        {
          name: 'CI/CD Pipelines',
          level: 'Intermediate',
          icon: () => (
            <svg className="w-4 h-4 fill-none stroke-[#2088FF] stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
            </svg>
          ),
        },
        {
          name: 'Postman',
          level: 'Advanced',
          icon: () => (
            <svg className="w-4 h-4 fill-[#FF6C37]" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <polygon fill="#ffffff" points="10 8 16 12 10 16 10 8" />
            </svg>
          ),
        },
        {
          name: 'Ollama / AI Tools',
          level: 'Proficient',
          icon: () => (
            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
              <path d="M12 2a8 8 0 0 0-8 8c0 3.36 2.07 6.24 5 7.42V20a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2.58c2.93-1.18 5-4.06 5-7.42a8 8 0 0 0-8-8zm-2.5 7a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
            </svg>
          ),
        },
      ],
    },
  ];

  const services = [
    {
      title: 'Full Stack Development',
      description: 'Building end-to-end scalable web applications using Next.js, Node.js, Prisma, and robust database architectures.',
      tags: ['Next.js', 'Node.js', 'Prisma', 'PostgreSQL']
    },
    {
      title: 'API & Backend Engineering',
      description: 'Designing performant REST & GraphQL APIs, secure authentication systems, and cloud deployment pipelines.',
      tags: ['REST APIs', 'Express', 'JWT', 'Docker']
    },
    {
      title: 'UI/UX & Frontend Architecture',
      description: 'Crafting responsive, high-performance interfaces with modern component design and dark-mode first aesthetic.',
      tags: ['React', 'Tailwind CSS', 'TypeScript', 'Figma']
    }
  ];

  const projectCategories = [
    'All',
    'Enterprise & Systems',
    'Web & SaaS',
    'Mobile & Logistics',
    'EdTech & Tools'
  ];

  const projects = [
    {
      title: 'AjiraLink Platform',
      category: 'Web & SaaS',
      description: 'Career discovery and opportunity matching engine built with Next.js, Prisma, and robust backend services.',
      tags: ['Next.js', 'Prisma', 'Node.js', 'Tailwind CSS'],
      link: 'https://system.ajiralink.co.tz',
      github: null,
      internal: true, // Ajiralink is private
    },
    {
      title: 'Kivo Food Ordering App',
      category: 'Mobile & Logistics',
      description: 'On-demand food ordering platform serving vendors and direct consumers with real-time tracking and clean mobile UX.',
      tags: ['React Native', 'JavaScript', 'Node.js', 'PostgreSQL'],
      link: 'https://kivo-app1.vercel.app',
      github: 'https://github.com/Anuar22/kivo-app',
      internal: false,
    },
    {
      title: 'E-Portfolio & CV Builder',
      category: 'EdTech & Tools',
      description: 'Automated platform enabling students to generate structured CVs/portfolios with advisor evaluation and review workflows.',
      tags: ['PHP', 'Laravel', 'Tailwind CSS', 'MySQL'],
      link: null,
      github: null,
      internal: true, // e-portfolio-system is private
    },
    {
      title: 'CV Ranker SaaS',
      category: 'Web & SaaS',
      description: 'Automated recruitment SaaS that extracts candidate resume attachments and ranks applicant data efficiently.',
      tags: ['Laravel', 'Blade', 'Python', 'Tailwind CSS'],
      link: null,
      github: 'https://github.com/Anuar22/cv-ranker-saas',
      internal: false,
    },
    {
      title: 'LipaFlow Automated Billing',
      category: 'Enterprise & Systems',
      description: 'Automated payment processing and transaction ledger system designed for seamless recurring corporate billing.',
      tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'APIs'],
      link: null,
      github: null,
      internal: true, // lipaflow is private
    },
    {
      title: 'Voucher & Financial ERP',
      category: 'Enterprise & Systems',
      description: 'Corporate financial voucher management and reconciliation system designed for business expenditure tracking.',
      tags: ['JavaScript', 'PHP', 'PostgreSQL', 'Tailwind CSS'],
      link: null,
      github: 'https://github.com/Anuar22/voutcher-ERP-system',
      internal: false,
    },
    {
      title: 'Corporate Training Module',
      category: 'EdTech & Tools',
      description: 'Centralized administrative system built to manage mandatory corporate staff training sessions, attendance records, and logs.',
      tags: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS'],
      link: null,
      github: 'https://github.com/Anuar22/CA-training-module',
      internal: false,
    },
    {
      title: 'School Buses Mapping System',
      category: 'Mobile & Logistics',
      description: 'Interactive route visualization and fleet mapping module for educational institution student transport tracking.',
      tags: ['JavaScript', 'Leaflet / Maps API', 'Node.js'],
      link: null,
      github: 'https://github.com/Anuar22/school-buses-mapping',
      internal: false,
    },
  ];

  const filteredProjects = projectFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === projectFilter);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white flex flex-col items-center p-3 sm:p-6 lg:p-10 selection:bg-[#FF5700] selection:text-white space-y-12">
      
      {/* =========================================================================
          HERO & NAVBAR CONTAINER
          ========================================================================= */}
      <main id="home" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] sm:rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[700px] p-6 sm:p-10 lg:p-14">
        
        {/* Header / Navbar */}
        <header className="relative z-30 w-full">
          <div className="flex items-center justify-between w-full">
            <a href="#home" className="text-xl sm:text-2xl font-bold tracking-wider text-[#FF5700] uppercase font-mono">
              Anuar
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              {navLinks.map((link) => {
                const targetId = link.href.replace('#', '');
                const isActive = activeSection === targetId;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`transition-colors duration-200 ${
                      isActive ? 'text-[#FF5700] font-semibold' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Hire Me CTA */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[#FF5700] hover:bg-[#e04d00] transition-colors duration-200 px-6 py-2.5 rounded-lg text-sm font-semibold text-white shadow-lg shadow-orange-500/20"
              >
                Hire Me
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-[#181818] border border-white/10 text-gray-300 hover:text-white transition-colors"
              aria-label="Toggle Menu"
            >
              <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>

          {/* Mobile Drawer Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 p-4 rounded-2xl bg-[#161616] border border-white/10 shadow-2xl flex flex-col gap-3 animate-in fade-in duration-200">
              {navLinks.map((link) => {
                const targetId = link.href.replace('#', '');
                const isActive = activeSection === targetId;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#FF5700]/10 text-[#FF5700] border border-[#FF5700]/20'
                        : 'text-gray-300 hover:bg-[#1f1f1f] hover:text-white'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 text-center bg-[#FF5700] hover:bg-[#e04d00] transition-colors py-2.5 rounded-lg text-sm font-semibold text-white shadow-md"
              >
                Hire Me
              </a>
            </div>
          )}
        </header>

        {/* Hero Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center my-auto py-8 z-10">
          <div className="lg:col-span-7 flex flex-col gap-6 max-w-xl">
            <div className="space-y-1">
              <p className="text-gray-400 text-sm sm:text-base font-normal tracking-wide">
                Hi I am
              </p>
              <h2 className="text-gray-200 text-xl sm:text-2xl font-medium tracking-tight">
                Anwari Iddi
              </h2>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#FF5700] tracking-tight pt-1">
                Software Developer
              </h1>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-lg border border-white/10 bg-[#1a1a1a]/60 text-gray-400 hover:text-[#FF5700] hover:border-[#FF5700]/50 hover:bg-[#1a1a1a] transition-all duration-200"
                  >
                    <IconComponent />
                  </a>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#contact"
                className="bg-[#FF5700] hover:bg-[#e04d00] transition-colors duration-200 px-7 py-3 rounded-lg text-sm font-semibold text-white shadow-lg shadow-orange-500/20"
              >
                Hire Me
              </a>
              <a
                href="/Anwari-Iddi-Mntangi-CV.pdf"
                download
                className="border border-white/10 hover:border-gray-500 bg-[#1a1a1a]/50 hover:bg-[#1a1a1a] transition-all duration-200 px-7 py-3 rounded-lg text-sm font-semibold text-gray-300 hover:text-white"
              >
                Download CV
              </a>
            </div>

            {/* Stats Card */}
            <div className="mt-3 bg-[#181818]/90 border border-white/5 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 max-w-md backdrop-blur-md">
              {stats.map((stat, idx) => (
                <React.Fragment key={stat.label}>
                  <div className="space-y-0.5">
                    <div className="text-xl sm:text-2xl font-bold text-[#FF5700]">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-400 font-normal whitespace-nowrap">
                      {stat.label}
                    </div>
                  </div>
                  {idx < stats.length - 1 && (
                    <div className="w-[1px] h-8 bg-white/10" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Profile Circle Avatar */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] lg:w-[420px] lg:h-[420px]">
              <div className="absolute inset-0 rounded-full bg-[#181818] border border-white/5 shadow-inner overflow-hidden flex items-center justify-center">
                <img
                  src="/profile.jpeg"
                  alt="Profile"
                  className="w-full h-full object-cover grayscale contrast-125 select-none pointer-events-none"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80";
                  }}
                />
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* =========================================================================
          SECTION: ABOUT ME & ENGINEERING PHILOSOPHY
          ========================================================================= */}
      <section id="about" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] border border-white/5 p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <span className="text-[#FF5700] text-sm font-semibold tracking-wider uppercase font-mono">
                Background
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-100 mt-1">
                Engineering performant, human-centered systems.
              </h2>
            </div>

            <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed font-normal">
              <p>
                I am a systems and web developer focused on bridging backend reliability with responsive, high-fidelity user interfaces. My work centers on architecting scalable full-stack applications, automations, and clean APIs that solve concrete business challenges.
              </p>
              <p className="text-gray-400">
                Whether deploying robust database schemas with Prisma and PostgreSQL, building full-stack platforms with Next.js and Laravel, or automating data pipelines with Python, I prioritize maintainability, strict typing, and zero unnecessary bloat.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-[#181818]/90 border border-white/5">
                <div className="text-xs font-mono text-[#FF5700] font-bold">01. SPEED</div>
                <div className="text-sm font-semibold text-gray-200 mt-1">Optimized I/O</div>
                <p className="text-xs text-gray-400 mt-1">Snappy queries, clean caching, and minimal payload weight.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#181818]/90 border border-white/5">
                <div className="text-xs font-mono text-[#FF5700] font-bold">02. SCALE</div>
                <div className="text-sm font-semibold text-gray-200 mt-1">Modular Code</div>
                <p className="text-xs text-gray-400 mt-1">Predictable structures ready for agile feature expansions.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#181818]/90 border border-white/5">
                <div className="text-xs font-mono text-[#FF5700] font-bold">03. CLARITY</div>
                <div className="text-sm font-semibold text-gray-200 mt-1">Clean UX</div>
                <p className="text-xs text-gray-400 mt-1">Intuitive dark layouts built with intentional user flow.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Profile */}
          <div className="lg:col-span-5 bg-[#181818]/80 border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 backdrop-blur-md">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Quick Profile</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available Now
                </span>
              </div>

              <div className="divide-y divide-white/5 text-xs sm:text-sm">
                <div className="py-3.5 flex justify-between items-center">
                  <span className="text-gray-400">Location</span>
                  <span className="text-gray-200 font-medium">Arusha, Tanzania (Remote ready)</span>
                </div>
                <div className="py-3.5 flex justify-between items-center">
                  <span className="text-gray-400">Focus Areas</span>
                  <span className="text-gray-200 font-medium">Full Stack & Systems Dev</span>
                </div>
                <div className="py-3.5 flex justify-between items-center">
                  <span className="text-gray-400">Collaboration</span>
                  <span className="text-gray-200 font-medium">Contract, Freelance, Full-time</span>
                </div>
                <div className="py-3.5 flex justify-between items-center">
                  <span className="text-gray-400">Languages</span>
                  <span className="text-gray-200 font-medium">English, Swahili</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#121212] border border-white/5 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Need a specialized developer?</p>
                <p className="text-sm font-semibold text-[#FF5700]">Let's talk specs.</p>
              </div>
              <a
                href="#contact"
                className="px-4 py-2 rounded-lg bg-[#FF5700] hover:bg-[#e04d00] text-xs font-semibold text-white transition-colors shadow-sm"
              >
                Reach Out
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION: COMPANIES & EXPERIENCES (RELIABLE 3D FLIP)
          ========================================================================= */}
      <section id="companies" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] border border-white/5 p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/5">
          <div>
            <span className="text-[#FF5700] text-sm font-semibold tracking-wider uppercase font-mono">Collaboration</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-100 mt-1">Companies & Experience</h2>
          </div>
          <p className="text-gray-400 text-sm max-w-md">
            Hover over any company card to reveal its official organization logo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {companies.map((company, index) => (
            <FlipCard key={index} company={company} />
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION: TECH STACK & TOOLS (WITH COLORED BRAND ICONS)
          ========================================================================= */}
      <section id="skills" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] border border-white/5 p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/5">
          <div>
            <span className="text-[#FF5700] text-sm font-semibold tracking-wider uppercase font-mono">Capabilities</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-100 mt-1">
              Tech Stack & Tooling
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-md">
            Production-grade technologies and workflows I leverage to build scalable, reliable software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {techStack.map((group, groupIdx) => (
            <div
              key={groupIdx}
              className="bg-[#181818]/90 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-[#FF5700]/30 transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-2 h-2 rounded-full bg-[#FF5700]" />
                  <h3 className="text-xs font-bold tracking-wider text-gray-200 uppercase font-mono">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-col gap-2.5">
                  {group.skills.map((skill, sIdx) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div
                        key={sIdx}
                        className="group/item flex items-center justify-between p-2.5 rounded-xl bg-[#121212] border border-white/5 hover:border-[#FF5700]/40 transition-all duration-200"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#181818] border border-white/5 flex items-center justify-center group-hover/item:border-white/10 group-hover/item:scale-110 transition-all duration-200 shrink-0">
                            <SkillIcon />
                          </div>
                          <span className="text-sm font-medium text-gray-300 group-hover/item:text-white transition-colors">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1a1a1a] text-gray-400 group-hover/item:text-[#FF5700] transition-colors whitespace-nowrap">
                          {skill.level}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* =========================================================================
          SECTION: GITHUB ACTIVITY & CODE METRICS (MATTE DARK EDITION)
          ========================================================================= */}
      <section id="activity" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] border border-white/5 p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/5">
          <div>
            <span className="text-[#FF5700] text-sm font-semibold tracking-wider uppercase font-mono">
              Open Source & Activity
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-100 mt-1">
              Code Frequency & Contributions
            </h2>
          </div>
          <a
            href="https://github.com/Anuar22"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-mono text-gray-400 hover:text-[#FF5700] flex items-center gap-2 transition-colors self-start md:self-auto bg-[#181818] border border-white/5 px-3.5 py-2 rounded-lg"
          >
            <span>@Anuar22 on GitHub</span>
            <Icons.ExternalLink />
          </a>
        </div>

        {/* Visuals Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-8">
          
          {/* Main Contribution Graph */}
          <div className="lg:col-span-8 bg-[#181818]/90 border border-white/5 rounded-2xl p-6 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-gray-400">Contribution Heatmap</span>
              <span className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Sync
              </span>
            </div>
            
            {/* Heatmap Container */}
            <div className="w-full overflow-x-auto py-4 rounded-xl bg-[#0f0f11] border border-white/5 px-4 flex items-center justify-center">
              <div className="relative min-w-[650px] w-full">
                <img
                  src="https://ghchart.rshah.org/FF5700/Anuar22"
                  alt="GitHub Contribution Graph"
                  className="w-full select-none"
                  style={{
                    /* Darkens empty white blocks to sleek slate-black while keeping orange vibrant */
                    filter: 'grayscale(0.1) drop-shadow(0 0 2px rgba(255,87,0,0.3))',
                    mixBlendMode: 'lighten',
                  }}
                />
              </div>
            </div>

            {/* Heatmap Legend */}
            <div className="flex items-center justify-between pt-4 mt-3 border-t border-white/5 text-[11px] font-mono text-gray-400">
              <span>Less</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#1e1e24] border border-white/5" />
                <span className="w-2.5 h-2.5 rounded-sm bg-[#802a00]" />
                <span className="w-2.5 h-2.5 rounded-sm bg-[#b33c00]" />
                <span className="w-2.5 h-2.5 rounded-sm bg-[#e64d00]" />
                <span className="w-2.5 h-2.5 rounded-sm bg-[#FF5700] shadow-[0_0_8px_#FF5700]" />
              </div>
              <span>More</span>
            </div>
          </div>

          {/* Right Highlights Card */}
          <div className="lg:col-span-4 bg-[#181818]/90 border border-white/5 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Repository Highlights</span>
              <h3 className="text-lg font-bold text-gray-100 mt-1">Consistency & Delivery</h3>
              <p className="text-xs text-gray-400 mt-2.5 leading-relaxed">
                Active commits, clean modular repositories, and automated CI/CD workflows across full-stack applications and backend services.
              </p>
            </div>

            {/* Structured Stats Pills */}
            <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-white/5">
              <div className="p-3 rounded-xl bg-[#121212] border border-white/5">
                <div className="text-[11px] text-gray-400 font-mono">Repositories</div>
                <div className="text-xl font-extrabold text-[#FF5700] mt-0.5 font-mono">15+</div>
              </div>
              <div className="p-3 rounded-xl bg-[#121212] border border-white/5">
                <div className="text-[11px] text-gray-400 font-mono">Total Commits</div>
                <div className="text-xl font-extrabold text-[#FF5700] mt-0.5 font-mono">450+</div>
              </div>
              <div className="p-3 rounded-xl bg-[#121212] border border-white/5">
                <div className="text-[11px] text-gray-400 font-mono">Main Focus</div>
                <div className="text-xs font-semibold text-gray-200 mt-1 font-mono">Next.js / APIs</div>
              </div>
              <div className="p-3 rounded-xl bg-[#121212] border border-white/5">
                <div className="text-[11px] text-gray-400 font-mono">Code Quality</div>
                <div className="text-xs font-semibold text-emerald-400 mt-1 font-mono">Production</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION: SERVICES
          ========================================================================= */}
      <section id="services" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] border border-white/5 p-6 sm:p-10 lg:p-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#FF5700] text-sm font-semibold tracking-wider uppercase font-mono">What I Provide</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mt-1">Specialized Services</h2>
          <p className="text-gray-400 text-sm mt-3">
            High-performance development tailored to modern requirements, clean architectures, and responsive user experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#181818]/90 border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#FF5700]/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="text-[#FF5700] font-mono text-xl font-bold mb-4">
                  0{index + 1}.
                </div>
                <h3 className="text-xl font-bold text-gray-100 mb-3">{service.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{service.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-white/5">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-2.5 py-1 rounded bg-[#121212] text-gray-300 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION: FEATURED PROJECTS (WITH INTERACTIVE FILTER TABS)
          ========================================================================= */}
      <section id="portfolio" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] border border-white/5 p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/5">
          <div>
            <span className="text-[#FF5700] text-sm font-semibold tracking-wider uppercase font-mono">My Work</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mt-1">Featured Projects</h2>
            <p className="text-gray-400 text-sm max-w-xl mt-2">
              Production deployments, enterprise portals, and applications built with focus on speed and reliability.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setProjectFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  projectFilter === cat
                    ? 'bg-[#FF5700] text-white shadow-md shadow-orange-500/20'
                    : 'bg-[#181818] text-gray-400 hover:text-white border border-white/5 hover:border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Filtered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {filteredProjects.map((proj, idx) => (
            <div
              key={idx}
              className="bg-[#181818]/90 border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col justify-between group hover:border-[#FF5700]/40 transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                  <span className="font-mono text-[11px] text-[#FF5700] bg-[#FF5700]/10 px-2.5 py-1 rounded-md border border-[#FF5700]/20">
                    {proj.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      title="Source Code"
                      className="w-8 h-8 rounded-lg bg-[#121212] border border-white/5 flex items-center justify-center text-gray-400 hover:text-[#FF5700] hover:border-[#FF5700]/30 transition-colors"
                    >
                      <Icons.Code />
                    </a>
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noreferrer"
                      title="Live Demo"
                      className="w-8 h-8 rounded-lg bg-[#121212] border border-white/5 flex items-center justify-center text-gray-400 hover:text-[#FF5700] hover:border-[#FF5700]/30 transition-colors"
                    >
                      <Icons.ExternalLink />
                    </a>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-gray-100 group-hover:text-[#FF5700] transition-colors">
                  {proj.title}
                </h3>
                <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                  {proj.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-8 pt-4 border-t border-white/5">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#121212] text-gray-300 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION: CONTACT ME / HIRE ME (WEB3FORMS INTEGRATED)
          ========================================================================= */}
      <section id="contact" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] border border-white/5 p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Text */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="text-[#FF5700] text-sm font-semibold tracking-wider uppercase font-mono">Let's Connect</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-100">
                Have a project in mind?
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed pt-2">
                I'm available for freelance projects, corporate development, and technical consulting. Let’s build something performant and impactful together.
              </p>
            </div>

            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-center gap-3">
                <span className="text-[#FF5700] font-mono font-semibold">Email:</span>
                <span>anuary292@example.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#FF5700] font-mono font-semibold">Status:</span>
                <span className="text-emerald-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Available for hire
                </span>
              </div>
            </div>
          </div>

          {/* Web3Forms Contact Form */}
          <form 
            onSubmit={async (event) => {
              event.preventDefault();
              setFormStatus({ state: 'loading', message: 'Sending....' });
              
              const formData = new FormData(event.target);
              formData.append("access_key", "f2a48ad7-04c1-4f22-ae27-37d78f65f7b3");

              try {
                const response = await fetch("https://api.web3forms.com/submit", {
                  method: "POST",
                  body: formData
                });

                const data = await response.json();

                if (data.success) {
                  setFormStatus({ state: 'success', message: 'Form Submitted Successfully! I will get back to you soon.' });
                  event.target.reset();
                } else {
                  setFormStatus({ state: 'error', message: data.message || 'Submission Error. Please try again.' });
                }
              } catch (err) {
                setFormStatus({ state: 'error', message: 'Network error. Please try again or reach out directly.' });
              }
            }}
            className="lg:col-span-7 bg-[#181818]/90 border border-white/5 rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-medium">Your Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  className="w-full bg-[#121212] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5700] transition"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-medium">Your Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  className="w-full bg-[#121212] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5700] transition"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-medium">Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="Project Discussion / Freelance"
                className="w-full bg-[#121212] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5700] transition"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-medium">Message</label>
              <textarea
                name="message"
                rows="4"
                placeholder="Tell me about your project or role..."
                className="w-full bg-[#121212] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5700] transition resize-none"
                required
              ></textarea>
            </div>

            {formStatus.message && (
              <div className={`text-xs p-3 rounded-lg font-mono ${
                formStatus.state === 'success' 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                  : formStatus.state === 'error'
                  ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  : 'bg-white/5 text-gray-300'
              }`}>
                {formStatus.message}
              </div>
            )}

            <button
              type="submit"
              disabled={formStatus.state === 'loading'}
              className="w-full bg-[#FF5700] hover:bg-[#e04d00] disabled:opacity-50 transition-colors py-3.5 rounded-lg text-sm font-semibold text-white shadow-lg shadow-orange-500/20 mt-2"
            >
              {formStatus.state === 'loading' ? 'Sending....' : 'Submit Form'}
            </button>
          </form>

        </div>
      </section>

      {/* =========================================================================
          FLOATING WHATSAPP BUTTON
          ========================================================================= */}
      <a
        href="https://wa.me/255612686004?text=Hello%20Anwari,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 p-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
      >
        <Icons.WhatsApp />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out px-0 group-hover:px-2 text-xs font-semibold">
          Chat on WhatsApp
        </span>
      </a>

      {/* =========================================================================
          FOOTER
          ========================================================================= */}
      <footer className="w-full max-w-7xl flex flex-col sm:flex-row items-center justify-between py-6 px-4 text-xs text-gray-500 border-t border-white/5">
        <p>© {new Date().getFullYear()} Anwari Iddi. All rights reserved.</p>
        <div className="flex items-center gap-6 mt-4 sm:mt-0">
          <a href="#home" className="hover:text-gray-300 transition">Back to top ↑</a>
        </div>
      </footer>

    </div>
  );
}