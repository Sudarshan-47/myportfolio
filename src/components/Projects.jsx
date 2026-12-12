import { useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import ProjectModal from './ProjectModal.jsx';
import { categories, projects } from '../data/portfolio.js';

export default function Projects() {
  const [active, setActive] = useState(null);
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <header className="work-head reveal">
        <h2 id="work-title">Selected Work</h2>
        <p>A collection of experiments, applications, and ideas I’ve worked on.</p>
      </header>

      {categories.map((c) => (
        <div className="category" key={c.id}>
          <h3 className="label rule">{c.title}</h3>
          <div className="grid">
            {projects.filter((p) => p.category === c.id).map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={() => setActive(p)} />
            ))}
          </div>
        </div>
      ))}


      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
