import TechBackground from './components/TechBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import About from './components/About';
import Workflow from './components/Workflow';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen text-slate-100 flex flex-col selection:bg-cyan-400/30 selection:text-cyan-100">
      <TechBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <Projects />
          <Skills />
          <Experience />
          <About />
          <Workflow />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
