import { Code2, Palette, Server, Rocket } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import Reveal from './Reveal';

const ICONS = [Code2, Palette, Server, Rocket];

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 lg:py-28 scroll-mt-20 border-t border-cyan-300/10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <Reveal className="space-y-3 mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#2de2e6]">
            <span className="w-5 h-px bg-gradient-to-r from-[#2de2e6] to-[#3ef0a5]" />
            Technical Skills
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl 2xl:text-[3.5rem] tracking-[-0.03em] text-white">
            The tools I <span className="text-slate-400">build with.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICONS[index];
            return (
              <Reveal
                key={group.category}
                delay={index * 90}
                className="p-6 bg-gradient-to-b from-[#0d1a2d]/75 to-[#0a1424]/90 border border-cyan-300/10 hover:border-cyan-400/25 hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div
                  className={`w-11 h-11  grid place-items-center mb-5 border ${
                    index % 2 === 0
                      ? 'bg-cyan-400/10 border-cyan-400/20 text-[#2de2e6]'
                      : 'bg-emerald-400/10 border-emerald-400/20 text-[#3ef0a5]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">
                  {group.category}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {group.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto pt-5">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1  text-xs font-mono text-slate-200 bg-white/[0.04] border border-cyan-300/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
