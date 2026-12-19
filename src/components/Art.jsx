import { useEffect, useRef } from 'react';
import { media } from '../data/media';

// Hero-only looping clip: plays while visible, shows the poster for reduced-motion users.
function HeroVideo({ t }) {
  const ref = useRef();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    const v = ref.current;
    if (still || !v) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => io.disconnect();
  }, [still]);
  return <video ref={ref} className="art" src={t.hero.video} poster={t.hero.poster} autoPlay={!still} muted loop playsInline preload="metadata" aria-label={`${t.name} tattoo`} />;
}

export default function Art({ t, hero }) {
  if (hero && t.hero) return <HeroVideo t={t} />;
  return t.image ? <img className="art" src={t.image} alt={`${t.name} tattoo`} loading="lazy" />
    : <div className="art ph" role="img" aria-label={`${t.name} photo coming soon`}><span>Photo to add</span></div>;
}
