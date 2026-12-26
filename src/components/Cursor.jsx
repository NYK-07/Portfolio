import { useEffect, useRef } from 'react';

export default function Cursor() {
    const dot = useRef(null);
    const frame = useRef(null);

    useEffect(() => {
        if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const root = document.documentElement;
        let x = 0, y = 0, seen = false, id;
        let box = [0, 0, 36, 30];

        const show = (v) => {
            dot.current.style.opacity = frame.current.style.opacity = v ? 1 : 0;
        };
        const move = (e) => {
            if (e.pointerType !== 'mouse') return;
            x = e.clientX;
            y = e.clientY;
            if (!seen) box = [x - 18, y - 15, 36, 30];
            seen = true;
            root.classList.add('has-cursor');
            show(true);
        };
        const out = (e) => { if (!e.relatedTarget) show(false); };

        const tick = () => {
            if (seen) {
                const el = document.elementFromPoint(x, y)?.closest('a, button, .name-tilt');
                let goal = [x - 18, y - 15, 36, 30];
                if (el) {
                    const r = el.getBoundingClientRect();
                    goal = [r.left - 14, r.top - 4, r.width + 28, r.height + 8];
                }
                box = box.map((v, i) => v + (goal[i] - v) * (still ? 1 : 0.2));
                dot.current.style.translate = `${x}px ${y}px`;
                Object.assign(frame.current.style, {
                    translate: `${box[0]}px ${box[1]}px`,
                    width: `${box[2]}px`,
                    height: `${box[3]}px`,
                });
                frame.current.classList.toggle('decode', Boolean(el?.matches('.name-tilt')));
            }
            id = requestAnimationFrame(tick);
        };

        addEventListener('pointermove', move);
        document.addEventListener('pointerout', out);
        id = requestAnimationFrame(tick);
        return () => {
            cancelAnimationFrame(id);
            removeEventListener('pointermove', move);
            document.removeEventListener('pointerout', out);
            root.classList.remove('has-cursor');
        };
    }, []);

    return (
        <div aria-hidden="true">
            <div ref={dot} className="cursor-dot" />
            <div ref={frame} className="cursor-frame">
                <span>&lt;</span>
                <span>&gt;</span>
            </div>
        </div>
    );
}