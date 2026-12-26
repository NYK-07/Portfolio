import { site } from '../config/siteConfig';

export default function About() {
    return (
        <>
            <h1>About me</h1>
            {site.about.map((p) => (
                <p className="story" key={p}>
                    {p.split(' ').map((word, i) => <span key={i} style={{ '--i': i }}>{word} </span>)}
                </p>
            ))}

            <h2 className="edu-title">Education</h2>
            <ol className="log">
                {site.education.map((e) => (
                    <li key={e.title}>
                        <small>{e.period}</small>
                        <h3>{e.title}</h3>
                        <p>{e.place}, {site.location}</p>
                    </li>
                ))}
            </ol>
        </>
    );
}