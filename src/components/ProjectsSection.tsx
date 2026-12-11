import React from 'react';
import { motion } from 'framer-motion';
import ScrollStack, { ScrollStackItem } from './ScrollStack';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  githubUrl: string;
  tech: string[];
  metrics: { label: string; value: string }[];
}

const projects: Project[] = [
  {
    number: '01',
    title: 'OrganChain',
    category: 'BLOCKCHAIN / MEDTECH PLATFORM',
    description:
      'Decentralized medical platform for hospital transplant coordinators, combining AI organ compatibility matching, Ethereum allocation ledgers, real-time IoT cold-chain telemetry, and HIPAA/GDPR-focused privacy controls.',
    githubUrl: 'https://github.com/Sneham-06/Organchain',
    tech: [
      'Next.js 14',
      'React 18',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Solidity',
      'Ethereum Sepolia',
      'Ethers.js',
      'Supabase',
      'PostgreSQL',
      'JWT',
    ],
    metrics: [
      { label: 'MATCHING', value: 'AI Compatibility Engine' },
      { label: 'LEDGER', value: 'Ethereum Sepolia' },
      { label: 'TRACKING', value: 'Live IoT Cold-Chain' },
    ],
  },
  {
    number: '02',
    title: 'AyurTrace',
    category: 'AI / BLOCKCHAIN BOTANICAL SUPPLY CHAIN',
    description:
      'AyurTrace is a blockchain-backed botanical authentication platform that verifies medicinal herbs from farm origin to consumer, using AI vision classification, geofencing, anti-cloning fingerprinting, and compliance-grade traceability controls.',
    githubUrl: 'https://github.com/Sneham-06/AyurTrace.git',
    tech: [
      'Next.js 14',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'Python 3.11',
      'SQLite',
      'Solidity',
      'Web3.py',
      'Gemini 1.5 Flash',
      'Pillow',
    ],
    metrics: [
      { label: 'AI', value: 'Vision + GeoCheck' },
      { label: 'BLOCKCHAIN', value: 'Immutable Ledger' },
      { label: 'VERIFY', value: 'SHA-256 Fingerprint' },
    ],
  },
  {
    number: '03',
    title: 'AstraConvoy',
    category: 'AI / DEFENCE & THREAT INTELLIGENCE',
    description:
      'AstraConvoy is a high-precision military logistics platform. It leverages rule-based AI to optimize convoy routes, predict multi-factor threats, and manage mission-critical deployments with zero-latency emergency response.',
    githubUrl: 'https://github.com/Sneham-06/Astroconvoyy.git',
    tech: [
      'Next.js 15',
      'TypeScript',
      'Flask',
      'Python',
      'SQLite',
      'OpenAI API',
      'NLP',
      'Haversine Routing',
      'Docker',
      'JWT',
    ],
    metrics: [
      { label: 'PLATFORMS', value: 'Web Application' },
      { label: 'ENGINE', value: 'OpenAI NLP / GPT' },
      { label: 'PIPELINE', value: 'Auto-SOS & Reroute' },
    ],
  },
  {
    number: '04',
    title: 'MPLAD Anomaly & Fraud Detection',
    category: 'AI / FRAUD DETECTION PLATFORM',
    description:
      'Prototype for SIH26102 — AI-based anomaly and fraud detection in the MPLAD scheme. It ingests public project data, flags suspicious entries using rule-based logic plus an Isolation Forest model, and surfaces explainable risk insights for auditors.',
    githubUrl: 'https://github.com/Deepthit-23/SIH_THE_ACE.git',
    tech: [
      'Python 3.11',
      'FastAPI',
      'SQLAlchemy',
      'PostgreSQL 16',
      'scikit-learn',
      'React 18',
      'Tailwind CSS',
      'Recharts',
      'Docker Compose',
      'JWT',
    ],
    metrics: [
      { label: 'MODEL', value: 'Isolation Forest' },
      { label: 'SCORE', value: 'Rule + ML Hybrid' },
      { label: 'AUDIT', value: 'Hash-Chain Verification' },
    ],
  },
  {
    number: '05',
    title: 'FarmConnect',
    category: 'FULL STACK / AGRICULTURE NETWORK',
    description:
      'FarmConnect is a full-stack web application that connects farmers and consumers directly, enabling product browsing, transaction tracking, market access, and regional language support for Indian users.',
    githubUrl: 'https://github.com/Sneham-06/farmconnect.git',
    tech: [
      'React + Vite',
      'React Router',
      'Tailwind CSS',
      'i18next',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'JWT',
      'Mongoose',
      'Render',
    ],
    metrics: [
      { label: 'ROLES', value: 'Farmer / Consumer' },
      { label: 'LANGUAGE', value: 'EN / HI / KN / TE' },
      { label: 'DEPLOYMENT', value: 'Render + MongoDB' },
    ],
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="work"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-20 pb-32 px-6 sm:px-12 lg:px-20"
    >
      {/* Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-xl h-144 bg-[#D4AF37]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-120 h-120 bg-[#8C6D4F]/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="relative z-10 w-full mx-auto max-w-7xl">
        
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center mb-5 space-x-4"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            02 / SELECTED WORK
          </span>
          <div className="w-20 h-px bg-linear-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between mb-16 md:flex-row md:items-end"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-linear-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              SELECTED WORKS.
            </span>
            <span className="block text-transparent bg-clip-text bg-linear-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              ENGINEERED VALUE.
            </span>
          </h2>

          <p
            className="text-xs sm:text-sm font-light text-[#A8988B] max-w-sm mt-4 md:mt-0 leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Scroll down to unfold the system architecture cards. Each platform was built to solve complex operational challenges.
          </p>
        </motion.div>

        {/* React Bits Stacking Deck */}
        {/* React Bits Stacking Deck */}
<ScrollStack
  itemDistance={20}
  itemScale={0.035}
  itemStackDistance={28}
  stackPosition="15%"
  scaleEndPosition="6%"
  baseScale={0.88}
  useWindowScroll={true}
>
          {projects.map((project) => (
            <ScrollStackItem key={project.title}>
              <div className="relative w-full rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-8 sm:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-colors duration-500 hover:border-[#D4AF37]">
                
                {/* Top Gold Border Light Flare */}
                <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

                {/* Corner Minimal L-Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />

                {/* Big Background Watermark Number */}
                <span
                  className="absolute -bottom-6 -right-3 text-8xl sm:text-9xl font-bold text-[#EAD8C7]/5 select-none pointer-events-none leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {project.number}
                </span>

                {/* Content Grid */}
                <div className="relative z-10 grid items-start grid-cols-1 gap-8 lg:grid-cols-12">
                  
                  {/* Left Column (7 Cols) */}
                  <div className="flex flex-col justify-between lg:col-span-7">
                    <div>
                      <div className="flex items-center mb-4 space-x-3">
                        <span className="text-xs font-mono font-bold text-[#D4AF37]">
                          {project.number} //
                        </span>
                        <span className="text-[10.5px] font-mono tracking-[0.25em] uppercase text-[#A8988B]">
                          {project.category}
                        </span>
                      </div>

                      <h3
                        className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[0.9]"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-xs sm:text-sm md:text-[14px] font-light text-[#BDB0A4] leading-[1.85] tracking-wide mb-8 max-w-2xl"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-[#8C6D4F]/25">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-all duration-300"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-6 lg:border-l lg:border-[#8C6D4F]/25">
                    <div className="space-y-3">
                      <span className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#8C6D4F] block mb-2">
                        // ARCHITECTURE METRICS
                      </span>
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-sm border border-[#8C6D4F]/25 bg-[#050403] flex items-center justify-between"
                        >
                          <span className="text-[10px] font-mono text-[#A8988B]">
                            {m.label}
                          </span>
                          <span className="text-[11px] font-mono font-medium text-[#F7E7C4]">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-3 px-6 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)]"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      <span>VIEW ON GITHUB</span>
                      <span className="text-xs">↗</span>
                    </a>
                  </div>

                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>

        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="relative mt-20 overflow-hidden border border-[#8C6D4F]/45 bg-[#0E0C0A] p-7 sm:p-10 lg:p-14"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#D4AF37]/80 to-transparent" />
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#D4AF37]/5 blur-[100px]" />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#D4AF37]">
                FIELD NOTE / NON-TECHNICAL CASE STUDY
              </span>
              <h3
                className="mt-5 text-5xl leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                NIRMAAN 2026
                <span className="mt-2 block text-transparent bg-clip-text bg-linear-to-r from-[#F7E7C4] via-[#C99E5D] to-[#8C6D4F]">
                  CAMPAIGN IN MOTION.
                </span>
              </h3>
              <p
                className="mt-6 max-w-2xl text-sm font-light leading-7 text-[#BDB0A4]"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Promoting a national-level 25-hour hackathon through coordinated content, social media creatives, reels, announcements and team activities.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {['CAMPAIGN PLANNING', 'TEAM COORDINATION', 'EVENT PROMOTION', 'AUDIENCE GROWTH', 'COMMUNICATION'].map((topic) => (
                  <span
                    key={topic}
                    className="border border-[#8C6D4F]/40 bg-[#16120E] px-3 py-2 text-[9px] tracking-[0.15em] text-[#E8D7C5]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 border-t border-[#8C6D4F]/25 pt-7 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#8C6D4F]">
                  ROLE / CODING CLUB, BMSIT
                </span>
                <p
                  className="mt-3 text-xl leading-relaxed text-[#F3DBB3]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Core Organising Team · Anchor · Marketing Team Lead
                </p>
                <p
                  className="mt-3 text-xs leading-6 text-[#A8988B]"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Led promotional execution with the club’s marketing and social media teams.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-[#8C6D4F]/25 pt-5">
                <div>
                  <span className="block text-3xl text-[#F7E7C4]" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>~400</span>
                  <span className="text-[9px] tracking-[0.14em] uppercase text-[#A8988B]">new followers during NIRMAAN campaign</span>
                </div>
                <div>
                  <span className="block text-3xl text-[#D4AF37]" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>1,500+</span>
                  <span className="text-[9px] tracking-[0.14em] uppercase text-[#A8988B]">club Instagram followers</span>
                </div>
              </div>

              <a
                href="https://www.mlsakiit.com/events"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-3 border-b border-[#D4AF37]/50 pb-2 text-[10px] tracking-[0.2em] uppercase text-[#F3DBB3] transition-colors hover:text-white"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                EXPLORE EVENT PAGE <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </motion.article>

      </div>
    </section>
  );
};

export default ProjectsSection;