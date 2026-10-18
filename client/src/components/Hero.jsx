import { useState, useEffect } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Laptop,
  CheckCircle2,
} from 'lucide-react';
import { HERO_ROTATING_PHRASES, PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('preview');

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_ROTATING_PHRASES.length);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[92vh] flex items-center pt-28 pb-16 lg:py-32 overflow-hidden">
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] h-[450px] bg-gradient-to-tr from-indigo-600/15 via-purple-600/10 to-cyan-500/10 rounded-full blur-[130px] pointer-events-none -z-10 animate-pulse-glow"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-5 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none -z-10" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-medium">
                {PERSONAL_INFO.availability}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-[4.2rem] tracking-[-0.03em] leading-[1.08] text-white">
                Designing &amp; building{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-cyan-300">
                  refined web applications
                </span>{' '}
                for growing businesses.
              </h1>

              <div className="h-9 sm:h-10 flex items-center overflow-hidden">
                <div className="flex items-center gap-2 text-sm sm:text-base font-mono text-cyan-400">
                  <span className="text-slate-500 select-none">→</span>
                  <span
                    key={phraseIndex}
                    className="inline-block transition-all duration-500 font-medium"
                  >
                    {HERO_ROTATING_PHRASES[phraseIndex]}
                  </span>
                </div>
              </div>
            </div>

            <p className="font-body text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Hello, I am <span className="text-white font-medium">Oluwadare Marvellous</span>. I translate business goals into responsive websites and interactive web applications—focusing on intuitive interfaces, clean code, and practical functionality across modern web stacks.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-xl shadow-indigo-600/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Explore Featured Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-white/[0.2] transition-all duration-200"
              >
                <span>Discuss a Project</span>
                <span className="text-slate-400 text-xs">💬</span>
              </a>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-400 font-mono">
              <span className="uppercase text-slate-500 tracking-wider">Core Tooling:</span>
              <div className="flex flex-wrap items-center gap-2 text-slate-300">
                {['React', 'Tailwind CSS', 'Node.js', 'REST APIs', 'MongoDB', 'HTML5 & CSS3'].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-[11px] font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-75" />

            <div className="relative glow-card rounded-2xl overflow-hidden border border-white/10 bg-[#0d1017]/90 shadow-2xl">
              <div className="flex items-center justify-between px-4 py-3 bg-[#0a0d14] border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400 hidden sm:inline">
                    oluwadare-marvellous.dev
                  </span>
                </div>

                <div className="flex items-center gap-1 bg-white/[0.04] p-0.5 rounded-lg border border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => setActiveTab('preview')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      activeTab === 'preview'
                        ? 'bg-indigo-600/80 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('code')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      activeTab === 'code'
                        ? 'bg-indigo-600/80 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Code
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-6 min-h-[340px] flex flex-col justify-between">
                {activeTab === 'preview' ? (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-slate-900/60 border border-indigo-500/20 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono text-indigo-400 font-medium uppercase tracking-wider">
                          Web Engineering
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3" /> Ready for Production
                        </span>
                      </div>
                      <h3 className="font-display font-semibold text-lg text-white">
                        Clean Architecture &amp; Fluid Interfaces
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Crafting purpose-built web portals, ordering systems, and institutional sites with optimized assets and clean component separation.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                        <span className="text-xs font-medium text-slate-200 block">Performance Focused</span>
                        <span className="text-[11px] text-slate-400">Zero unnecessary bloat</span>
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                        <span className="text-xs font-medium text-slate-200 block">Mobile Responsive</span>
                        <span className="text-[11px] text-slate-400">Tested across viewports</span>
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                        <span className="text-xs font-medium text-slate-200 block">REST Integration</span>
                        <span className="text-[11px] text-slate-400">Structured data flow</span>
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                        <span className="text-xs font-medium text-slate-200 block">Client Focused</span>
                        <span className="text-[11px] text-slate-400">Tailored to exact goals</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="font-mono text-xs text-slate-300 space-y-1 bg-black/40 p-4 rounded-xl border border-white/[0.06] overflow-x-auto">
                    <p className="text-purple-400">// Oluwadare Marvellous — Core Stack</p>
                    <p>
                      <span className="text-indigo-400">const</span> developer = &#123;
                    </p>
                    <p className="pl-4">
                      name: <span className="text-emerald-300">'Oluwadare Marvellous'</span>,
                    </p>
                    <p className="pl-4">
                      role: <span className="text-emerald-300">'Web Developer'</span>,
                    </p>
                    <p className="pl-4">
                      stack: [
                      <span className="text-cyan-300">'React'</span>,{' '}
                      <span className="text-cyan-300">'Tailwind CSS'</span>,{' '}
                      <span className="text-cyan-300">'Node.js'</span>,{' '}
                      <span className="text-cyan-300">'REST APIs'</span>,{' '}
                      <span className="text-cyan-300">'MongoDB'</span>],
                    </p>
                    <p className="pl-4">
                      mission: <span className="text-amber-300">'Practical functionality with thoughtful design'</span>,
                    </p>
                    <p>&#125;;</p>
                  </div>
                )}

                <div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Laptop className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Responsive Frontend Engineer</span>
                  </div>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                  >
                    <span>View Projects</span>
                    <ArrowDown className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
