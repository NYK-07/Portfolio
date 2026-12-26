import { useEffect, useState } from 'react';
import { skills } from '../data/skills';

// Skills as a keyboard: click a key, or press its number.
export default function Skills() {
  const [on, setOn] = useState(0);
  useEffect(() => {
    const key = (e) => { if (skills[e.key - 1]) setOn(e.key - 1); };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  return (
    <>
      <h1>Skills</h1>
      <div className="keys">
        {skills.map((s, i) => (
          <button key={s.category} aria-pressed={on === i} onClick={() => setOn(i)}>
            <small>{i + 1}</small>{s.category}
          </button>
        ))}
      </div>
      {/*<p className="screen" aria-live="polite">{skills[on]?.items}</p>*/}
        <div className="screen" aria-live="polite">
            <h2>{skills[on]?.category}</h2>
            <ul key={on}>
                {skills[on]?.items.map((item, i) => (
                    <li key={item} style={{ '--i': i }}>{item}</li>
                ))}
            </ul>
        </div>
    </>
  );
}
