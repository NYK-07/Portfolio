import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../services/projectService';

export default function Projects() {
  const [list, setList] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { getProjects().then(setList).catch(() => setFailed(true)); }, []);

  return (
    <>
      <h1>Projects</h1>
      {failed && <p role="alert">Projects couldn’t load. Refresh to try again.</p>}
      {!failed && !list && <p>Loading projects…</p>}
      {list?.length === 0 && <p>The first project will appear here soon.</p>}
      {list?.map((p) => {
        const url = p.demoUrl || p.githubUrl;
        return (
          <article key={p.slug} className="row">
            <div>
              <h2><Link to={`/projects/${p.slug}`}>{p.title}</Link></h2>
              {p.summary && <p>{p.summary}</p>}
              <ul className="chips">{p.tags?.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            {url
              ? <a className="pill open" href={url} target="_blank" rel="noreferrer">{p.demoUrl ? 'Visit site' : 'View on GitHub'}</a>
              : <span className="open">Link not added yet</span>}
          </article>
        );
      })}
    </>
  );
}
