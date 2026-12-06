import About from './components/About';
import Contact from './components/Contact';
import Education from './components/Education';
import Experience from './components/Experience';
import Expertise from './components/Expertise';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Philosophy from './components/Philosophy';
import Projects from './components/Projects';
import Research from './components/Research';
import Skills from './components/Skills';

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Research />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
