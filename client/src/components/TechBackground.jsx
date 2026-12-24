import { useEffect, useRef, useState } from 'react';

const CODE_SNIPPETS = [
  'const build = () => <Site />;',
  'await fetch("/api/projects")',
  'status: 200 OK',
  'npm run build',
  'export default function App()',
  'return <Portfolio />;',
  'border-radius: 0;',
  'SELECT * FROM projects;',
  'useState(true)',
  'res.json({ ok: true })',
  'git commit -m "ship"',
  '<section id="work">',
  'className="text-cyan-300"',
  'async function connect()',
  'if (ready) deploy();',
];

const AMBIENT_SLOTS = ['tech-code-a', 'tech-code-b', 'tech-code-c', 'tech-code-d'];

function randomSnippet() {
  return CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)];
}

function makeAmbient() {
  return AMBIENT_SLOTS.map((slot) => ({
    slot,
    text: randomSnippet(),
    visible: true,
  }));
}

export default function TechBackground() {
  const [ambient, setAmbient] = useState(makeAmbient);
  const [clicks, setClicks] = useState([]);
  const timers = useRef([]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const active = window.innerWidth < 640
        ? AMBIENT_SLOTS.filter((slot) => slot === 'tech-code-a' || slot === 'tech-code-b')
        : AMBIENT_SLOTS;
      const slot = active[Math.floor(Math.random() * active.length)];
      setAmbient((prev) => prev.map((item) => (item.slot === slot ? { ...item, visible: false } : item)));

      const swap = window.setTimeout(() => {
        setAmbient((prev) =>
          prev.map((item) =>
            item.slot === slot ? { ...item, text: randomSnippet(), visible: true } : item
          )
        );
      }, 550);
      timers.current.push(swap);
    }, 2400);

    return () => {
      window.clearInterval(interval);
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, []);

  useEffect(() => {
    const onDown = (e) => {
      if (e.button !== 0) return;
      const id = `${Date.now()}-${Math.random()}`;
      const x = Math.max(8, Math.min(e.clientX, window.innerWidth - 230));
      const y = Math.max(8, Math.min(e.clientY, window.innerHeight - 36));
      const text = randomSnippet();
      const tone = Math.random() > 0.5 ? 'tech-tone-cyan' : 'tech-tone-emerald';

      setClicks((prev) => [...prev.slice(-5), { id, x, y, text, tone }]);
      const timer = window.setTimeout(() => {
        setClicks((prev) => prev.filter((c) => c.id !== id));
      }, 1900);
      timers.current.push(timer);
    };

    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 tech-base" />
      <div className="absolute tech-orb tech-orb-1" />
      <div className="absolute tech-orb tech-orb-2" />
      <div className="absolute inset-0 tech-grid" />

      {ambient.map((item) => (
        <div key={item.slot} className={`tech-code ${item.slot} ${item.visible ? '' : 'tech-code-hidden'}`}>
          {item.text}
        </div>
      ))}

      <div className="absolute inset-x-0 top-0 tech-topbar" />
      <span className="absolute top-5 left-5 tech-tick tech-tick-tl" />
      <span className="absolute top-5 right-5 tech-tick tech-tick-tr" />
      <span className="absolute bottom-5 left-5 tech-tick tech-tick-bl" />
      <span className="absolute bottom-5 right-5 tech-tick tech-tick-br" />

      {clicks.map((click) => (
        <span
          key={click.id}
          className={`tech-click-code ${click.tone}`}
          style={{ left: click.x, top: click.y }}
        >
          {click.text}
        </span>
      ))}
    </div>
  );
}
