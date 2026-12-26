import { Link } from 'react-router-dom';

export default function ProjectItem({ project: p }) {
  return (
    <Link to={`/projects/${p.slug}`} className="project">
      <h3>{p.title}</h3>
      <div>
        {p.summary && <p>{p.summary}</p>}
        <ul className="tags">{p.tags?.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <span className="meta">{p.year}<b>View details</b></span>
    </Link>
  );
}
