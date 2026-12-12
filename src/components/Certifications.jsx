import { useState } from 'react';
import CertificateCard from './CertificateCard.jsx';
import CertificateModal from './CertificateModal.jsx';
import { certificates } from '../data/portfolio.js';

export default function Certifications() {
  const [active, setActive] = useState(null);
  return (
    <section id="certifications" className="section" aria-labelledby="certifications-title">
      <header className="section-head reveal">
        <p className="label">Certifications</p>
        <h2 id="certifications-title">Learning. Building. Growing.</h2>
        <p>Every certification represents another step in my journey of exploring technology, strengthening my skills, and learning through hands-on experience.</p>
      </header>
      <div className="section-body">
        <div className="certs">
          {certificates.map((c) => <CertificateCard key={c.image} certificate={c} onOpen={() => setActive(c)} />)}
        </div>
      </div>
      <CertificateModal certificate={active} onClose={() => setActive(null)} />
    </section>
  );
}
