import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 nav-enter transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'bg-[#060d1a]/90 backdrop-blur-md shadow-lg shadow-black/30 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 "
          aria-label="MavTech (Oluwadare Marvellous) — Home"
        >
          <span className="w-10 h-10  grid place-items-center bg-cyan-400/10 border border-cyan-400/30 text-[#2de2e6] font-mono text-sm shadow-[0_0_24px_rgba(45,226,230,0.15)]">
            &lt;/&gt;
          </span>
          <span className="font-display font-bold text-base sm:text-lg text-white tracking-tight">
            MavTech<span className="text-[#2de2e6]">.dev</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.slice(0, -1).map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-slate-300 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5  bg-cyan-400/10 border border-cyan-400/35 text-sm font-semibold text-[#2de2e6] hover:bg-cyan-400/20 hover:shadow-[0_0_26px_rgba(45,226,230,0.18)] transition-all"
          >
            Let's talk
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2  bg-white/5 border border-white/10 text-slate-200 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          className="md:hidden mt-3 mx-5  bg-[#0a1424]/98 border border-cyan-300/10 p-4 flex flex-col gap-1 shadow-2xl"
          aria-label="Mobile"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3  text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              {link.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
