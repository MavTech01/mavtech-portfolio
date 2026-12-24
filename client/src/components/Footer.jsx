import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Footer() {
  return (
    <footer className="border-t border-cyan-300/10 py-8">
      <Reveal className="max-w-[1400px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5  bg-[#3ef0a5] shadow-[0_0_10px_rgba(62,240,165,0.8)]" />
          <span>
            © {new Date().getFullYear()} {PERSONAL_INFO.name} · {PERSONAL_INFO.nickname}
          </span>
        </div>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </Reveal>
    </footer>
  );
}
