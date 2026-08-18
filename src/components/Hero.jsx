import React, { useState } from 'react';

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
  )
};

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('Home');

  const stats = [
    { value: '5+', label: 'Experiences' },
    { value: '20+', label: 'Project done' },
    { value: '80+', label: 'Happy Clients' },
  ];

  const socialLinks = [
    { icon: Icons.Instagram, href: '#' },
    { icon: Icons.Linkedin, href: '#' },
    { icon: Icons.Globe, href: '#' },
    { icon: Icons.Github, href: '#' },
  ];

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Companies', href: '#companies' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact me', href: '#contact' },
  ];

  const companies = [
    { name: 'St. Jude Tech Hub', role: 'Corporate Applications' },
    { name: 'AjiraLink', role: 'Full Stack Infrastructure' },
    { name: 'Niffer Empire', role: 'E-Commerce Platform' },
    { name: 'Kivo App', role: 'Core Product Engineering' },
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

  const projects = [
    {
      title: 'AjiraLink Platform',
      category: 'Web Application',
      description: 'Career and opportunity matching engine built with Next.js, Prisma, and optimized microservice architecture.',
      tags: ['Next.js', 'Prisma', 'Tailwind CSS', 'Node.js'],
      link: '#',
      github: '#'
    },
    {
      title: 'Kivo Intelligent App',
      category: 'Mobile & Cloud',
      description: 'Data-driven mobile application featuring real-time syncing and intuitive modern user interfaces.',
      tags: ['React Native', 'Node.js', 'PostgreSQL'],
      link: '#',
      github: '#'
    },
    {
      title: 'Niffer Empire Hub',
      category: 'E-Commerce',
      description: 'High-converting custom digital storefront with seamless checkout, inventory tracking, and payment gateways.',
      tags: ['Next.js', 'Stripe', 'Tailwind CSS'],
      link: '#',
      github: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white flex flex-col items-center p-3 sm:p-6 lg:p-10 selection:bg-[#FF5700] selection:text-white space-y-12">
      
      {/* =========================================================================
          HERO & NAVBAR CONTAINER
          ========================================================================= */}
      <main id="home" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] sm:rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[700px] p-6 sm:p-10 lg:p-14">
        
        {/* Header / Navbar */}
        <header className="flex items-center justify-between z-20 w-full">
          <a href="#" className="text-xl sm:text-2xl font-bold tracking-wider text-[#FF5700] uppercase">
            Anuar
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveTab(link.name)}
                className={`transition-colors duration-200 ${
                  activeTab === link.name
                    ? 'text-[#FF5700]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center bg-[#FF5700] hover:bg-[#e04d00] transition-colors duration-200 px-6 py-2.5 rounded-lg text-sm font-semibold text-white shadow-lg shadow-orange-500/20"
          >
            Hire Me
          </a>
        </header>

        {/* Hero Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center my-auto py-8 z-10">
          
          {/* Left Column */}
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

            {/* Bottom Stats Card */}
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

          {/* Right Column: Avatar */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] lg:w-[420px] lg:h-[420px]">
              <div className="absolute inset-0 rounded-full bg-[#181818] border border-white/5 shadow-inner overflow-hidden flex items-center justify-center">
                <img
                  src="/profile.jpeg"
                  alt="Profile"
                  className="w-full h-full object-cover grayscale contrast-125 select-none pointer-events-none"
                  onError={(e) => {
                    // Fallback to placeholder if local file is missing
                    e.currentTarget.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80";
                  }}
                />
              </div>
            </div>
          </div>

        </div>
      </main>


      {/* =========================================================================
          SECTION: COMPANIES & EXPERIENCES
          ========================================================================= */}
      <section id="companies" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] border border-white/5 p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/5">
          <div>
            <span className="text-[#FF5700] text-sm font-semibold tracking-wider uppercase">Collaboration</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-100">Companies & Experience</h2>
          </div>
          <p className="text-gray-400 text-sm max-w-md">
            Delivering mission-critical engineering solutions and scalable applications for enterprise teams & startups.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {companies.map((company, index) => (
            <div
              key={index}
              className="bg-[#181818]/80 hover:bg-[#181818] border border-white/5 hover:border-[#FF5700]/40 transition-all duration-300 rounded-xl p-5 flex flex-col justify-between group"
            >
              <div>
                <div className="w-2 h-2 rounded-full bg-[#FF5700] mb-3 group-hover:scale-125 transition-transform" />
                <h3 className="text-lg font-semibold text-gray-200 group-hover:text-white transition">
                  {company.name}
                </h3>
              </div>
              <p className="text-xs text-gray-400 mt-4 font-medium">
                {company.role}
              </p>
            </div>
          ))}
        </div>
      </section>


      {/* =========================================================================
          SECTION: SERVICES
          ========================================================================= */}
      <section id="services" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] border border-white/5 p-6 sm:p-10 lg:p-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#FF5700] text-sm font-semibold tracking-wider uppercase">What I Provide</span>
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
          SECTION: FEATURED PROJECTS
          ========================================================= */}
      <section id="portfolio" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] border border-white/5 p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <span className="text-[#FF5700] text-sm font-semibold tracking-wider uppercase">My Work</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mt-1">Featured Projects</h2>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-[#FF5700] hover:text-[#e04d00] flex items-center gap-2"
          >
            <span>View all on GitHub</span>
            <Icons.ExternalLink />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="bg-[#181818]/90 border border-white/5 rounded-2xl p-6 flex flex-col justify-between group hover:border-[#FF5700]/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                  <span className="text-[#FF5700] font-medium">{proj.category}</span>
                  <div className="flex items-center gap-3">
                    <a href={proj.github} className="hover:text-white transition">
                      <Icons.Code />
                    </a>
                    <a href={proj.link} className="hover:text-white transition">
                      <Icons.ExternalLink />
                    </a>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-100 group-hover:text-[#FF5700] transition">
                  {proj.title}
                </h3>
                <p className="text-sm text-gray-400 mt-2.5 leading-relaxed">
                  {proj.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/5">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#121212] text-gray-300 border border-white/5"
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
          SECTION: CONTACT ME / HIRE ME
          ========================================================================= */}
      <section id="contact" className="w-full max-w-7xl bg-[#121212] rounded-[2rem] border border-white/5 p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Text */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="text-[#FF5700] text-sm font-semibold tracking-wider uppercase">Let's Connect</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-100">
                Have a project in mind?
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed pt-2">
                I'm available for freelance projects, corporate development, and technical consulting. Let’s build something performant and impactful together.
              </p>
            </div>

            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-center gap-3">
                <span className="text-[#FF5700]">Email:</span>
                <span>anuary292@example.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#FF5700]">Status:</span>
                <span className="text-emerald-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Available for hire
                </span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form className="lg:col-span-7 bg-[#181818]/90 border border-white/5 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-medium">Your Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-[#121212] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5700] transition"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-medium">Your Email</label>
                <input
                  type="email"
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
                placeholder="Project Discussion / Freelance"
                className="w-full bg-[#121212] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5700] transition"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-medium">Message</label>
              <textarea
                rows="4"
                placeholder="Tell me about your project or role..."
                className="w-full bg-[#121212] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5700] transition resize-none"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#FF5700] hover:bg-[#e04d00] transition-colors py-3.5 rounded-lg text-sm font-semibold text-white shadow-lg shadow-orange-500/20 mt-2"
            >
              Send Message
            </button>
          </form>

        </div>
      </section>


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