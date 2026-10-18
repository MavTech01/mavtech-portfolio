import TopProgressBar from './components/TopProgressBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Services from './components/Services';
import About from './components/About';
import Skills from './components/Skills';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#080a0f] text-slate-100 flex flex-col selection:bg-indigo-500/30 selection:text-indigo-200">
      <TopProgressBar />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Projects />
        <Services />
        <About />
        <Skills />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
