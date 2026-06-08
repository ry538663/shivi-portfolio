import './index.css';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="glow-divider" />
        <About />
        <div className="glow-divider" />
        <Skills />
        <div className="glow-divider" />
        <Experience />
        <div className="glow-divider" />
        <Projects />
        <div className="glow-divider" />
        <Achievements />
        <div className="glow-divider" />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          <p>
            Crafted with <span>♥</span> by{' '}
            <strong style={{ color: 'var(--accent-purple)' }}>Shivani Yadav</strong>
            {' '}— B.Tech CSE Graduate · Open to Work 🚀
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
