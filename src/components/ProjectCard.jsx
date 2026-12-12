import ProjectLinks from './ProjectLinks.jsx';

export default function ProjectCard({ project: p, onOpen }) {
  return (
    <article className={`card ${p.layout} reveal`}>
      <figure>
        <button className="shot" onClick={onOpen} aria-label={`Details about ${p.title}`}>
          <img src={p.image} alt={p.alt} width="1280" height="720" loading="lazy" />
        </button>
        <figcaption>{p.caption}</figcaption>
      </figure>
      <div className="card-text">
        <p className="label accent">Project {p.no}</p>
        <h4>{p.title}</h4>
        <p className="subtitle">{p.subtitle}</p>
        <p className="muted">{p.summary}</p>
        {p.stack.length > 0 && <ul className="stack" aria-label="Technologies">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>}
        <div className="links">
          <button onClick={onOpen}>Details</button>
          <ProjectLinks project={p} />
        </div>
      </div>
    </article>
  );
}
