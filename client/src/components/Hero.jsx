import { ArrowRight, Mail } from 'lucide-react';
import profileImage from '../assets/images/ProfileImg.webp';
import { CORE_STACK, PERSONAL_INFO } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-28 lg:min-h-screen lg:flex lg:items-center lg:pt-32"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.15em] text-[#2de2e6]">
                <span className="w-2 h-2 tech-pulse bg-[#3ef0a5] shrink-0" />
                <span>{PERSONAL_INFO.availability}</span>
              </div>
            </Reveal>

            <Reveal delay={90} className="flex items-center gap-4 lg:hidden">
              <div className="w-44 h-[232px] sm:w-56 sm:h-[300px] md:w-72 md:h-[384px] shrink-0 p-1 bg-gradient-to-b from-cyan-400/35 via-emerald-400/12 to-blue-400/20 shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
                <img
                  src={profileImage}
                  alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-2 min-w-0">
                <p className="font-mono text-xs sm:text-base text-[#8fffd0]">
                  <span className="text-slate-500 mr-2">//</span>Hi, I'm {PERSONAL_INFO.nickname}
                </p>
                <p className="font-display font-bold text-lg sm:text-2xl text-white leading-tight">
                  {PERSONAL_INFO.name}
                </p>
                <p className="font-mono text-xs uppercase tracking-wider text-[#2de2e6]">
                  {PERSONAL_INFO.role}
                </p>
              </div>
            </Reveal>

            <Reveal delay={120} className="space-y-4">
              <p className="hidden lg:block font-mono text-base text-[#8fffd0]">
                <span className="text-slate-500 mr-2">//</span>Hi, I'm {PERSONAL_INFO.shortName}
              </p>
              <h1 className="font-display font-bold tracking-[-0.04em]">
                <span className="block text-[2.4rem] leading-[1.05] sm:text-[3.5rem] lg:text-[3.9rem] xl:text-[4.4rem] 2xl:text-[5.25rem] bg-gradient-to-r from-white via-[#dffcff] to-[#2de2e6] bg-clip-text text-transparent tech-gradient-text">
                  Web Developer
                </span>
                <span className="block mt-2.5 text-[1.45rem] leading-[1.2] sm:text-[2rem] lg:text-[2.15rem] xl:text-[2.45rem] 2xl:text-[2.9rem] font-medium text-slate-200 tracking-[-0.02em]">
                  Building websites that{' '}
                  <span className="text-[#3ef0a5] font-bold">work for your business.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="font-body text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-xl">
                {PERSONAL_INFO.tagline}
              </p>
            </Reveal>

            <Reveal delay={270} className="flex flex-wrap gap-2">
              {CORE_STACK.map((tech, index) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/[0.03] border border-cyan-300/10 text-xs sm:text-sm font-medium text-slate-200"
                >
                  <span
                    className={`w-1.5 h-1.5 ${
                      index % 2 === 0
                        ? 'bg-[#2de2e6] shadow-[0_0_8px_rgba(45,226,230,0.8)]'
                        : 'bg-[#3ef0a5] shadow-[0_0_8px_rgba(62,240,165,0.8)]'
                    }`}
                  />
                  {tech}
                </span>
              ))}
            </Reveal>

            <Reveal delay={340} className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#work"
                className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 font-semibold text-sm sm:text-base text-[#042a28] bg-gradient-to-r from-[#2de2e6] to-[#53f0d0] hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(45,226,230,0.28)] transition-all"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 font-medium text-sm sm:text-base text-slate-100 bg-white/[0.03] border border-cyan-300/20 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06] transition-all"
              >
                <Mail className="w-4 h-4 text-[#2de2e6]" />
                Contact Me
              </a>
            </Reveal>

            <Reveal delay={410} className="grid grid-cols-3 gap-3 sm:gap-6 border-y border-cyan-300/10 py-6">
              <div>
                <p className="font-display font-bold text-base sm:text-xl lg:text-2xl text-white">
                  4<span className="text-[#2de2e6]">+</span>
                </p>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-1 leading-snug">Projects built</p>
              </div>
              <div>
                <p className="font-display font-bold text-base sm:text-xl lg:text-2xl text-white">Full-Stack</p>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-1 leading-snug">Web &amp; AI solutions</p>
              </div>
              <div>
                <p className="font-display font-bold text-base sm:text-xl lg:text-2xl text-white">Remote</p>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-1 leading-snug">Available worldwide</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={240} className="hidden lg:flex lg:col-span-5 justify-center lg:justify-end">
            <div className="relative w-full max-w-[350px] p-1.5 bg-gradient-to-b from-cyan-400/35 via-emerald-400/12 to-blue-400/20 shadow-[0_32px_80px_rgba(0,0,0,0.5)]">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#0a1424]">
                <img
                  src={profileImage}
                  alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`}
                  className="w-full h-full object-cover object-top"
                  fetchPriority="high"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#060d1a]/95 via-[#060d1a]/45 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-display font-bold text-base text-white">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#7cf6ff] mt-1">
                      {PERSONAL_INFO.role}
                    </p>
                    <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                      aka {PERSONAL_INFO.nickname}
                    </p>
                  </div>
                  <span
                    className="w-2.5 h-2.5 tech-pulse bg-[#3ef0a5] shrink-0 mb-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
