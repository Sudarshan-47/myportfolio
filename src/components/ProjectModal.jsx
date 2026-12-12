import { useEffect, useRef } from 'react';
import { LuX } from 'react-icons/lu';
import ProjectLinks from './ProjectLinks.jsx';

// Native <dialog> provides focus trapping, Escape to close and focus return.
export default function ProjectModal({ project: p, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (p && !ref.current.open) ref.current.showModal();
  }, [p]);

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-labelledby="modal-title">
      {p && (
        <div className="modal">
          <button className="close" onClick={() => ref.current.close()} aria-label="Close"><LuX aria-hidden="true" /></button>
          <p className="label accent">Project {p.no}</p>
          <h3 id="modal-title">{p.title}</h3>
          <p className="subtitle">{p.subtitle}</p>
          <ul className="details">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
          {p.note && <p className="muted note">{p.note}</p>}
          {p.stack.length > 0 && <p className="label">{p.stack.join(' · ')}</p>}
          <div className="links"><ProjectLinks project={p} /></div>
        </div>
      )}
    </dialog>
  );
}
