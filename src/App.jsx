import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Background from './components/Background.jsx';
import Effects from './components/Effects.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Achievements from './components/Achievements.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useEffect(() => {
    // Content is visible by default; only off-screen blocks are hidden, then revealed.
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entries) => {
      // Items that arrive together are staggered.
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        target.style.setProperty('--d', `${Math.min(i, 6) * 90}ms`);
        target.classList.remove('pre');
        io.unobserve(target);
        setTimeout(() => target.style.removeProperty('--d'), 1500);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pre'); io.observe(el); }
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Background />
      <Effects />
      <Navbar />
      <main id="main">
        <Hero /><About /><Projects /><Skills /><Experience /><Education /><Achievements /><Certifications /><Contact />
      </main>
      <Footer />
    </>
  );
}
