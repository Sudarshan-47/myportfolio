// Decorative only. Everything here animates transform and opacity.
const particles = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 53 + 7) % 100}%`,
  top: `${(i * 37 + 11) % 100}%`,
  animationDuration: `${26 + (i % 7) * 4}s`,
  animationDelay: `${-i * 3}s`,
}));

export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-mesh" />
      <div className="bg-grid" />
      <div className="bg-light" />
      {particles.map((style, i) => <span key={i} className="particle" style={style} />)}
      <div className="spot" />
    </div>
  );
}
