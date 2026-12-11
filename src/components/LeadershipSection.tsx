import React from 'react';
import { motion } from 'framer-motion';

const campaignStats = [
  { value: '9', label: 'combined team members' },
  { value: '4', label: 'events promoted' },
  { value: '400+', label: 'new Instagram followers (approx.) during campaign' },
  { value: '1,500+', label: 'club Instagram followers' },
];

const executionHighlights = [
  'Coordinate a combined 9-member team.',
  'Plan promotional activities across four events.',
  'Lead content planning for reels, carousels and event announcements.',
  'Contribute to NIRMAAN, a national-level 24-hour hackathon campaign.',
];

export const LeadershipSection: React.FC = () => (
  <section
    id="leadership"
    className="relative overflow-hidden bg-black px-6 py-24 text-[#E8DFD8] selection:bg-[#cbb59d] selection:text-black sm:px-12 lg:px-20 lg:py-32"
  >
    <div className="pointer-events-none absolute -left-28 top-1/3 h-96 w-96 rounded-full bg-[#D4AF37]/5 blur-[150px]" />
    <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#8C6D4F]/10 blur-[140px]" />

    <div className="relative z-10 mx-auto w-full max-w-7xl">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-6 flex items-center gap-4"
      >
        <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]">
          03 / LEADERSHIP &amp; EXECUTION
        </span>
        <div className="h-px w-20 bg-linear-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
      </motion.div>

      <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <h2
            className="text-6xl leading-[0.82] tracking-tight uppercase sm:text-7xl lg:text-[7rem]"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-linear-to-b from-white via-[#D5CBC0] to-[#605448]">
              BEYOND
            </span>
            <span className="block text-transparent bg-clip-text bg-linear-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A]">
              THE CODE.
            </span>
          </h2>
        </motion.div>
        <p
          className="max-w-lg pb-1 text-sm font-light leading-7 text-[#A8988B] lg:col-span-5"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Leadership, marketing and operations—bringing people together and turning plans into well-executed events.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="mt-12 grid grid-cols-2 gap-px border border-[#8C6D4F]/30 bg-[#8C6D4F]/25 lg:grid-cols-4"
      >
        {campaignStats.map((stat) => (
          <div key={stat.label} className="min-h-36 bg-[#0D0B09] p-5 sm:p-7">
            <span
              className="block text-4xl text-[#F3DBB3] sm:text-5xl"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              {stat.value}
            </span>
            <span
              className="mt-2 block max-w-44 text-[9px] leading-5 tracking-[0.14em] uppercase text-[#A8988B]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden border border-[#8C6D4F]/40 bg-[#100D0B] p-7 sm:p-9 lg:col-span-5"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#D4AF37]/70 to-transparent" />
          <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#D4AF37]">
            MARKETING / SOCIAL MEDIA
          </span>
          <h3
            className="mt-5 text-4xl leading-none text-white sm:text-5xl"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            CODING CLUB, BMSIT
          </h3>
          <p
            className="mt-3 text-sm text-[#F3DBB3]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Marketing Team Lead &amp; Social Media Team Head
          </p>
          <p
            className="mt-5 text-xs leading-6 text-[#A8988B]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Coordinating the team’s promotional work and shaping how events show up across social channels.
          </p>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="border border-[#8C6D4F]/30 bg-[#090807]/80 p-7 sm:p-9 lg:col-span-7"
        >
          <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#8C6D4F]">
            HOW THE WORK GETS DONE
          </span>
          <ul className="mt-5 space-y-4">
            {executionHighlights.map((highlight, index) => (
              <li key={highlight} className="flex gap-4 text-xs leading-6 text-[#C4B5A5]">
                <span className="shrink-0 font-mono text-[#D4AF37]">0{index + 1}</span>
                <span style={{ fontFamily: "'Montserrat', sans-serif" }}>{highlight}</span>
              </li>
            ))}
          </ul>
        </motion.article>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-[#8C6D4F]/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#8C6D4F]">
          ALSO INVOLVED IN
        </span>
        <p
          className="text-xs leading-6 text-[#BDB0A4]"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Pan-IIT volunteering <span className="text-[#D4AF37]">/</span> 1M1B Workplace Experience team lead <span className="text-[#D4AF37]">/</span> Event coordination
        </p>
      </div>
    </div>
  </section>
);

export default LeadershipSection;
