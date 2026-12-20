import { useEffect, useRef, useState } from 'react';
import { loadGoogleReviews, links } from '../lib/reviews';

const date = d => (d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
const Stars = ({ n }) => <span className="stars" aria-label={`${n} out of 5 stars`}>{'★'.repeat(Math.round(n))}{'☆'.repeat(5 - Math.round(n))}</span>;

export default function Reviews() {
  const [g, setG] = useState(null), [done, setDone] = useState(false);
  const track = useRef();
  useEffect(() => { loadGoogleReviews().then(setG).catch(() => setG(null)).finally(() => setDone(true)); }, []);
  const slide = dir => track.current.scrollBy({ left: dir * track.current.clientWidth * .9, behavior: 'smooth' });
  const reviews = g?.reviews?.filter(r => r.text) ?? [];
  return (
    <section id="reviews" className="reviews">
      <h2>What Our Customers Say</h2>
      {g?.rating != null && <div className="rv-sum"><b>{g.rating.toFixed(1)}</b><Stars n={g.rating} />{g.count != null && <small>{g.count} Google reviews</small>}</div>}
      {reviews.length > 0 ? <>
        <div className="rv-track" ref={track} tabIndex={0} aria-label="Google reviews">
          {reviews.map((r, i) => <article className="rv-card" key={i}>
            <Stars n={r.rating} /><p>{r.text}</p>
            <h3>{r.profileUrl ? <a href={r.profileUrl} target="_blank" rel="noopener noreferrer">{r.name}</a> : r.name}</h3>
            <small>{date(r.date) || r.when}</small></article>)}
        </div>
        <div className="rv-nav"><button onClick={() => slide(-1)} aria-label="Previous reviews">←</button><button onClick={() => slide(1)} aria-label="Next reviews">→</button></div>
      </> : <p>{done ? 'See what our customers say about AURA Tattoo on Google.' : 'Loading reviews…'}</p>}
      {reviews.length > 0 && <p className="rv-credit">Reviews from Google Maps. Google may select which reviews appear.</p>}
      <div className="rv-actions">
        <a className="btn" href={links.listing} target="_blank" rel="noopener noreferrer">Read More on Google</a>
        <a className="btn ghost" href={links.write} target="_blank" rel="noopener noreferrer">Write a Google Review</a>
      </div>
    </section>);
}
