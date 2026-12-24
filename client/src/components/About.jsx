import { QUICK_INFO, PERSONAL_INFO } from '../data/portfolioData';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 scroll-mt-20 border-t border-cyan-300/10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-7 space-y-6">
            <Reveal className="space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#2de2e6]">
                <span className="w-5 h-px bg-gradient-to-r from-[#2de2e6] to-[#3ef0a5]" />
                About Me
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl 2xl:text-[3.5rem] tracking-[-0.03em] text-white">
                Developer with a <span className="text-slate-400">builder mindset.</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="font-body text-base sm:text-lg text-slate-300 leading-relaxed">
                I'm <span className="text-white font-semibold">{PERSONAL_INFO.name}</span>, also
                known as <span className="text-[#2de2e6] font-semibold">{PERSONAL_INFO.nickname}</span>,
                a web developer who turns business needs into working software. I build responsive websites
                and web applications that are meant to be used — not just demonstrated.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="font-body text-base text-slate-400 leading-relaxed">
                I handle both the build and the details that make it reliable: clean interfaces,
                connected APIs, mobile responsiveness, and practical functionality that holds up in
                everyday use.
              </p>
            </Reveal>
          </div>

          <Reveal delay={140} className="lg:col-span-5 p-7 bg-gradient-to-b from-[#0d1a2d]/80 to-[#0a1424]/90 border border-cyan-300/10 flex flex-col justify-center">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#7cf6ff] mb-4">
              Quick Info
            </p>
            <div className="divide-y divide-cyan-300/10">
              {QUICK_INFO.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 py-3.5"
                >
                  <span className="font-mono text-xs text-slate-500">{item.label}</span>
                  <span className="text-sm text-slate-100 text-right">{item.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
