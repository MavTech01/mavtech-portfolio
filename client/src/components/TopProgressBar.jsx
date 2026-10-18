import { useEffect, useState } from 'react';

export default function TopProgressBar() {
  const [phase, setPhase] = useState('loading');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sweepTimer = setTimeout(() => setPhase('finishing'), 650);
    const finishTimer = setTimeout(() => setPhase('scroll'), 950);

    return () => {
      clearTimeout(sweepTimer);
      clearTimeout(finishTimer);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'scroll') return;

    let frame = 0;

    const handleScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
          const progress = Math.min(1, Math.max(0, window.scrollY / totalHeight));
          setScrollProgress(progress);
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [phase]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[2.5px] bg-transparent"
    >
      {phase === 'loading' && (
        <div className="h-full w-full origin-left bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 route-progress-enter shadow-[0_0_12px_rgba(99,102,241,0.6)]" />
      )}

      {phase === 'finishing' && (
        <div className="h-full w-full origin-left bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 route-progress-complete shadow-[0_0_12px_rgba(99,102,241,0.6)]" />
      )}

      {phase === 'scroll' && (
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 transition-transform duration-75 ease-out shadow-[0_0_10px_rgba(6,182,212,0.5)]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      )}
    </div>
  );
}
