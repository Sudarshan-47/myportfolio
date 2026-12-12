import { LuArrowUpRight } from 'react-icons/lu';

export default function CertificateCard({ certificate: c, onOpen }) {
  return (
    <article className="cert reveal">
      <button className="shot cert-shot" onClick={onOpen} aria-label={`View certificate: ${c.title}`}>
        <img src={c.image} alt={`Certificate: ${c.title}, ${c.issuer}`} loading="lazy" decoding="async" />
      </button>
      <div className="cert-text">
        <h3>{c.title}</h3>
        <p className="muted">{c.issuer}</p>
        <p className="label accent">{c.date}</p>
        <div className="links">
          <button onClick={onOpen}>Preview <LuArrowUpRight aria-hidden="true" /></button>
          <a href={c.pdf} target="_blank" rel="noopener noreferrer">View original PDF <LuArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </article>
  );
}
