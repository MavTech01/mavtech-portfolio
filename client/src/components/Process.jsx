import { useState } from 'react';
import {
  Compass,
  FileCode,
  CheckCircle2,
  Rocket,
  Search,
  Sparkles,
} from 'lucide-react';
import { DEVELOPMENT_PROCESS } from '../data/portfolioData';

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const stepIcons = [
    <Search key="search" className="w-5 h-5 text-indigo-400" />,
    <Compass key="compass" className="w-5 h-5 text-cyan-400" />,
    <FileCode key="filecode" className="w-5 h-5 text-purple-400" />,
    <CheckCircle2 key="check" className="w-5 h-5 text-emerald-400" />,
    <Rocket key="rocket" className="w-5 h-5 text-amber-400" />,
  ];

  return (
    <section id="process" className="py-24 sm:py-32 relative scroll-mt-20 border-t border-white/[0.06]">
      <div
        className="absolute top-1/3 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-[130px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono uppercase tracking-wider text-emerald-400 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Workflow &amp; Methodology</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-white">
            A disciplined path from concept to delivery.
          </h2>
          <p className="font-body text-base sm:text-lg text-slate-300 leading-relaxed">
            Transparent execution is key to successful web projects. Here is how I collaborate with businesses from initial conversation through to deployment.
          </p>
        </div>

        <div className="relative">
          <div
            className="hidden lg:block absolute top-12 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500/20 via-cyan-500/30 to-emerald-500/20 -z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {DEVELOPMENT_PROCESS.map((item, index) => {
              const isSelected = activeStep === index;

              return (
                <div
                  key={item.step}
                  onClick={() => setActiveStep(index)}
                  className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between border ${
                    isSelected
                      ? 'bg-gradient-to-b from-[#141a29] to-[#0d1017] border-indigo-500/50 shadow-xl shadow-indigo-500/10 -translate-y-2'
                      : 'bg-[#0d1017]/80 border-white/[0.08] hover:border-white/20 hover:bg-[#101420]'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-sm transition-colors ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                            : 'bg-white/[0.05] text-slate-400'
                        }`}
                      >
                        {item.step}
                      </div>
                      <div className="p-2 rounded-lg bg-white/[0.04]">
                        {stepIcons[index]}
                      </div>
                    </div>

                    <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold block">
                      {item.phase}
                    </span>

                    <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                      {item.title}
                    </h3>

                    <p className="font-body text-xs text-slate-300 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/[0.06] space-y-1.5">
                    {item.activities.map((act, aIdx) => (
                      <div key={aIdx} className="text-[11px] text-slate-400 flex items-center gap-1.5 font-body">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400/60 shrink-0" />
                        <span className="truncate">{act}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm font-mono text-slate-400">
            Clear milestones • Regular client check-ins • Clean code handoff
          </p>
        </div>
      </div>
    </section>
  );
}
