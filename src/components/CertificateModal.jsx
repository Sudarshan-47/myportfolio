import { useEffect, useRef } from 'react';
import { LuArrowUpRight, LuX } from 'react-icons/lu';

// Native <dialog>: focus trap, Escape to close and focus return come built in.
export default function CertificateModal({ certificate: c, onClose }) {
  const ref = useRef(null);
  useEffect(() => { if (c && !ref.current.open) ref.current.showModal(); }, [c]);

  return (
    <dialog ref={ref} className="cert-dialog" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-labelledby="cert-title">
      {c && (
        <div className="modal">
          <button className="close" onClick={() => ref.current.close()} aria-label="Close"><LuX aria-hidden="true" /></button>
          <h3 id="cert-title">{c.title}</h3>
          <p className="muted">{c.issuer} · <span className="accent">{c.date}</span></p>
          {c.detail && <p className="label">{c.detail}</p>}
          <img className="cert-full" src={c.image} alt={`Full certificate: ${c.title}, ${c.issuer}`} />
          <div className="links"><a href={c.pdf} target="_blank" rel="noopener noreferrer">Open original PDF <LuArrowUpRight aria-hidden="true" /></a></div>
        </div>
      )}
    </dialog>
  );
}
