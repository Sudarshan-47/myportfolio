export default function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((i) => (
        <li key={i.title} className="reveal">
          <p className="label when">{i.when}</p>
          <div>
            <h3>{i.title}</h3>
            <p className="org">{i.org}{i.meta && ` · ${i.meta}`}</p>
            {i.text && <p className="muted">{i.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
