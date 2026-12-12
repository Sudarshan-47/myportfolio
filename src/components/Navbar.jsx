import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LuMenu, LuX } from 'react-icons/lu';
import { nav, profile } from '../data/portfolio.js';

// Sections without their own nav link light up the closest one.
const sections = { home: 'Home', about: 'About', work: 'Work', skills: 'Skills', experience: 'Experience', education: 'Experience', achievements: 'Experience', certifications: 'Certifications', contact: 'Contact' };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Home');
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef(null);
  const marker = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      let current = 'home';
      Object.keys(sections).forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
      setActive(sections[current]);
    };
    onScroll();
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useLayoutEffect(() => {
    const place = () => {
      const link = menu.current.querySelector('[aria-current]');
      if (link) marker.current.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth / 100})`;
    };
    place();
    document.fonts?.ready.then(() => menu.current && place());
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`}>
      <a href="#home" className="brand">{profile.name}</a>
      <button className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
      </button>
      <nav id="menu" ref={menu} aria-label="Main" className={open ? 'open' : ''}>
        {nav.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} aria-current={active === item ? 'location' : undefined} onClick={() => setOpen(false)}>{item}</a>
        ))}
        <span ref={marker} className="marker" aria-hidden="true" />
      </nav>
    </header>
  );
}
