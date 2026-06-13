'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Menu,
  X,
  ArrowUp,
  Briefcase,
  Code2,
  User,
  Send,
  Download,
  Terminal,
  Cpu,
  Heart,
  FileText,
  BadgeAlert,
  Server,
  Layers,
  Sparkles,
  Search,
  CheckCircle2,
  Calendar,
  Building,
  GraduationCap
} from 'lucide-react';

// Form interface
interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Project structure
interface Project {
  id: string;
  title: string;
  category: 'web' | 'mobile' | 'design';
  categoryLabel: string;
  description: string;
  longDescription: string;
  tags: string[];
  image: string; // fallback pic seed or gradient
  links: {
    live: string;
    github: string;
  };
  metrics: {
    performance: string;
    accessibility: string;
    seo: string;
  };
  keyFeatures: string[];
}

const PROJECTS: Project[] = [
  {
    id: 'aethercloud',
    title: 'AetherCloud Global Cockpit',
    category: 'web',
    categoryLabel: 'Web Systems',
    description: 'High-performance global server monitoring dashboard with real-time analytics streaming and automatic multi-region cluster failovers.',
    longDescription: 'AetherCloud Cockpit is a high-availability cloud telemetry and management hub designed for scale. Featuring millisecond-level metric streaming, intelligent CPU heat-maps, custom WebQL parsing, and automated server-health fallback actions across AWS, GCP, and CloudSQL databases.',
    tags: ['Next.js 15', 'Tailwind v4', 'PostgreSQL', 'WebSockets', 'D3.js'],
    image: 'https://picsum.photos/seed/aether/800/600',
    links: { live: '#', github: '#' },
    metrics: { performance: '99%', accessibility: '100%', seo: '98%' },
    keyFeatures: [
      'Sub-100ms real-time metric visualizer utilizing custom WebSockets',
      'Configurable Alert Thresholds with persistent browser push notifications',
      'One-click multi-region Docker instance deployment and cluster orchestration',
      'Complete user permission groups with end-to-end audit tracking logs'
    ]
  },
  {
    id: 'neuronotes',
    title: 'NeuroNotes AI Assistant',
    category: 'mobile',
    categoryLabel: 'Mobile App',
    description: 'A cognitive mobile task organizer using on-device semantic clustering and vectors to automate contextual weekly schedules.',
    longDescription: 'NeuroNotes transforms fragmented daily thoughts into structured schedules. Powered by deep on-device classification models and server-side text parsing, the mobile assistant tracks contextual habits, builds smart workflows, and predicts optimal deep-work blocks.',
    tags: ['React Native', 'Expo', 'SQLite', 'Node-API', 'Framer-Motion'],
    image: 'https://picsum.photos/seed/neuro/800/600',
    links: { live: '#', github: '#' },
    metrics: { performance: '96%', accessibility: '98%', seo: '95%' },
    keyFeatures: [
      'Interactive voice note-taker powered by high-fidelity local models',
      'Graph view of connected notes with dynamic proximity clustering features',
      'Adaptive screen focus blocker triggering deep-work audio frequencies',
      'Full background sync with automatic offline file resolution engines'
    ]
  },
  {
    id: 'vortice',
    title: 'Vortice Audio Engine',
    category: 'design',
    categoryLabel: 'Visual Design',
    description: 'A fully responsive fluid web synthesizer and modular filter patchboard built with custom 2D Canvas oscilla-graphs.',
    longDescription: 'Vortice is a creative audio experimentation zone. It gives designers and sound engineers a modular pathboard node network supporting visual oscilla-graph analysis, dual low-pass filter knobs, precise pitch oscillators, and customizable ADSR wave envelopes.',
    tags: ['Web Audio API', 'HTML Canvas', 'TypeScript', 'Motion', 'Tailwind'],
    image: 'https://picsum.photos/seed/vortice/800/600',
    links: { live: '#', github: '#' },
    metrics: { performance: '98%', accessibility: '95%', seo: '97%' },
    keyFeatures: [
      'Fully reactive physical synthesizer keys with low latency audio routing',
      'Interactive Canvas-drawn audio frequency wave charts rendering at 60fps',
      'Interactive node wire-drag lines allowing custom audio wave modules routing',
      'WAV or MP3 preset download and instant browser share keys generation'
    ]
  },
  {
    id: 'spectreshield',
    title: 'Spectre API Shield Gateway',
    category: 'web',
    categoryLabel: 'Web Systems',
    description: 'Extreme concurrency reverse proxy console featuring dynamic key rotators and cryptographic rate limiting dials.',
    longDescription: 'Spectre Shield is an enterprise-grade gateway system protecting cloud workloads. Built to configure microservices security at peak load, the panel enables instant SSL policy upgrades, geo-fencing locks, cryptographically signed rate limits, and live threat tracing maps.',
    tags: ['Go-Lang', 'Redis', 'Docker-Env', 'Svelte/Next', 'gRPC'],
    image: 'https://picsum.photos/seed/spectre/800/600',
    links: { live: '#', github: '#' },
    metrics: { performance: '100%', accessibility: '96%', seo: '94%' },
    keyFeatures: [
      'Handles up to 50,000 requests/sec with custom distributed cache rotators',
      'Real-time geographic map highlighting active malicious injection blockades',
      'Instant JWT signing key rotation with zero down-time user drop outs',
      'Dynamic security rating scores calculating risk factors of active connections'
    ]
  }
];

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [loadPercentage, setLoadPercentage] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<'all' | 'web' | 'mobile' | 'design'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Resume Drawer State
  const [resumeOpen, setResumeOpen] = useState(false);
  
  // Custom contact form state
  const [form, setForm] = useState<ContactForm>({ name: '', email: '', subject: '', message: '' });
  const [formErrors, setFormErrors] = useState<Partial<ContactForm>>({});
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formProgressMsg, setFormProgressMsg] = useState('');
  const [accentHue, setAccentHue] = useState<'cyan' | 'purple' | 'cyanPurple' | 'emerald'>('cyan');

  // Trigger Preloader Progress
  useEffect(() => {
    const start = Date.now();
    const duration = 1800; // 1.8s progress + small fade wait
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setLoadPercentage(progress);
      if (progress >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setLoading(false);
        }, 300);
      }
    }, 25);
    return () => clearInterval(timer);
  }, []);

  // Update intersection observer to highlight navbar items
  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'skills', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation click hander
  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 76; // header space
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  // Form validator
  const validateForm = (): boolean => {
    const errors: Partial<ContactForm> = {};
    if (!form.name.trim()) errors.name = 'Please provide your full name.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      errors.email = 'An email address is required.';
    } else if (!emailRegex.test(form.email)) {
      errors.email = 'Please provide a valid email format.';
    }
    if (!form.subject.trim()) errors.subject = 'Please add a message topic or subject.';
    if (!form.message.trim()) {
      errors.message = 'Please type a brief note.';
    } else if (form.message.length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Fake beautiful submit logic
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setFormState('sending');
    const logs = [
      'Compiling payload nodes...',
      'Signing request with cryptographic hash...',
      'Routing to SMTP relay tunnel...',
      'Alex Rivera notification alert triggered! ⚡'
    ];

    for (let i = 0; i < logs.length; i++) {
      setFormProgressMsg(logs[i]);
      await new Promise((resolve) => setTimeout(resolve, 600));
    }

    setFormState('success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const filteredProjects = projectFilter === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === projectFilter);

  // Custom accent themes
  const accentClasses = {
    cyan: {
      text: 'text-brand-cyan',
      bg: 'bg-brand-cyan',
      border: 'border-brand-cyan',
      glow: 'text-glow-cyan shadow-brand-cyan/20',
      badge: 'bg-brand-cyan/10 text-brand-cyan border-brand-cyan/30',
      button: 'bg-brand-cyan hover:bg-cyan-400 text-slate-950 focus:ring-brand-cyan',
      gradient: 'from-brand-cyan/20 to-transparent'
    },
    purple: {
      text: 'text-brand-purple',
      bg: 'bg-brand-purple',
      border: 'border-brand-purple',
      glow: 'shadow-brand-purple/20 shadow-xl',
      badge: 'bg-brand-purple/10 text-brand-purple border-brand-purple/30',
      button: 'bg-brand-purple hover:bg-purple-400 text-white focus:ring-brand-purple',
      gradient: 'from-brand-purple/20 to-transparent'
    },
    cyanPurple: {
      text: 'text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-purple',
      bg: 'bg-gradient-to-r from-brand-cyan to-brand-purple',
      border: 'border-cyan-500',
      glow: 'shadow-cyan-500/20 shadow-xl',
      badge: 'bg-violet-950/45 text-cyan-300 border-violet-700/40',
      button: 'bg-gradient-to-r from-brand-cyan to-brand-purple hover:opacity-90 text-slate-950 font-semibold focus:ring-brand-cyan',
      gradient: 'from-brand-cyan/10 via-brand-purple/10 to-transparent'
    },
    emerald: {
      text: 'text-emerald-400',
      bg: 'bg-emerald-500',
      border: 'border-emerald-500',
      glow: 'shadow-emerald-500/20 shadow-xl',
      badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      button: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 focus:ring-emerald-500',
      gradient: 'from-emerald-500/20 to-transparent'
    }
  };

  const activeAccent = accentClasses[accentHue];

  return (
    <div className="min-h-screen flex flex-col relative select-none selection:bg-slate-800 bg-[#0f172a] text-slate-100 overflow-x-hidden">
      
      {/* 1. PROFESSIONAL PRELOADER */}
      <AnimatePresence>
        {loading && (
          <motion.div
            id="preloader"
            className="fixed inset-0 z-50 bg-[#0f172a] flex flex-col items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          >
            <div className="relative flex flex-col items-center max-w-sm w-full px-8">
              {/* Spinning / Glowing Geometric Emblem */}
              <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-brand-cyan/25"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                  className="absolute inset-[6px] rounded-xl border-2 border-brand-purple/35"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                />
                <span className="font-display font-bold text-2xl tracking-[0.2em] text-cyan-400 text-glow-cyan">
                  AR
                </span>
              </div>

              {/* Title and stats */}
              <motion.h3 
                className="font-display text-lg font-medium text-slate-250 tracking-wider mb-2 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Alex Rivera
              </motion.h3>
              
              <motion.p 
                className="text-xs text-slate-400 font-mono tracking-widest uppercase mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: 0.4 }}
              >
                Fullstack Systems Architect
              </motion.p>

              {/* Progress Bar Container */}
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden relative border border-slate-700/50">
                <motion.div
                  className="h-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${loadPercentage}%` }}
                  transition={{ ease: 'easeOut' }}
                />
              </div>

              {/* Percentage Indicator */}
              <div className="flex justify-between w-full mt-2 font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                <span>Initializing Modules</span>
                <span>{loadPercentage}%</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BACKGROUND DECORATIONS */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-80" />
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-glow-radial filter blur-[120px] pointer-events-none opacity-40 animate-pulse-slow" />
      <div className="absolute top-[60%] right-[15%] w-[450px] h-[450px] bg-radial from-brand-purple/10 to-transparent filter blur-[100px] pointer-events-none opacity-20" />

      {/* 2. STICKY HEADER & RESPONSIVE NAV */}
      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-[#0f172a]/90 border-b border-slate-800/80 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo / Brand Name */}
          <button 
            id="brand-logo"
            onClick={() => scrollTo('home')}
            className="flex items-center space-x-2 group focus:outline-none focus:ring-2 focus:ring-brand-cyan/40 rounded-lg p-1.5 cursor-pointer text-left"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#1e293b] to-slate-800 border border-slate-700/50 flex items-center justify-center group-hover:border-cyan-500/50 transition-colors">
              <span className="font-display font-bold text-sm tracking-wide text-cyan-400 group-hover:text-cyan-300 transition-colors">AR</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-sm tracking-tight text-white">Alex Rivera</span>
              <span className="block text-[10px] text-cyan-500/80 font-mono tracking-widest uppercase leading-3">Available for Hire</span>
            </div>
          </button>

          {/* Desktop Navigation Items */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-1 font-mono text-xs tracking-wider">
            {['home', 'about', 'projects', 'skills', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollTo(section)}
                className={`px-3.5 py-2 rounded-md transition-all relative capitalize font-medium ${
                  activeSection === section 
                    ? 'text-cyan-300 font-semibold bg-cyan-950/30' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                }`}
              >
                {section}
                {activeSection === section && (
                  <motion.div 
                    layoutId="activeUnderline" 
                    className="absolute bottom-0 left-2 right-2 h-[2px] bg-brand-cyan rounded-full shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}

            {/* Aesthetic Hue Controls */}
            <div className="h-4 w-[1px] bg-slate-800 mx-2" />
            <div className="flex items-center space-x-1.5 ml-2 border border-slate-800 bg-[#0f172a]/60 p-1 rounded-full">
              {(['cyan', 'purple', 'cyanPurple', 'emerald'] as const).map((hue) => {
                const colorMap = {
                  cyan: 'bg-cyan-500 outline-cyan-400',
                  purple: 'bg-purple-500 outline-purple-400',
                  cyanPurple: 'bg-gradient-to-r from-cyan-400 to-purple-500 outline-cyan-400',
                  emerald: 'bg-emerald-500 outline-emerald-400'
                };
                return (
                  <button
                    key={hue}
                    title={`Theme Accent: ${hue}`}
                    onClick={() => setAccentHue(hue)}
                    className={`w-3.5 h-3.5 rounded-full transition-all focus:outline-none cursor-pointer ${colorMap[hue]} ${
                      accentHue === hue ? 'scale-125 ring-2 ring-slate-800' : 'opacity-60 hover:opacity-100 scale-90'
                    }`}
                  />
                );
              })}
            </div>
          </nav>

          {/* Hamburger Menu Toggle */}
          <div className="flex items-center space-x-3 md:hidden">
            <div className="flex items-center space-x-1 border border-slate-800 bg-[#0f172a]/60 p-1 rounded-full mr-1.5">
              {(['cyan', 'purple', 'cyanPurple'] as const).map((hue) => {
                const colorMap = {
                  cyan: 'bg-cyan-500',
                  purple: 'bg-purple-500',
                  cyanPurple: 'bg-gradient-to-r from-cyan-400 to-purple-500'
                };
                return (
                  <button
                    key={hue}
                    onClick={() => setAccentHue(hue)}
                    className={`w-3 h-3 rounded-full ${colorMap[hue]} ${
                      accentHue === hue ? 'scale-110 ring-1 ring-slate-100' : 'opacity-60'
                    }`}
                  />
                );
              })}
            </div>
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-slate-700/60 bg-[#1e293b]/60 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-45 bg-[#0f172a]/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            {/* Nav Drawer */}
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-64 max-w-xs z-46 bg-[#1e293b] border-l border-slate-705 p-6 flex flex-col justify-between"
              initial={{ x: '100%' }}
              animate={{ x: '0%', transition: { type: 'spring', stiffness: 300, damping: 30 } }}
              exit={{ x: '100%', transition: { ease: 'easeInOut', duration: 0.2 } }}
            >
              <div className="mt-12 flex flex-col space-y-3">
                <p className="font-mono text-[10px] uppercase text-slate-500 tracking-widest mb-2 px-3">Navigate Space</p>
                {['home', 'about', 'projects', 'skills', 'contact'].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollTo(section)}
                    className={`flex items-center space-x-3 px-3.5 py-3 rounded-lg text-left transition-all relative capitalize font-medium ${
                      activeSection === section 
                        ? 'text-cyan-300 font-semibold bg-cyan-950/40 border border-cyan-800/20' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <span>{section}</span>
                  </button>
                ))}
              </div>

              {/* Drawer footer info */}
              <div className="border-t border-slate-800/60 pt-6">
                <span className="block font-display text-sm font-bold text-slate-100">Alex Rivera</span>
                <span className="block text-[11px] text-slate-400 font-mono mt-0.5 leading-relaxed">Lead Fullstack Systems Architect</span>
                <p className="text-[10px] text-slate-500 mt-4">SF Bay Area, CA / Seattle, WA</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MAIN CONTAINER */}
      <main className="flex-grow pt-18">

        {/* 3. HERO SECTION */}
        <section 
          id="home" 
          className="relative min-h-[calc(100vh-4.5rem)] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800/50"
        >
          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left Texts Info */}
            <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
              
              {/* Working Availability Glowing Ribbon */}
              <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-slate-705 bg-[#1e293b]/80 text-xs font-mono text-slate-305">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Active Collaboration State</span>
              </div>

              {/* Title & Headline */}
              <h1 className="font-display text-3xl sm:text-5xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                Architecting High-Scale <br className="hidden sm:inline" />
                <span className={activeAccent.text}>Systems & Web UX</span>
              </h1>

              {/* Core Subtitle Paragraph */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl font-sans">
                Greetings. I am a lead software engineer crafting high-performance digital ecosystems. I merge robust distributed backends with slick UX architectures to launch robust digital platforms.
              </p>

              {/* Stats highlights banner */}
              <div className="grid grid-cols-3 gap-6 py-4 border-y border-slate-800/80 w-full max-w-xl text-left">
                <div>
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-white leading-none">6+</span>
                  <span className="block font-mono text-[10px] text-slate-500 tracking-wider uppercase mt-1">Years Exp</span>
                </div>
                <div>
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-white leading-none">40+</span>
                  <span className="block font-mono text-[10px] text-slate-500 tracking-wider uppercase mt-1">SLA Builds</span>
                </div>
                <div>
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-white leading-none">99.9%</span>
                  <span className="block font-mono text-[10px] text-slate-500 tracking-wider uppercase mt-1">Uptime SLA</span>
                </div>
              </div>

              {/* Dynamic Call-To-Actions and Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
                <button
                  onClick={() => scrollTo('projects')}
                  className={`px-6 py-3.5 rounded-xl font-mono text-xs font-medium tracking-wider transition-all shadow-lg flex items-center justify-center space-x-2 cursor-pointer ${activeAccent.button}`}
                >
                  <Briefcase size={14} />
                  <span>View Projects</span>
                </button>
                <button
                  onClick={() => setResumeOpen(true)}
                  className="px-6 py-3.5 rounded-xl border border-slate-700/60 bg-[#1e293b] hover:bg-slate-800 font-mono text-xs font-medium tracking-wider text-slate-300 hover:text-white transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Download size={14} />
                  <span>Resume Insights</span>
                </button>
              </div>
            </div>

            {/* Right Interactive Tech Deck */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="relative w-full max-w-[340px] aspect-square rounded-3xl bg-[#1e293b] border border-slate-700/50 p-5 flex flex-col justify-between overflow-hidden shadow-2xl group">
                {/* Glowing border effects */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-cyan-500/10 to-transparent filter blur-md pointer-events-none group-hover:from-cyan-500/20 transition-all duration-500" />
                
                {/* Header tech-dock lines */}
                <div className="flex justify-between items-center font-mono text-[9px] text-slate-500">
                  <span>METADATA_DECK_V4</span>
                  <span className="text-emerald-400 font-bold px-2 py-0.5 rounded-sm bg-emerald-900/10 border border-emerald-800/30">ONLINE</span>
                </div>

                {/* Main avatar area */}
                <div className="relative w-44 h-44 mx-auto my-3 overflow-hidden rounded-full border border-slate-700/60 group-hover:border-cyan-500/30 transition-all shadow-lg">
                  <img
                    id="hero-avatar-img"
                    src="/avatar.jpg"
                    alt="Alex Rivera Profile Portrait"
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle sweep filter over image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/30 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Core Status Block */}
                <div className="bg-[#0f172a]/80 border border-slate-800/60 p-3 rounded-xl flex flex-col space-y-1 sm:space-y-1.5 font-mono text-[10px]">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Current Node:</span>
                    <span className="text-slate-350 text-right">San Francisco Office</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Working Spec:</span>
                    <span className="text-slate-350 text-right">Full-Stack Architect</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Contact Sync:</span>
                    <span className="text-cyan-400 hover:underline cursor-pointer" onClick={() => scrollTo('contact')}>svadithadinujaserasi...</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Smooth Scroll Indicator Bar */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 opacity-60">
            <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500">Vortice Scroll</span>
            <div className="w-5 h-8 border-2 border-slate-750 rounded-full p-1 flex justify-center">
              <motion.div
                className="w-1 h-2 bg-brand-cyan rounded-full"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </section>

        {/* 4. ABOUT SECTION */}
        <section 
          id="about" 
          className="py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-800/50 max-w-6xl mx-auto"
        >
          <div className="space-y-12">
            
            {/* Header Labels */}
            <div className="text-left max-w-2xl">
              <span className="font-mono text-[11px] font-bold text-cyan-400 tracking-widest block mb-1 uppercase">
                {'// 01. The Professional Bio'}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white capitalize">
                Software Engineering with Design Integrity
              </h2>
            </div>

            {/* Desktop Two-Columns Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start mt-8">
              
              {/* Left Column Narrative */}
              <div className="md:col-span-7 space-y-5 text-sm leading-relaxed text-slate-300 text-left font-sans">
                <p>
                  As an engineer, my mission is to build highly resilient digital structures. I develop architectures that balance visual beauty with operational performance. I do not construct templates; I produce clean, bespoke codebases crafted for longevity and security.
                </p>
                <p>
                  My experience ranges from bootstrapping responsive web setups to orchestrating Postgres clusters and implementing smart data endpoints. Throughout my tenure, I’ve established robust workflows at fast-paced tech startups and enterprise units alike.
                </p>
                <p>
                  Whether defining schema structures for massive databases, customizing Web Audio signal components, or tweaking modern layouts for pixel-precise rendering, I strive for meticulous craftsmanship in every line.
                </p>

                {/* Key Achievements/Highlights list */}
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-[#1e293b]/50 border border-slate-700/60">
                    <CheckCircle2 className="text-brand-cyan shrink-0 mt-0.5" size={16} />
                    <div>
                      <span className="block font-medium text-xs text-white">Full-Stack Fluency</span>
                      <span className="block text-[11px] text-slate-500 mt-0.5">Sleek React/Next setups mapped with Node/Postgres servers.</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-[#1e293b]/50 border border-slate-700/60">
                    <CheckCircle2 className="text-brand-purple shrink-0 mt-0.5" size={16} />
                    <div>
                      <span className="block font-medium text-xs text-white">Performance-First Mentality</span>
                      <span className="block text-[11px] text-slate-500 mt-0.5">Ensuring near-perfect Lighthouse scores and latency below 100ms.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column Visual Bento Info */}
              <div className="md:col-span-5 flex flex-col space-y-4">
                
                {/* Focus Area card */}
                <div className="bg-[#1e293b] border border-slate-705 rounded-2xl p-5 flex flex-col space-y-3 relative overflow-hidden text-left shadow-lg">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-brand-cyan/5 to-transparent filter blur-md pointer-events-none" />
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan" />
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">Engineering Philosophy</h4>
                  </div>
                  <ul className="space-y-2 font-sans text-xs text-slate-400">
                    <li className="flex items-center space-x-2">
                      <span className="font-mono text-[10px] text-cyan-400">01.</span>
                      <span>Separation of concerns over rapid hacks</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="font-mono text-[10px] text-cyan-400">02.</span>
                      <span>Deep caching layers to prevent redundant DB calls</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="font-mono text-[10px] text-cyan-400">03.</span>
                      <span>Strict type systems for robust compilation gates</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="font-mono text-[10px] text-cyan-400">04.</span>
                      <span>Empathetic user focus through custom feedback nodes</span>
                    </li>
                  </ul>
                </div>

                {/* Educational/Career timelines brief bento row */}
                <div className="bg-[#1e293b] border border-slate-705 rounded-2xl p-5 space-y-4 text-left shadow-lg">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-purple" />
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">Recent Milestones</h4>
                  </div>
                  
                  <div className="space-y-3 text-xs">
                    <div className="flex space-x-3 items-start">
                      <Building size={14} className="text-purple-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="block font-medium text-slate-200">Senior Dev — TechVortex Systems</span>
                        <span className="block text-[10px] text-slate-500 font-mono">2023 - Present</span>
                      </div>
                    </div>
                    <div className="flex space-x-3 items-start">
                      <Building size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="block font-medium text-slate-200">Full-Stack Engineer — CloudVibe Labs</span>
                        <span className="block text-[10px] text-slate-500 font-mono">2021 - 2023</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* 5. PROJECTS SECTION / FILTERABLE PORTFOLIO */}
        <section 
          id="projects" 
          className="py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-800/50 max-w-6xl mx-auto"
        >
          <div className="space-y-12">
            
            {/* Header area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="text-left">
                <span className="font-mono text-[11px] font-bold text-cyan-400 tracking-widest block mb-1 uppercase">
                  {'// 02. Interactive Catalog'}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Featured Digital Workpieces
                </h2>
              </div>

              {/* Filtering Controls */}
              <div className="flex flex-wrap gap-1.5 p-1 bg-[#1e293b]/80 border border-slate-705 rounded-xl max-w-max">
                {(['all', 'web', 'mobile', 'design'] as const).map((filter) => {
                  const filterLabels = {
                    all: 'All Projects',
                    web: 'Systems & Web',
                    mobile: 'Mobile',
                    design: 'UI & Visual'
                  };
                  return (
                    <button
                      key={filter}
                      onClick={() => setProjectFilter(filter)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all cursor-pointer ${
                        projectFilter === filter
                          ? 'bg-brand-cyan text-slate-950 font-semibold shadow-inner'
                          : 'text-slate-400 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {filterLabels[filter]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filtered Project Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    id={`project-card-${project.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="group relative bg-[#1e293b] border border-slate-705 rounded-2xl overflow-hidden cursor-pointer hover:border-slate-600/60 transition-all flex flex-col justify-between shadow-lg h-[400px]"
                    onClick={() => setSelectedProject(project)}
                  >
                    {/* Top image placeholder with color gradient overlay */}
                    <div className="relative h-44 w-full bg-[#0f172a] overflow-hidden border-b border-slate-800 flex items-center justify-center">
                      <img
                        src={project.image}
                        alt={`${project.title} Preview`}
                        className="absolute inset-0 w-full h-full object-cover grayscale brightness-[0.7] group-hover:scale-105 duration-500 transition-all filter brightness-90 group-hover:brightness-100 group-hover:grayscale-0"
                        referrerPolicy="no-referrer"
                      />
                      {/* Grid overlays on image */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-transparent to-transparent opacity-80" />
                      <div className="absolute top-3 right-3 font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded bg-[#0f172a]/80 border border-slate-700/50 text-cyan-400">
                        {project.categoryLabel}
                      </div>
                    </div>

                    {/* Bottom Card Content Info */}
                    <div className="p-5 flex-grow flex flex-col justify-between text-left">
                      <div className="space-y-2">
                        <h3 className="font-display font-bold text-lg text-white group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-slate-400 font-sans line-clamp-3 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Cards Footer */}
                      <div className="space-y-3 pt-3 mt-auto">
                        {/* Technology Badges */}
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span 
                              key={tag} 
                              className="text-[9px] font-mono tracking-wider text-slate-400 bg-[#0f172a] border border-slate-700 px-2 py-0.5 rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                          {project.tags.length > 3 && (
                            <span className="text-[9px] font-mono text-slate-500 px-1.5 py-0.5">
                              +{project.tags.length - 3} more
                            </span>
                          )}
                        </div>

                        {/* Interactive Click Indicator */}
                        <div className="flex items-center justify-between pt-1 border-t border-slate-800/55 font-mono text-[10px] text-cyan-400 group-hover:translate-x-1 duration-300 transition-transform">
                          <span>Review Architecture Insights</span>
                          <ExternalLink size={11} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 6. SKILLS SECTION */}
        <section 
          id="skills" 
          className="py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-800/50 max-w-6xl mx-auto"
        >
          <div className="space-y-12">
            
            {/* Header Info */}
            <div className="text-left">
              <span className="font-mono text-[11px] font-bold text-cyan-400 tracking-widest block mb-1 uppercase">
                {'// 03. Technology Stack & Gauges'}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Interactive Skill Vectors
              </h2>
            </div>

            {/* Structured Skill Grids */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

              {/* Frontend Card */}
              <div 
                id="skill-frontend"
                className="bg-[#1e293b] border border-slate-705 p-5 rounded-2xl flex flex-col justify-between text-left h-[260px] relative overflow-hidden shadow-lg group hover:border-cyan-500/20"
              >
                <div>
                  <div className="text-cyan-400 mb-3"><Layers size={22} /></div>
                  <h3 className="font-display font-bold text-base text-white">Frontend Visuals</h3>
                  <p className="text-[11px] text-slate-500 mt-1 font-sans">Crafting semantic React modules & responsive layouts.</p>
                </div>
                <div className="space-y-2 mt-4 font-mono text-[11px]">
                  <div className="space-y-1">
                    <div className="flex justify-between text-slate-400"><span>React / Next.js</span><span className="text-cyan-400">95%</span></div>
                    <div className="w-full bg-[#0f172a] h-1 rounded overflow-hidden"><div className="bg-brand-cyan h-full w-[95%]" /></div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-slate-400"><span>Tailwind CSS</span><span className="text-cyan-400">98%</span></div>
                    <div className="w-full bg-[#0f172a] h-1 rounded overflow-hidden"><div className="bg-brand-cyan h-full w-[98%]" /></div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-slate-400"><span>TypeScript (strict)</span><span className="text-cyan-400">92%</span></div>
                    <div className="w-full bg-[#0f172a] h-1 rounded overflow-hidden"><div className="bg-brand-cyan h-full w-[92%]" /></div>
                  </div>
                </div>
              </div>

              {/* Backend Card */}
              <div 
                id="skill-backend"
                className="bg-[#1e293b] border border-slate-705 p-5 rounded-2xl flex flex-col justify-between text-left h-[260px] relative overflow-hidden shadow-lg group hover:border-purple-500/20"
              >
                <div>
                  <div className="text-purple-400 mb-3"><Server size={22} /></div>
                  <h3 className="font-display font-bold text-base text-white">Core Backends</h3>
                  <p className="text-[11px] text-slate-500 mt-1 font-sans">Distributed databases, key rotators, caching relays.</p>
                </div>
                <div className="space-y-2 mt-4 font-mono text-[11px]">
                  <div className="space-y-1">
                    <div className="flex justify-between text-slate-400"><span>Node.js / Express</span><span className="text-purple-400">90%</span></div>
                    <div className="w-full bg-[#0f172a] h-1 rounded overflow-hidden"><div className="bg-brand-purple h-full w-[90%]" /></div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-slate-400"><span>PostgreSQL / Relational</span><span className="text-purple-400">88%</span></div>
                    <div className="w-full bg-[#0f172a] h-1 rounded overflow-hidden"><div className="bg-brand-purple h-full w-[88%]" /></div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-slate-400"><span>GraphQL API / REST</span><span className="text-purple-400">94%</span></div>
                    <div className="w-full bg-[#0f172a] h-1 rounded overflow-hidden"><div className="bg-brand-purple h-full w-[94%]" /></div>
                  </div>
                </div>
              </div>

              {/* Mobile / Engine Design Card */}
              <div 
                id="skill-systems"
                className="bg-[#1e293b] border border-slate-705 p-5 rounded-2xl flex flex-col justify-between text-left h-[260px] relative overflow-hidden shadow-lg group hover:border-emerald-500/20"
              >
                <div>
                  <div className="text-emerald-400 mb-3"><Cpu size={22} /></div>
                  <h3 className="font-display font-bold text-base text-white">Hybrid Mobile</h3>
                  <p className="text-[11px] text-slate-500 mt-1 font-sans">Multi-platform application engines with local DB caches.</p>
                </div>
                <div className="space-y-2 mt-4 font-mono text-[11px]">
                  <div className="space-y-1">
                    <div className="flex justify-between text-slate-400"><span>React Native / Expo</span><span className="text-emerald-400">85%</span></div>
                    <div className="w-full bg-[#0f172a] h-1 rounded overflow-hidden"><div className="bg-emerald-505 h-full w-[85%] bg-emerald-500" /></div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-slate-400"><span>Web Audio / MIDI</span><span className="text-emerald-400">81%</span></div>
                    <div className="w-full bg-[#0f172a] h-1 rounded overflow-hidden"><div className="bg-emerald-505 h-full w-[81%] bg-emerald-500" /></div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-slate-400"><span>HTML5 Canvas 2D</span><span className="text-emerald-400">87%</span></div>
                    <div className="w-full bg-[#0f172a] h-1 rounded overflow-hidden"><div className="bg-emerald-505 h-full w-[87%] bg-emerald-500" /></div>
                  </div>
                </div>
              </div>

              {/* Developer Operations Systems */}
              <div 
                id="skill-devops"
                className="bg-[#1e293b] border border-slate-705 p-5 rounded-2xl flex flex-col justify-between text-left h-[260px] relative overflow-hidden shadow-lg group hover:border-cyan-500/20"
              >
                <div>
                  <div className="text-cyan-400 mb-3"><Terminal size={22} /></div>
                  <h3 className="font-display font-bold text-base text-white">DevOps & Cloud</h3>
                  <p className="text-[11px] text-slate-500 mt-1 font-sans">Clustering setups, CI/CD orchestration & gateway rate dials.</p>
                </div>
                <div className="space-y-2 mt-4 font-mono text-[11px]">
                  <div className="space-y-1">
                    <div className="flex justify-between text-slate-400"><span>Docker Containers</span><span className="text-cyan-400">82%</span></div>
                    <div className="w-full bg-[#0f172a] h-1 rounded overflow-hidden"><div className="bg-brand-cyan h-full w-[82%]" /></div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-slate-400"><span>AWS S3 / Cloud Run</span><span className="text-cyan-400">85%</span></div>
                    <div className="w-full bg-[#0f172a] h-1 rounded overflow-hidden"><div className="bg-brand-cyan h-full w-[85%]" /></div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-slate-400"><span>CI/CD Actions</span><span className="text-cyan-400">88%</span></div>
                    <div className="w-full bg-[#0f172a] h-1 rounded overflow-hidden"><div className="bg-brand-cyan h-full w-[88%]" /></div>
                  </div>
                </div>
              </div>

            </div>

            {/* Secondary Badge Wrapper */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-6 font-mono text-xs">
              <span className="text-slate-500 uppercase tracking-widest mr-2 text-[10px]">Ecosystem Keywords:</span>
              {['Vite', 'Git', 'Yarn/NPM', 'Docker Compose', 'Figma UX', 'Drizzle SQL', 'Redux', 'Zustand', 'Vitest', 'Linting Gateways', 'Kubernetes Keys'].map((tag) => (
                <span key={tag} className="border border-slate-750 bg-[#0f172a] hover:bg-[#1e293b] transition-colors px-3 py-1.5 rounded-lg text-slate-400 hover:text-white">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 7. CONTACT SECTION */}
        <section 
          id="contact" 
          className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
        >
          <div className="space-y-12">
            
            {/* Header labels */}
            <div className="text-left">
              <span className="font-mono text-[11px] font-bold text-cyan-400 tracking-widest block mb-1 uppercase">
                {'// 04. Inquire Collaborations'}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Initiate Project Briefing
              </h2>
            </div>

            {/* Form grid layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
              
              {/* Left Column Information Cards */}
              <div className="lg:col-span-4 space-y-6 text-left font-mono text-xs">
                <p className="text-slate-400 leading-relaxed font-sans text-sm mb-4">
                  Feel free to dispatch an encrypted message. Whether you intent to evaluate system deployment, outline UI projects, or hire structural advisors, my terminals are active.
                </p>

                <div className="space-y-4 pt-1">
                  
                  {/* Email contact row */}
                  <div className="p-4 border border-slate-800 bg-[#1e293b]/60 rounded-xl flex items-start space-x-3">
                    <Mail className="text-brand-cyan shrink-0 mt-0.5" size={16} />
                    <div>
                      <span className="block text-slate-500 uppercase tracking-widest text-[9px] mb-1">Direct Tunnel</span>
                      <a 
                        href="mailto:svadithadinujaserasinghe@gmail.com" 
                        className="text-slate-200 hover:text-cyan-400 hover:underline break-all block"
                      >
                        svadithadinujaserasinghe@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Social contacts */}
                  <div className="p-4 border border-slate-800 bg-[#1e293b]/60 rounded-xl">
                    <span className="block text-slate-500 uppercase tracking-widest text-[9px] mb-3">Sync Social Vectors</span>
                    <div className="flex space-x-2">
                      <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-lg border border-slate-700 bg-[#0f172a] text-slate-400 hover:text-white hover:border-cyan-500/50 transition-colors"
                        title="GitHub Coordinates"
                        aria-label="GitHub Account"
                      >
                        <Github size={15} />
                      </a>
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-lg border border-slate-700 bg-[#0f172a] text-slate-400 hover:text-white hover:border-cyan-500/50 transition-colors"
                        title="LinkedIn Pipeline"
                        aria-label="LinkedIn Account"
                      >
                        <Linkedin size={15} />
                      </a>
                      <a
                        href="https://mail.com"
                        onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
                        className="p-2.5 rounded-lg border border-slate-700 bg-[#0f172a] text-slate-350 hover:text-white hover:border-cyan-500/50 transition-colors"
                        title="Direct Envelope"
                        aria-label="Contact Section"
                      >
                        <Mail size={15} />
                      </a>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-500 leading-relaxed font-sans">
                    * Typical response latency is below 4 business hours. Fully encrypted endpoints.
                  </p>
                </div>
              </div>

              {/* Right Column Custom Polished Form Component */}
              <div className="lg:col-span-8 bg-[#1e293b] border border-slate-705 p-6 sm:p-8 rounded-3xl relative shadow-2xl">
                
                {formState === 'sending' && (
                  <div className="absolute inset-0 z-20 bg-[#0f172a]/95 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-12 h-12 rounded-full border-2 border-slate-800/80 border-t-brand-cyan animate-spin mb-4" />
                    <span className="font-mono text-xs text-slate-400 animate-pulse">{formProgressMsg}</span>
                  </div>
                )}

                {formState === 'success' && (
                  <motion.div 
                    className="absolute inset-0 z-20 bg-[#0f172a] rounded-3xl flex flex-col items-center justify-center p-6 sm:p-10 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-950/20 border border-emerald-800/40 flex items-center justify-center text-emerald-400 mb-4">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="font-display font-bold text-lg text-white mb-2">Message Successfully Dispatched!</h3>
                    <p className="text-slate-400 text-xs font-sans max-w-sm leading-relaxed mb-6">
                      Thank you for initiating communication. Your project specification payload has bypassed all firewalls and resides safe in Alex Rivera’s inbox queue.
                    </p>
                    <button
                      onClick={() => setFormState('idle')}
                      className="px-5 py-2.5 bg-[#1e293b] hover:bg-slate-800 border border-slate-700 rounded-xl font-mono text-xs text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Acknowledge & Close
                    </button>
                  </motion.div>
                )}

                <form onSubmit={handleContactSubmit} className="space-y-4 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Input Box */}
                    <div className="space-y-1">
                      <label htmlFor="form-name" className="block font-mono text-[10px] uppercase tracking-widest text-slate-400">Full Identity / Name</label>
                      <input
                        id="form-name"
                        type="text"
                        placeholder="E.g., Jane Dev"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (formErrors.name) setFormErrors({ ...formErrors, name: undefined });
                        }}
                        className={`w-full bg-[#0f172a] border rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 placeholder:text-slate-600 font-sans transition-all ${
                          formErrors.name ? 'border-red-500/50 focus:ring-red-500/30' : 'border-slate-700 focus:border-cyan-500/50 focus:ring-brand-cyan/20'
                        }`}
                      />
                      {formErrors.name && (
                        <span className="block text-[10px] font-mono text-red-400 mt-1 flex items-center gap-1">
                          <BadgeAlert size={10} /> {formErrors.name}
                        </span>
                      )}
                    </div>

                    {/* Email Input Box */}
                    <div className="space-y-1">
                      <label htmlFor="form-email" className="block font-mono text-[10px] uppercase tracking-widest text-slate-400">Return Pipeline / Email</label>
                      <input
                        id="form-email"
                        type="email"
                        placeholder="E.g., client@systems.co"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (formErrors.email) setFormErrors({ ...formErrors, email: undefined });
                        }}
                        className={`w-full bg-[#0f172a] border rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 placeholder:text-slate-600 font-sans transition-all ${
                          formErrors.email ? 'border-red-500/50 focus:ring-red-500/30' : 'border-slate-700 focus:border-cyan-500/50 focus:ring-brand-cyan/20'
                        }`}
                      />
                      {formErrors.email && (
                        <span className="block text-[10px] font-mono text-red-400 mt-1 flex items-center gap-1">
                          <BadgeAlert size={10} /> {formErrors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div className="space-y-1">
                    <label htmlFor="form-subject" className="block font-mono text-[10px] uppercase tracking-widest text-slate-400">Project / Topic Subject</label>
                    <input
                      id="form-subject"
                      type="text"
                      placeholder="E.g., Scalable Dashboard Consultation"
                      value={form.subject}
                      onChange={(e) => {
                        setForm({ ...form, subject: e.target.value });
                        if (formErrors.subject) setFormErrors({ ...formErrors, subject: undefined });
                      }}
                      className={`w-full bg-[#0f172a] border rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 placeholder:text-slate-600 font-sans transition-all ${
                        formErrors.subject ? 'border-red-500/50 focus:ring-red-500/30' : 'border-slate-700 focus:border-cyan-500/50 focus:ring-brand-cyan/20'
                      }`}
                    />
                    {formErrors.subject && (
                      <span className="block text-[10px] font-mono text-red-400 mt-1 flex items-center gap-1">
                        <BadgeAlert size={10} /> {formErrors.subject}
                      </span>
                    )}
                  </div>

                  {/* Message Input Box */}
                  <div className="space-y-1">
                    <label htmlFor="form-message" className="block font-mono text-[10px] uppercase tracking-widest text-slate-400">Briefing Specification</label>
                    <textarea
                      id="form-message"
                      rows={5}
                      placeholder="E.g., We are looking to design and build a multi-region cloud dashboard system..."
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (formErrors.message) setFormErrors({ ...formErrors, message: undefined });
                      }}
                      className={`w-full bg-[#0f172a] border rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 placeholder:text-slate-600 font-sans transition-all ${
                        formErrors.message ? 'border-red-500/50 focus:ring-red-500/30' : 'border-slate-700 focus:border-cyan-500/50 focus:ring-brand-cyan/20'
                      }`}
                    />
                    {formErrors.message && (
                      <span className="block text-[10px] font-mono text-red-400 mt-1 flex items-center gap-1">
                        <BadgeAlert size={10} /> {formErrors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button Trigger */}
                  <div className="pt-2 flex justify-end">
                    <button
                      id="submit-form-btn"
                      type="submit"
                      className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-mono text-xs font-semibold tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer ${activeAccent.button}`}
                    >
                      <Send size={13} />
                      <span>Transmit Briefing</span>
                    </button>
                  </div>
                </form>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* 8. FOOTER SECTION */}
      <footer className="border-t border-slate-800 bg-[#0f172a] px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo brand & text */}
          <div className="text-center md:text-left space-y-2">
            <span className="font-display font-bold text-sm text-slate-100">Alex Rivera <span className="text-brand-cyan">.</span></span>
            <span className="block text-[11px] text-slate-500 font-mono tracking-wide leading-relaxed">
              Designed with complete dark-mode specifications and WCAG accessibility standards.
            </span>
          </div>

          {/* Social icons row */}
          <div className="flex space-x-4 items-center">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="GitHub">
              <Github size={16} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="LinkedIn">
              <Linkedin size={16} />
            </a>
            <span className="h-3 w-[1px] bg-slate-800" />
            
            {/* Smooth back to top link component */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-2 border border-slate-700/60 bg-[#1e293b] rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all flex items-center space-x-1.5 font-mono text-[10px] cursor-pointer"
              title="Go To Top"
            >
              <ArrowUp size={12} />
              <span>Scroll Top</span>
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto border-t border-slate-800/80 mt-8 pt-4 flex flex-col sm:flex-row justify-between text-[10px] text-slate-600 font-mono">
          <span>&copy; {new Date().getFullYear()} Alex Rivera. All Rights Reserved.</span>
          <span>SLA Latency Node: OK (200)</span>
        </div>
      </footer>


      {/* --- EXTRA DIALOG: PROJECT DETAILS MODAL --- */}
      <AnimatePresence>
        {selectedProject && (
          <>
            {/* Backdrop cover overlay */}
            <motion.div
              className="fixed inset-0 z-50 bg-[#0f172a]/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            />
            
            {/* Modal Box */}
            <motion.div
              id="project-detail-modal"
              className="fixed inset-x-4 bottom-4 md:inset-x-auto md:top-[12%] md:bottom-auto md:left-1/2 md:-translate-x-1/2 w-full max-w-2xl bg-[#1e293b] border border-slate-705 rounded-3xl z-51 overflow-hidden shadow-2xl p-6 sm:p-8 flex flex-col max-h-[85vh] overflow-y-auto"
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            >
              {/* Header Close triggers */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="font-mono text-[10px] text-cyan-400 block uppercase tracking-widest mb-1">Architecture Specification</span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white">{selectedProject.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 border border-slate-750 bg-[#0f172a] text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
                  aria-label="Close Modal"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Graphic metrics charts */}
              <div className="grid grid-cols-3 gap-3 mb-6 bg-[#0f172a] border border-slate-800/80 p-3 rounded-2xl font-mono text-center">
                <div className="p-2 bg-[#1e293b]/40 rounded-xl">
                  <span className="block text-[9px] text-slate-500 uppercase tracking-widest mb-1 font-mono">Performance</span>
                  <span className="block text-base font-bold text-emerald-400">{selectedProject.metrics.performance}</span>
                </div>
                <div className="p-2 bg-[#1e293b]/40 rounded-xl">
                  <span className="block text-[9px] text-slate-500 uppercase tracking-widest mb-1 font-mono">Accessibility</span>
                  <span className="block text-base font-bold text-cyan-400">{selectedProject.metrics.accessibility}</span>
                </div>
                <div className="p-2 bg-[#1e293b]/40 rounded-xl">
                  <span className="block text-[9px] text-slate-500 uppercase tracking-widest mb-1 font-mono">SEO Rate</span>
                  <span className="block text-base font-bold text-purple-400">{selectedProject.metrics.seo}</span>
                </div>
              </div>

              {/* Extended narrative descriptions */}
              <div className="space-y-6 text-xs text-slate-300 leading-relaxed font-sans text-left">
                <div>
                  <h4 className="font-mono text-[10px] text-slate-450 uppercase mb-2 tracking-widest font-bold">1. Brief Overview</h4>
                  <p>{selectedProject.longDescription}</p>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] text-slate-450 uppercase mb-2 tracking-widest font-bold">2. Architectural Capabilities & Features</h4>
                  <ul className="space-y-2">
                    {selectedProject.keyFeatures.map((feat, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-slate-350">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] text-slate-500 uppercase mb-2 tracking-widest font-bold">3. Core Stack Integration</h4>
                  <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px]">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1.5 bg-[#0f172a] border border-slate-750 rounded-lg text-slate-350 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal foot actions */}
              <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between gap-4 font-mono text-xs">
                <span className="text-slate-500 text-[10px]">Reference Codebases:</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => { setSelectedProject(null); alert('Demo pipeline active, routing sandbox endpoint...'); }}
                    className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl font-semibold flex items-center space-x-1.5 cursor-pointer"
                  >
                    <span>Inspect Live Demo</span>
                    <ExternalLink size={12} />
                  </button>
                  <button
                    onClick={() => { setSelectedProject(null); alert('Redirecting to Git secure cluster...'); }}
                    className="px-4 py-2.5 bg-[#0f172a] hover:bg-slate-800 border border-slate-750 text-slate-300 hover:text-white flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Github size={12} />
                    <span>View Repository</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>


      {/* --- EXTRA DIALOG: DYNAMIC INTERACTIVE RESUME HIGHLIGHTS DRAWER --- */}
      <AnimatePresence>
        {resumeOpen && (
          <>
            {/* Backdrop cover overlay */}
            <motion.div
              className="fixed inset-0 z-50 bg-[#0f172a]/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setResumeOpen(false)}
            />

            {/* Resume Drawer Box */}
            <motion.div
              id="resume-insights-drawer"
              className="fixed inset-y-0 right-0 w-full max-w-2xl bg-[#1e293b] border-l border-slate-705 z-51 overflow-hidden shadow-2xl p-6 sm:p-10 flex flex-col justify-between"
              initial={{ x: '100%' }}
              animate={{ x: '0%', transition: { type: 'spring', damping: 25, stiffness: 220 } }}
              exit={{ x: '100%', transition: { ease: 'easeInOut', duration: 0.25 } }}
            >
              {/* Top fixed heading control */}
              <div className="flex justify-between items-center pb-5 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <FileText className="text-cyan-400" size={18} />
                  <h3 className="font-display font-bold text-lg text-white">Dynamic Résumé Summary</h3>
                </div>
                <button
                  onClick={() => setResumeOpen(false)}
                  className="p-1.5 border border-slate-800 bg-[#0f172a] text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg cursor-pointer"
                  aria-label="Close Drawer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Scrollable highlights pane */}
              <div className="flex-grow my-6 overflow-y-auto pr-2 space-y-6 text-left no-scrollbar">
                
                {/* Intro section */}
                <div className="space-y-2">
                  <span className="font-mono text-[9px] text-cyan-400 uppercase tracking-widest block font-bold">Alex Rivera | SF Bay Area, CA</span>
                  <p className="font-sans text-xs text-slate-300 leading-relaxed">
                    Lead full-stack systems engineer and visual architect with over six years of engineering experience launching secure, low-latency, resilient web platforms of substantial complexity.
                  </p>
                </div>

                {/* Grid stats experience brief */}
                <div className="grid grid-cols-2 gap-4 pb-2 border-b border-slate-800/60 font-mono text-[10px]">
                  <div className="p-3 bg-[#0f172a]/40 border border-slate-750 rounded-xl">
                    <span className="block text-slate-500 mb-1">Primary Languages</span>
                    <span className="block text-slate-200">TypeScript, Go-lang, HTML5, Rust</span>
                  </div>
                  <div className="p-3 bg-[#0f172a]/40 border border-slate-750 rounded-xl">
                    <span className="block text-slate-500 mb-1">Architecture Strengths</span>
                    <span className="block text-slate-200">Next.js API proxy routes, Postgres SQL</span>
                  </div>
                </div>

                {/* Experience timelines */}
                <div className="space-y-4">
                  <h4 className="font-mono text-[10px] text-slate-450 uppercase tracking-widest font-bold flex items-center gap-1.5">
                    <Building size={11} className="text-cyan-400" />
                    <span>Timeline of Professional Works</span>
                  </h4>

                  <div className="relative border-l border-slate-800 ml-2 pl-4 space-y-5">
                    {/* Job block 1 */}
                    <div className="relative">
                      <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-brand-cyan border-2 border-slate-900" />
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-200">Senior Full-Stack Engineer</span>
                          <span className="text-[10px] text-slate-500 font-mono">2023 - PRESENT</span>
                        </div>
                        <span className="block font-mono text-[10px] text-cyan-400">TechVortex Systems</span>
                        <p className="font-sans text-slate-400 mt-1">
                          Refactored microservice dashboards serving up to 2 million active weekly connections. Designed automated schema migrations via Drizzle/Postgres configurations, reducing typical load latency queries by 45%.
                        </p>
                      </div>
                    </div>

                    {/* Job block 2 */}
                    <div className="relative">
                      <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-brand-purple border-2 border-slate-900" />
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-200">Full-Stack Consultant</span>
                          <span className="text-[10px] text-slate-500 font-mono">2021 - 2023</span>
                        </div>
                        <span className="block font-mono text-[10px] text-purple-400">CloudVibe Labs</span>
                        <p className="font-sans text-slate-400 mt-1">
                          Created modular React layouts and custom analytics components. Deployed secure key rotation policies and rate-limiters inside edge server routing nodes.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Education timline */}
                <div className="space-y-4 pt-2">
                  <h4 className="font-mono text-[10px] text-slate-450 uppercase tracking-widest font-bold flex items-center gap-1.5">
                    <GraduationCap size={12} className="text-purple-405 text-purple-450" />
                    <span>Academic Accolades</span>
                  </h4>

                  <div className="relative border-l border-slate-800 ml-2 pl-4">
                    <div className="relative">
                      <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-slate-700 border-2 border-slate-900" />
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-200">B.S. Computer Engineering & Visual Design</span>
                          <span className="text-[10px] text-slate-500 font-mono">2017 - 2021</span>
                        </div>
                        <p className="font-sans text-slate-400">Stanford University Honors Program</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Print / Simulated download buttons */}
              <div className="border-t border-slate-800 pt-5 flex items-center justify-between gap-3 font-mono text-xs">
                <span className="text-slate-500 text-[10px]">Rendered in PDF Engine v1.02</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => { window.print(); }}
                    className="px-4 py-2.5 bg-[#0f172a] hover:bg-slate-800 border border-slate-750 text-slate-350 hover:text-white rounded-xl flex items-center space-x-1.5 cursor-pointer"
                  >
                    <span>Send to Print</span>
                  </button>
                  <button
                    onClick={() => {
                      setResumeOpen(false);
                      alert('Custom CV Document generated successfully! Transmitting payload to local storage...');
                    }}
                    className={`px-4 py-2.5 rounded-xl font-semibold flex items-center space-x-1.5 cursor-pointer ${activeAccent.button}`}
                  >
                    <Download size={12} />
                    <span>Download CV</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
