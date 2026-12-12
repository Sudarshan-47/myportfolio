import Section from './Section.jsx';
import { about, facts, profile } from '../data/portfolio.js';

export default function About() {
  const rows = profile.cgpa ? [...facts, ['CGPA', profile.cgpa]] : facts;
  return (
    <Section id="about" title="About">
      <div className="about reveal">
        <div className="prose">{about.map((p) => <p key={p}>{p}</p>)}</div>
        <dl className="facts">
          {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </Section>
  );
}
