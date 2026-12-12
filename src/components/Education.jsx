import Section from './Section.jsx';
import Timeline from './Timeline.jsx';
import { education, profile } from '../data/portfolio.js';

export default function Education() {
  const items = education.map((e, i) => (i === 0 && profile.cgpa ? { ...e, text: `CGPA ${profile.cgpa}` } : e));
  return <Section id="education" title="Education"><Timeline items={items} /></Section>;
}
