import Section from './Section.jsx';
import { achievements, certifications } from '../data/portfolio.js';

const List = ({ heading, items }) => (
  <div>
    <h3 className="label reveal">{heading}</h3>
    <ul className="plain">{items.map(([a, b]) => <li key={a + b} className="reveal"><span>{a}</span><span>{b}</span></li>)}</ul>
  </div>
);

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements &amp; Certifications">
      <div className="two">
        <List heading="Achievements" items={achievements} />
        <List heading="Certifications" items={certifications} />
      </div>
    </Section>
  );
}
