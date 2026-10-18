import {
  Globe,
  Smartphone,
  ShoppingBag,
  Code,
  Wrench,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

export default function Services() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Globe':
        return <Globe className="w-5 h-5 text-blue-400" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-emerald-400" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-5 h-5 text-amber-400" />;
      case 'Code':
        return <Code className="w-5 h-5 text-purple-400" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-cyan-400" />;
      default:
        return <Layers className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="services" className="py-24 sm:py-32 relative scroll-mt-20 border-t border-white/[0.06]">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-indigo-900/10 rounded-full blur-[140px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono uppercase tracking-wider text-cyan-400 font-medium">
            <Layers className="w-3.5 h-3.5" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-white">
            Comprehensive web development tailored to your enterprise.
          </h2>
          <p className="font-body text-base sm:text-lg text-slate-300 leading-relaxed">
            Every business requires digital touchpoints that resonate with customers and function reliably. I engineer robust, visually refined web solutions grounded in modern standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service, index) => {
            const isFeatured = index === 0 || index === 3;

            return (
              <div
                key={service.id}
                className={`relative rounded-3xl p-7 sm:p-8 bg-[#0c0f18]/90 border transition-all duration-300 flex flex-col justify-between ${
                  service.borderColor
                } ${
                  isFeatured
                    ? 'md:col-span-2 lg:col-span-1 bg-gradient-to-b from-[#111625] to-[#0c0f18]'
                    : 'bg-[#0d1017]'
                } hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10`}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-display font-extrabold text-slate-500">
                      {service.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center">
                      {getIcon(service.icon)}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-400 font-mono">
                      {service.subtitle}
                    </p>
                  </div>

                  <p className="font-body text-sm text-slate-300 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/[0.08] space-y-4">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-medium block">
                    What's Included:
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="pt-2 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>Request this service</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
