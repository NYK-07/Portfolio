import { useEffect, useRef, useState } from 'react';
import { site } from '../config/siteConfig';

const glyphs = '{}[]<>/\\=+*#01;';

// Decodes from code symbols, tilts toward the mouse, glitches every few seconds.
export default function GlitchName() {
  const ref = useRef(null);
  const [text, setText] = useState(site.name);
  const [glitch, setGlitch] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let step = 0, off;
    const decode = setInterval(() => {
      step++;
      setText([...site.name].map((c, i) => (step > 8 + i * 5 ? c : glyphs[Math.floor(Math.random() * glyphs.length)])).join(''));
      if (step > 8 + site.name.length * 5) clearInterval(decode);
    }, 60);
    const loop = setInterval(() => {
      setGlitch(true);
      off = setTimeout(() => setGlitch(false), 450);
    }, 3500);
    const tilt = (e) => {
      ref.current.style.transform =
        `rotateY(${(e.clientX / innerWidth - 0.5) * 30}deg) rotateX(${(0.5 - e.clientY / innerHeight) * 22}deg)`;
    };
    addEventListener('pointermove', tilt);
    return () => {
      clearInterval(decode); clearInterval(loop); clearTimeout(off);
      removeEventListener('pointermove', tilt);
    };
  }, [run]);

  return (
    <h1 className="name-stage" aria-label={site.name}>
      <span ref={ref} className="name-tilt" aria-hidden="true" onClick={() => setRun(run + 1)}>
        <span className={`name ${glitch ? 'glitch' : ''}`} data-text={text}>{text}</span>
      </span>
    </h1>
  );
}
