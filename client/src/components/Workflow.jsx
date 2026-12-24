import Reveal from './Reveal';
import { WORKFLOW } from '../data/portfolioData';

export default function Workflow() {
  return (
    <section id="workflow" className="py-16 sm:py-24 lg:py-28 scroll-mt-20 border-t border-cyan-300/10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <Reveal className="space-y-3 mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#2de2e6]">
            <span className="w-5 h-px bg-gradient-to-r from-[#2de2e6] to-[#3ef0a5]" />
            Development Workflow
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl 2xl:text-[3.5rem] tracking-[-0.03em] text-white">
            From idea to <span className="text-slate-400">working product.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW.map((item, index) => (
            <Reveal
              key={item.step}
              delay={index * 90}
              className="p-6 bg-gradient-to-b from-[#0d1a2d]/75 to-[#0a1424]/90 border border-cyan-300/10 hover:border-cyan-400/25 transition-all duration-300 flex flex-col"
            >
              <span className="font-mono text-xs text-[#3ef0a5] mb-5">
                {item.step}
                <span className="block w-8 h-px bg-cyan-400/30 mt-3" />
              </span>
              <h3 className="font-display font-bold text-lg text-white mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
