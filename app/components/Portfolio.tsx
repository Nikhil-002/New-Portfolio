"use client"
import React, { FC, useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  User,
  Briefcase,
  Menu,
  X,
  Moon,
  Sun,
  ChevronDown,
  Send,
  Terminal,
  Database,
  Server,
  Cpu,
  Layers,
  MapPin,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// --- TYPES ---

type SocialLinks = {
  github: string;
  linkedin: string;
  leetcode: string;
};

type PersonalInfo = {
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  social: SocialLinks;
};

type SkillsType = {
  languages: string[];
  frontend: string[];
  backend: string[];
  database: string[];
  devops: string[];
};

type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  tech: string[];
  achievements: string[];
};

type ProjectItem = {
  title: string;
  description: string;
  tech: string[];
  link: string;
  github: string;
  featured?: boolean;
};

type SectionId = 'home' | 'about' | 'experience' | 'projects' | 'contact';

// --- CONFIGURATION & DATA (Extracted from Resume) ---

const PERSONAL_INFO: PersonalInfo = {
  name: 'Nikhil Kumar',
  title: 'Software Engineer',
  subtitle: 'Specializing in Database Optimization & Backend Development',
  bio: 'Software Engineer with 1 year of experience specializing in database optimization, application support, and backend development. I have a proven track record of delivering 20% reduction in SQL query latency and achieving 99.9% data accuracy through automated monitoring solutions.',
  email: 'nikhilk9350@gmail.com',
  phone: '+91 9953723419',
  location: 'New Delhi, India',
  social: {
    github: 'https://github.com/Nikhil-002',
    linkedin: 'https://www.linkedin.com/in/nikhil-kumar-a1750a23b/',
    leetcode: 'https://leetcode.com/u/Nikhil200/',
  },
};

const SKILLS: SkillsType = {
  languages: ['C++', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'PowerShell'],
  frontend: ['React.js', 'Next.js', 'Vue.js', 'Tailwind CSS', 'ShadCN UI'],
  backend: ['Node.js', 'Express.js', 'Nuxt.js'],
  database: ['PostgreSQL', 'MongoDB', 'Supabase', 'SSMS', 'Neon DB'],
  devops: ['Git', 'Docker', 'AWS', 'Kubernetes', 'RabbitMQ'],
};

const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Kimbal Technology',
    role: 'SQL Developer',
    period: 'Sep 2024 - Sep 2025',
    location: 'New Delhi, India',
    tech: ['SQL (SSMS)', 'Docker', 'RabbitMQ', 'PowerShell'],
    achievements: [
      'Analyzed and resolved full-stack production issues, enhancing resolution efficiency by 15-20%.',
      'Engineered SQL query optimizations reducing report generation time by 15-20% and latency by 25%.',
      'Architected PowerShell automation scripts, decreasing manual intervention by 30% and system downtime by 15%.',
    ],
  },
  {
    company: 'FlixStock',
    role: 'Frontend Developer Intern',
    period: 'May 2023 - July 2023',
    location: 'Gurugram, India',
    tech: ['JavaScript', 'React.js', 'Tailwind CSS'],
    achievements: [
      'Developed responsive interfaces for FlixPlus app, enhancing usability.',
      'Constructed scalable React applications, reducing page load time by 22%.',
      'Delivered authentication workflows and dynamic UI elements using React Hooks.',
    ],
  },
];

const PROJECTS: ProjectItem[] = [
  {
    title: 'Dentwise - AI Dental SaaS',
    description:
      'Comprehensive dental SaaS facilitating appointment scheduling and user management with a real-time AI voice assistant.',
    tech: ['Next.js', 'PostgreSQL', 'Clerk', 'Tailwind', 'TanStack Query'],
    link: 'https://dentwise-wnbez.sevalla.app/',
    github: 'https://github.com/Nikhil-002/Dentwise',
    featured: true,
  },
  {
    title: 'Muzer - Music Collaboration',
    description:
      'Real-time music room system allowing users to queue YouTube songs and vote. Features role-based access control and live sync.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'WebSockets'],
    link: 'muzer-4q9a.vercel.app',
    github: 'https://github.com/Nikhil-002/Muzer',
    featured: true,
  },
  {
    title: 'SLA Dashboard',
    description:
      'A dashboard to monitor and analyze SLA metrics across production projects, providing automated monthly SLA calculations and real-time performance insights.',
    tech: ['Next.js', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'AWS S3'],
    link: 'https://github.com/Nikhil-002/SLA-Dashboard',
    github: 'https://github.com/Nikhil-002/SLA-Dashboard',
    featured: true,
  },  
  {
    title: 'Daily News - Everyday News',
    description:
      'A responsive news website providing users with various categories of latest news and updates.',
    tech: ['React.js', 'Node.js', 'Tailwind'],
    link: 'https://github.com/Nikhil-002/Daily-News-Website',
    github: 'https://github.com/Nikhil-002/Daily-News-Website',
    featured: true,
  },
  {
    title: 'College Colab',
    description:
      'A platform for researchers to publish, modify, and remove their research work or projects. Collaboration between users with liking, commenting, and applying feature',
    tech: ['React.js', 'Node.js', 'Tailwind', 'MongoDB', 'Express.js'],
    link: 'https://github.com/Nikhil-002/college-collab',
    github: 'https://github.com/Nikhil-002/college-collab',
    featured: true,
  },
  {
    title: 'Medium Clone',
    description:
      'A simplified Medium-like platform enabling users to register, log in, publish blog posts, and browse articles. User authentication and input validation for secure data storage',
    tech: ['React.js', 'Node.js', 'TypeScript', 'Prisma ORM', 'Express.js'],
    link: 'https://github.com/Nikhil-002/Medium-Clone',
    github: 'https://github.com/Nikhil-002/Medium-Clone',
    featured: true,
  },
];

// --- COMPONENTS ---

interface SectionHeadingProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  darkMode: boolean;
}

const SectionHeading: FC<SectionHeadingProps> = ({
  icon: Icon,
  title,
  subtitle,
  darkMode,
}) => (
  <div className="mb-12 text-center md:text-left">
    <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
      <div
        className={`p-3 rounded-xl ${
          darkMode
            ? 'bg-emerald-500/10 text-emerald-400'
            : 'bg-emerald-100 text-emerald-600'
        }`}
      >
        <Icon size={24} />
      </div>
      <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
    </div>
    {subtitle && (
      <p
        className={`text-lg max-w-2xl ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}
      >
        {subtitle}
      </p>
    )}
  </div>
);

interface SkillCardProps {
  title: string;
  skills: string[];
  icon: LucideIcon;
  darkMode: boolean;
}

const SkillCard: FC<SkillCardProps> = ({ title, skills, icon: Icon, darkMode }) => (
  <div
    className={`p-6 rounded-2xl border transition-all duration-300 hover:shadow-lg
    ${
      darkMode
        ? 'bg-slate-800/50 border-slate-700 hover:border-emerald-500/50'
        : 'bg-white border-gray-200 hover:border-emerald-400'
    }`}
  >
    <div className="flex items-center gap-3 mb-4">
      <Icon
        className={darkMode ? 'text-emerald-400' : 'text-emerald-600'}
        size={20}
      />
      <h3 className="font-bold text-lg">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className={`px-3 py-1 text-xs font-medium rounded-full border
            ${
              darkMode
                ? 'bg-slate-900 border-slate-700 text-gray-300'
                : 'bg-gray-50 border-gray-200 text-gray-700'
            }`}
        >
          {skill}
        </span>
      ))}
    </div>
  </div>
);

interface ExperienceCardProps {
  job: ExperienceItem;
  darkMode: boolean;
}

const ExperienceCard: FC<ExperienceCardProps> = ({ job, darkMode }) => (
  <div
    className={`relative pl-8 pb-12 border-l-2 last:pb-0 
    ${darkMode ? 'border-slate-700' : 'border-gray-200'}`}
  >
    <div
      className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 
      ${
        darkMode
          ? 'bg-slate-900 border-emerald-500'
          : 'bg-white border-emerald-600'
      }`}
    />
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
      <h3 className="text-xl font-bold">{job.role}</h3>
      <span
        className={`text-sm font-mono px-2 py-1 rounded 
        ${
          darkMode
            ? 'bg-slate-800 text-emerald-400'
            : 'bg-gray-100 text-emerald-700'
        }`}
      >
        {job.period}
      </span>
    </div>

    <div className="flex items-center gap-2 mb-4 text-sm opacity-80">
      <Briefcase size={14} />
      <span>{job.company}</span>
      <span className="mx-1">•</span>
      <MapPin size={14} />
      <span>{job.location}</span>
    </div>

    <ul
      className={`space-y-2 mb-4 text-sm leading-relaxed list-disc list-outside ml-4
      ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
    >
      {job.achievements.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>

    <div className="flex flex-wrap gap-2">
      {job.tech.map((t) => (
        <span
          key={t}
          className={`text-xs px-2 py-1 rounded 
          ${
            darkMode
              ? 'bg-slate-800 text-gray-300'
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          {t}
        </span>
      ))}
    </div>
  </div>
);

interface ProjectCardProps {
  project: ProjectItem;
  darkMode: boolean;
}

const ProjectCard: FC<ProjectCardProps> = ({ project, darkMode }) => (
  <div
    className={`group rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1
    ${
      darkMode
        ? 'bg-slate-800/40 border-slate-700 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-900/20'
        : 'bg-white border-gray-200 hover:border-emerald-400 hover:shadow-lg'
    }`}
  >
    <div
      className={`h-48 w-full flex items-center justify-center relative overflow-hidden
      ${
        darkMode
          ? 'bg-gradient-to-br from-slate-800 to-slate-900'
          : 'bg-gradient-to-br from-gray-50 to-gray-100'
      }`}
    >
      <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity">
        <Code size={64} />
      </div>
      <div
        className={`z-10 p-3 rounded-xl border backdrop-blur-sm
        ${
          darkMode
            ? 'bg-slate-900/50 border-slate-700'
            : 'bg-white/50 border-gray-200'
        }`}
      >
        <h4 className="font-bold text-xl">{project.title}</h4>
      </div>
    </div>

    <div className="p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-bold text-lg group-hover:text-emerald-500 transition-colors">
          {project.title}
        </h3>
        <div className="flex gap-3">
          <a
            href={project.github}
            className="hover:text-emerald-500 transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href={project.link}
            className="hover:text-emerald-500 transition-colors"
          >
            <ExternalLink size={18} />
          </a>
        </div>
      </div>

      <p
        className={`text-sm mb-6 line-clamp-3 ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}
      >
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tech.map((tag) => (
          <span
            key={tag}
            className={`text-xs px-2 py-1 rounded font-medium border
            ${
              darkMode
                ? 'bg-emerald-900/10 border-emerald-900/20 text-emerald-400'
                : 'bg-emerald-50 border-emerald-100 text-emerald-700'
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

// --- MAIN LAYOUT ---

const Portfolio: FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId>('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections: SectionId[] = ['home', 'about', 'experience', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (
          element &&
          element.offsetTop <= scrollPosition &&
          element.offsetTop + element.offsetHeight > scrollPosition
        ) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: SectionId) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div
      className={`min-h-screen font-sans selection:bg-emerald-500/30 selection:text-emerald-500 
      ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-gray-50 text-slate-900'}`}
    >
      {/* NAVBAR */}
      <nav
        className={`fixed w-full z-50 border-b backdrop-blur-md transition-colors duration-300
        ${
          darkMode
            ? 'bg-slate-950/80 border-slate-800'
            : 'bg-white/80 border-gray-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => scrollToSection('home')}
            >
              <div
                className={`p-1.5 rounded-lg transition-colors ${
                  darkMode
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-emerald-100 text-emerald-600'
                }`}
              >
                <Terminal size={20} strokeWidth={3} />
              </div>
              <span className="text-lg font-bold tracking-tight group-hover:text-emerald-500 transition-colors">
                NIKHIL<span className="opacity-50">.DEV</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'About', 'Experience', 'Projects', 'Contact'].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() =>
                      scrollToSection(
                        item.toLowerCase() as SectionId
                      )
                    }
                    className={`text-sm font-medium transition-all hover:text-emerald-500
                    ${
                      activeSection === item.toLowerCase()
                        ? darkMode
                          ? 'text-emerald-400'
                          : 'text-emerald-600'
                        : darkMode
                        ? 'text-slate-400'
                        : 'text-slate-600'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
              <div
                className={`h-4 w-px ${
                  darkMode ? 'bg-slate-800' : 'bg-gray-300'
                }`}
              />
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-full transition-all
                  ${
                    darkMode
                      ? 'hover:bg-slate-800 text-yellow-400'
                      : 'hover:bg-gray-100 text-slate-600'
                  }`}
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden flex items-center gap-4">
              <button onClick={() => setDarkMode(!darkMode)}>
                {darkMode ? (
                  <Sun size={20} className="text-yellow-400" />
                ) : (
                  <Moon size={20} className="text-slate-600" />
                )}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            className={`md:hidden border-b ${
              darkMode
                ? 'bg-slate-900 border-slate-800'
                : 'bg-white border-gray-200'
            }`}
          >
            <div className="px-4 py-4 space-y-3">
              {['Home', 'About', 'Experience', 'Projects', 'Contact'].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() =>
                      scrollToSection(
                        item.toLowerCase() as SectionId
                      )
                    }
                    className="block w-full text-left py-2 font-medium text-lg hover:text-emerald-500"
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative pt-32 pb-20 px-4 min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background decorations */}
        <div
          className={`absolute top-0 left-1/4 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob
          ${darkMode ? 'bg-emerald-500' : 'bg-emerald-300'}`}
        />
        <div
          className={`absolute top-0 right-1/4 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000
          ${darkMode ? 'bg-blue-600' : 'bg-blue-300'}`}
        />

        <div className="max-w-5xl mx-auto text-center z-10">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-6 border
            ${
              darkMode
                ? 'bg-slate-900/50 border-emerald-500/30 text-emerald-400'
                : 'bg-white/50 border-emerald-200 text-emerald-700'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Open to Opportunities
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Hi, I'm{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">
              {PERSONAL_INFO.name}
            </span>
          </h1>

          <h2
            className={`text-2xl md:text-3xl font-medium mb-6 ${
              darkMode ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            {PERSONAL_INFO.title}
          </h2>

          <p
            className={`text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {PERSONAL_INFO.subtitle}. Focused on building scalable backend
            systems and performant web applications using Next.js and
            PostgreSQL.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all hover:shadow-lg hover:shadow-emerald-500/25 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              View Projects <ChevronDown size={18} />
            </button>

            <div className="flex items-center gap-4 mt-4 sm:mt-0">
              <a
                href={PERSONAL_INFO.social.github}
                className={`p-3 rounded-xl border transition-all hover:scale-110
                 ${
                   darkMode
                     ? 'bg-slate-900 border-slate-800 hover:border-emerald-500 text-slate-400 hover:text-emerald-400'
                     : 'bg-white border-gray-200 hover:border-emerald-500'
                 }`}
              >
                <Github size={22} />
              </a>
              <a
                href={PERSONAL_INFO.social.linkedin}
                className={`p-3 rounded-xl border transition-all hover:scale-110
                 ${
                   darkMode
                     ? 'bg-slate-900 border-slate-800 hover:border-emerald-500 text-slate-400 hover:text-emerald-400'
                     : 'bg-white border-gray-200 hover:border-emerald-500'
                 }`}
              >
                <Linkedin size={22} />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className={`p-3 rounded-xl border transition-all hover:scale-110
                 ${
                   darkMode
                     ? 'bg-slate-900 border-slate-800 hover:border-emerald-500 text-slate-400 hover:text-emerald-400'
                     : 'bg-white border-gray-200 hover:border-emerald-500'
                 }`}
              >
                <Mail size={22} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT & SKILLS */}
      <section
        id="about"
        className={`py-24 px-4 ${
          darkMode ? 'bg-slate-900/50' : 'bg-white'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            icon={User}
            title="About Me"
            subtitle="Passionate about clean code, system architecture, and solving complex data problems."
            darkMode={darkMode}
          />

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Text Content */}
            <div className="lg:col-span-1 space-y-6">
              <p
                className={`text-lg leading-relaxed ${
                  darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {PERSONAL_INFO.bio}
              </p>
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      darkMode
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-blue-100 text-blue-600'
                    }`}
                  >
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider opacity-70">
                      Location
                    </p>
                    <p className="font-medium">{PERSONAL_INFO.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      darkMode
                        ? 'bg-purple-500/20 text-purple-400'
                        : 'bg-purple-100 text-purple-600'
                    }`}
                  >
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider opacity-70">
                      Experience
                    </p>
                    <p className="font-medium">1 Year Commercial Exp.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tech Stack Grid */}
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
              <SkillCard
                title="Languages"
                skills={SKILLS.languages}
                icon={Code}
                darkMode={darkMode}
              />
              <SkillCard
                title="Frontend"
                skills={SKILLS.frontend}
                icon={Layers}
                darkMode={darkMode}
              />
              <SkillCard
                title="Backend"
                skills={SKILLS.backend}
                icon={Server}
                darkMode={darkMode}
              />
              <SkillCard
                title="Databases"
                skills={SKILLS.database}
                icon={Database}
                darkMode={darkMode}
              />
              <SkillCard
                title="DevOps & Cloud"
                skills={SKILLS.devops}
                icon={Cpu}
                darkMode={darkMode}
              />
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-24 px-4 max-w-4xl mx-auto">
        <SectionHeading
          icon={Briefcase}
          title="Work Experience"
          subtitle="My professional journey in software development and database optimization."
          darkMode={darkMode}
        />

        <div className="space-y-2">
          {EXPERIENCE.map((job) => (
            <ExperienceCard key={job.company + job.role} job={job} darkMode={darkMode} />
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className={`py-24 px-4 ${
          darkMode ? 'bg-slate-900/50' : 'bg-white'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            icon={Code}
            title="Featured Projects"
            subtitle="A selection of applications I've built using modern web technologies."
            darkMode={darkMode}
          />

          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                darkMode={darkMode}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-24 px-4 max-w-3xl mx-auto text-center"
      >
        <div
          className={`p-10 rounded-3xl border ${
            darkMode
              ? 'bg-gradient-to-b from-slate-900 to-slate-950 border-slate-800'
              : 'bg-white border-gray-200'
          }`}
        >
          <div
            className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-6
            ${
              darkMode
                ? 'bg-emerald-500/20 text-emerald-400'
                : 'bg-emerald-100 text-emerald-600'
            }`}
          >
            <Mail size={32} />
          </div>

          <h2 className="text-3xl font-bold mb-4">Let's work together</h2>
          <p
            className={`text-lg mb-8 max-w-xl mx-auto ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            I'm currently open for new opportunities. Whether you have a
            question or just want to say hi, I'll try my best to get back to
            you!
          </p>

          <a
            href="https://mail.google.com/mail/?view=cm&to=nikhilk9350@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all hover:scale-105"
          >
            <Send size={20} />
            Say Hello
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className={`py-8 text-center border-t ${
          darkMode
            ? 'bg-slate-950 border-slate-900 text-slate-500'
            : 'bg-gray-50 border-gray-200 text-gray-500'
        }`}
      >
        <div className="flex justify-center gap-6 mb-4">
          <a
            href={PERSONAL_INFO.social.github}
            className="hover:text-emerald-500 transition-colors"
          >
            <Github size={20} />
          </a>
          <a
            href={PERSONAL_INFO.social.linkedin}
            className="hover:text-emerald-500 transition-colors"
          >
            <Linkedin size={20} />
          </a>
        </div>
        <p className="text-sm">
          Designed & Built by Nikhil Kumar © {new Date().getFullYear()}
        </p>
        <p className="text-xs mt-2 opacity-50">
          Built with React &amp; Tailwind CSS
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;
