import { links, profile } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div><p className="brand">{profile.name}</p><p className="muted">{profile.role}</p></div>
      <ul>{links.map((l) => <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>)}</ul>
      <p className="label">Build by Sudarshan</p>
    </footer>
  );
}
