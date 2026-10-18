import {
  User,
  Cpu,
  ShieldCheck,
  Zap,
  Target,
  ArrowRight,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function About() {
  const principles = [
    {
      icon: <Target className="w-5 h-5 text-indigo-400" />,
      title: "Thoughtful Visual Craft",
      desc: "Every typography choice, spacing system, and micro-interaction is designed with intention to reflect brand credibility.",
    },
    {
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
      title: "Practical Functionality",
      desc: "I build websites that solve concrete business challenges—streamlining enquiries, ordering workflows, and information discovery.",
    },
    {
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      title: "Clean, Maintainable Code",
      desc: "Component-driven development using React and Tailwind CSS ensures your website remains easy to update, extend, and scale.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: "Responsive Rigor",
      desc: "Thorough testing across viewports guarantees an equally refined experience on mobile phones, tablets, and large monitors.",
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 relative scroll-mt-20 border-t border-white/[0.06]">
      <div
        className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono uppercase tracking-wider text-indigo-400 font-medium">
                <User className="w-3.5 h-3.5" />
                <span>About Oluwadare Marvellous</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-white">
                Combining thoughtful design with practical functionality.
              </h2>
            </div>

            <div className="space-y-4 font-body text-slate-300 text-base sm:text-lg leading-relaxed">
              <p>
                I am <span className="text-white font-semibold">Oluwadare Marvellous</span>, a web developer dedicated to building websites and web applications that empower businesses to communicate clearly and operate smoothly.
              </p>
              <p>
                My work spans diverse sectors including educational institutions, food producers and ordering systems, construction firms, and real estate agencies. Rather than viewing websites as mere brochures, I build them as central digital hubs that represent brand quality, engage prospective clients, and streamline customer actions.
              </p>
              <p>
                By harmonizing modern frontend technologies like <span className="text-white">React</span> and <span className="text-white">Tailwind CSS</span> with reliable backend communication through <span className="text-white">Node.js</span>, <span className="text-white">REST APIs</span>, and <span className="text-white">MongoDB</span>, I deliver web applications that look art-directed and function without friction.
              </p>
            </div>

            <div className="pt-4 space-y-4">
              <h3 className="font-display font-bold text-xl text-white">
                How I Approach Development
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {principles.map((p, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2 hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      {p.icon}
                      <h4 className="font-display font-semibold text-sm text-white">
                        {p.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-body">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="sticky top-28 space-y-6">
              <div className="glow-card rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-[#111522] to-[#0a0d14] border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-indigo-500/20 to-transparent rounded-bl-full pointer-events-none" />

                <div className="space-y-6 relative">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-cyan-400 p-[1.5px] shadow-lg shadow-indigo-500/30">
                      <div className="w-full h-full bg-[#0d1017] rounded-[14px] flex items-center justify-center font-display font-extrabold text-xl text-white">
                        OM
                      </div>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-white">
                        {PERSONAL_INFO.name}
                      </h3>
                      <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                        {PERSONAL_INFO.role}
                      </span>
                    </div>
                  </div>

                  <blockquote className="p-4 rounded-xl bg-black/40 border border-white/[0.06] text-sm text-slate-300 italic font-body leading-relaxed">
                    "A great website does not force a choice between aesthetics and utility. It delivers both with quiet confidence."
                  </blockquote>

                  <div className="pt-4 border-t border-white/[0.08] flex flex-col gap-3">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                      <span>Status</span>
                      <span className="text-emerald-400 font-medium">Accepting Projects</span>
                    </div>
                    <a
                      href="#contact"
                      className="w-full py-3 rounded-xl font-medium text-xs sm:text-sm text-white bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 transition-all"
                    >
                      <span>Inquire About Collaboration</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
