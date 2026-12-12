import { LuArrowDown, LuArrowUpRight, LuFileText } from 'react-icons/lu';
import { links, profile } from '../data/portfolio.js';

// Letter-by-letter reveal; screen readers get the plain name.
function Stagger({ text }) {
  let n = 0;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span key={w}>
            {w > 0 && ' '}
            <span className="word">{[...word].map((ch) => <span key={n} className="ch" style={{ '--i': n++ }}>{ch}</span>)}</span>
          </span>
        ))}
      </span>
    </>
  );
}

const social = links.filter((l) => l.label === 'GitHub' || l.label === 'LinkedIn');

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <p className="hero-name"><Stagger text={profile.name} /></p>
        <p className="label">AI &amp; Machine Learning Developer · Software Developer</p>
        <h1>Building Intelligence.<br /><em>Creating What’s Next.</em></h1>
        <p className="lede">I’m an Artificial Intelligence and Machine Learning student who enjoys building intelligent applications and practical software with Python, AI, and modern technologies.</p>
        <p className="muted">Exploring the intersection of intelligent systems, software engineering, and real-world problem solving.</p>
        <div className="actions">
          <a className="btn primary" href="#work">Explore My Work <LuArrowDown aria-hidden="true" /></a>
          <a className="btn" href={profile.resume} target="_blank" rel="noopener noreferrer">
            <LuFileText aria-hidden="true" /> See My Resume<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="btn" href="#contact">Get in Touch</a>
        </div>
        <ul className="social">
          {social.map((l) => (
            <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label} <LuArrowUpRight aria-hidden="true" /></a></li>
          ))}
        </ul>
      </div>

      <div className="hero-side">
        {profile.portrait && (
          <div className="portrait-wrap">
            <span className="halo" aria-hidden="true" />
            <span className="orbit" aria-hidden="true" />
            <div className="portrait">
              <img src={profile.portrait} alt={`Portrait of ${profile.name}`} width="900" height="900" style={{ objectPosition: profile.portraitPosition }} />
            </div>
          </div>
        )}
        <dl className="hero-meta">
          <div><dt>Based in</dt><dd>Amalapuram, India</dd></div>
          <div><dt>Graduating</dt><dd>2027</dd></div>
        </dl>
      </div>
    </section>
  );
}
