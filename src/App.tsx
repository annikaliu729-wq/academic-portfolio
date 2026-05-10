import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-background text-white selection:bg-emerald-500/30 selection:text-emerald-200">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="py-8 text-center text-white/40 text-sm font-light">
        <p>© {new Date().getFullYear()} Creative Developer. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;