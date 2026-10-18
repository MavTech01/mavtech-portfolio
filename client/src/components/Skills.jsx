import {
  Code2,
  FileCode,
  Palette,
  Server,
  Database,
  Network,
  Cpu,
  Layers,
} from 'lucide-react';
import { TECHNICAL_SKILLS } from '../data/portfolioData';

export default function Skills() {
  const getSkillIcon = (name) => {
    switch (name) {
      case 'React':
        return <Code2 className="w-5 h-5 text-cyan-400" />;
      case 'HTML5':
        return <FileCode className="w-5 h-5 text-orange-400" />;
      case 'Tailwind CSS':
        return <Palette className="w-5 h-5 text-teal-400" />;
      case 'CSS3':
        return <Layers className="w-5 h-5 text-blue-400" />;
      case 'Node.js':
        return <Server className="w-5 h-5 text-emerald-400" />;
      case 'REST APIs':
        return <Network className="w-5 h-5 text-purple-400" />;
      case 'MongoDB':
        return <Database className="w-5 h-5 text-green-400" />;
      default:
        return <Cpu className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 sm:py-32 relative scroll-mt-20 border-t border-white/[0.06]">
      <div
        className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[130px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono uppercase tracking-wider text-purple-400 font-medium">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-white">
            Core technologies applied with precision.
          </h2>
          <p className="font-body text-base sm:text-lg text-slate-300 leading-relaxed">
            I work with a verified, modern technology stack suited for rapid delivery, performance, and long-term code maintainability—free of decorative percentages or exaggerated metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TECHNICAL_SKILLS.map((group, gIdx) => (
            <div
              key={gIdx}
              className="rounded-3xl p-7 sm:p-8 bg-gradient-to-b from-[#101420] to-[#0c0f17] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div className="space-y-6">
                <div className="space-y-2 pb-4 border-b border-white/[0.08]">
                  <h3 className="font-display font-bold text-xl text-white">
                    {group.category}
                  </h3>
                  <p className="text-xs text-slate-400 font-body">
                    {group.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="group/item p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] hover:border-indigo-500/30 transition-all duration-200"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                          {getSkillIcon(tech.name)}
                        </div>
                        <span className="font-display font-bold text-base text-white group-hover/item:text-indigo-300 transition-colors">
                          {tech.name}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed font-body pl-1">
                        {tech.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Production Tested</span>
                <span>Active Stack</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-950/30 via-slate-900/40 to-cyan-950/30 border border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-display font-semibold text-lg text-white">
              End-to-End Modern Web Architecture
            </h4>
            <p className="text-sm text-slate-300 font-body max-w-xl">
              From semantic markup and responsive Tailwind styling to interactive React components and RESTful API endpoints, each piece operates cohesively.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-all"
          >
            Inquire About Your Stack
          </a>
        </div>
      </div>
    </section>
  );
}
