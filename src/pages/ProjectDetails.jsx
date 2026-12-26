import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProject } from '../services/projectService';
import { site } from '../config/siteConfig';

function Block({ title, children }) {
  return <section className="split block"><h2>{title}</h2><div>{children}</div></section>;
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const [p, setP] = useState(undefined); // undefined: loading, null: not found

  useEffect(() => {
    getProject(slug).then(setP).catch(() => setP(null));
  }, [slug]);
  useEffect(() => { if (p) document.title = `${p.title} | ${site.name}`; }, [p]);

  return (
    <article className="detail">
      <Link to="/projects">Back to projects</Link>
      {p === undefined && <p>Loading project…</p>}
      {p === null && <h1>Project not found</h1>}
      {p && (
        <>
          <h1>{p.title}</h1>
          {p.summary && <p className="lead">{p.summary}</p>}
          {p.overview && <Block title="Overview"><p>{p.overview}</p></Block>}
          {p.purpose && <Block title="Purpose"><p>{p.purpose}</p></Block>}
          {p.features?.length > 0 && <Block title="Features"><ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul></Block>}
          {p.tags?.length > 0 && <Block title="Technologies"><ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul></Block>}
          {(p.githubUrl || p.demoUrl) && (
            <Block title="Links">
              {p.githubUrl && <p><a href={p.githubUrl}>Code on GitHub</a></p>}
              {p.demoUrl && <p><a href={p.demoUrl}>Live demo</a></p>}
            </Block>
          )}
        </>
      )}
    </article>
  );
}
