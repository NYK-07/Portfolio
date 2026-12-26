import { site, isSet } from '../config/siteConfig';

export default function Contact() {
  const links = [
    ['Email', `mailto:${site.email}`, site.email],
    ['GitHub', site.github],
    ['Telegram', site.telegram],
    ['LinkedIn', site.linkedin],
  ];
  return (
    <>
      <h1>Say hello</h1>
      <ul className="links">
        {links.map(([label, url, text]) => (
          <li key={label}>
            {isSet(url)
              ? <a href={url} target="_blank" rel="noreferrer"><b>{label}</b><span>{text || 'Open profile'}</span></a>
              : <div><b>{label}</b><span>Link not added yet</span></div>}
          </li>
        ))}
      </ul>
      <p>{site.location}</p>
    </>
  );
}
