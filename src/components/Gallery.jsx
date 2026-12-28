import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { tattoos } from '../data/tattoos';
import Art from './Art';

export default function Gallery() {
  const wrap = useRef(), track = useRef();
  useEffect(() => {
    const mq = matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
    const update = () => {
      const w = wrap.current, t = track.current;
if (!w || !t) return;
if (!mq.matches) {w.style.height = ''; t.style.transform = ''; return; }
      const dist = t.scrollWidth - t.parentElement.clientWidth;
      w.style.height = `${dist + innerHeight}px`;
      t.style.transform = `translateX(${-Math.min(Math.max(-w.getBoundingClientRect().top, 0), dist)}px)`;
    };
    update(); addEventListener('scroll', update, { passive: true }); addEventListener('resize', update);
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, []);
  return (
    <div id="gallery" className="gallery" ref={wrap}><div className="pin">
      <h2>Portfolio</h2>
      <div className="window"><div className="track" ref={track}>
        {tattoos.map(t => <Link key={t.slug} to={`/tattoos/${t.slug}`}><Art t={t} /><h3>{t.name}</h3></Link>)}
        <Link className="btn more" to="/gallery">Explore full gallery</Link>
      </div></div>
    </div></div>);
}
