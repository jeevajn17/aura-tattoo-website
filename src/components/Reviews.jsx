import { useEffect, useRef, useState } from 'react';
import { loadReviews, sendReview, siteKey, reviewsReady } from '../lib/reviews';

const date = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function Reviews() {
  const [list, setList] = useState([]), [loaded, setLoaded] = useState(false), [loadErr, setLoadErr] = useState(false);
  const [rating, setRating] = useState(0), [token, setToken] = useState(''), [status, setStatus] = useState(''), [busy, setBusy] = useState(false);
  const track = useRef(), box = useRef(), widget = useRef();
  const refresh = () => loadReviews().then(setList).catch(() => setLoadErr(true)).finally(() => setLoaded(true));
  useEffect(() => { refresh(); }, []);
  useEffect(() => {
    if (!reviewsReady) return;
    const draw = () => { widget.current = window.turnstile.render(box.current, { sitekey: siteKey, callback: setToken, 'expired-callback': () => setToken('') }); };
    if (window.turnstile) return draw();
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true; s.onload = draw;
    document.head.appendChild(s);
  }, []);
  const slide = dir => track.current.scrollBy({ left: dir * track.current.clientWidth * .9, behavior: 'smooth' });
  const submit = async e => {
    e.preventDefault();
    const form = e.target, f = new FormData(form);
    if (!rating) return setStatus('Please choose a star rating.');
    if (!token) return setStatus('Please complete the CAPTCHA check.');
    setBusy(true); setStatus('Sending review…');
    try {
      await sendReview({ name: f.get('name'), rating, body: f.get('body'), website: f.get('website'), token });
      form.reset(); setRating(0); setToken(''); window.turnstile?.reset(widget.current);
      await refresh(); setStatus('Thank you. Your review is now live.');
    } catch (err) { setStatus(err.message); window.turnstile?.reset(widget.current); setToken(''); }
    setBusy(false);
  };
  return (
    <section id="reviews" className="reviews">
      <h2>Customer reviews</h2>
      {list.length > 0 ? <>
        <div className="rv-track" ref={track} tabIndex={0} aria-label="Customer reviews">
          {list.map(r => <article className="rv-card" key={r.id}>
            <div className="stars" aria-label={`${r.rating} out of 5 stars`}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
            <p>{r.body}</p><h3>{r.name}</h3><small>{date(r.created_at)}</small></article>)}
        </div>
        <div className="rv-nav"><button onClick={() => slide(-1)} aria-label="Previous reviews">←</button><button onClick={() => slide(1)} aria-label="Next reviews">→</button></div>
      </> : <p>{!loaded ? 'Loading reviews…' : loadErr ? 'Reviews could not be loaded right now.' : reviewsReady ? 'No reviews yet. Be the first to share your experience.' : 'Reviews are not set up yet.'}</p>}
      <form className="panel rv-form" onSubmit={submit}>
        <h3 className="full">Share your experience</h3>
        <label>Your name<input name="name" required minLength="2" maxLength="60" /></label>
        <div role="group" aria-label="Star rating"><span>Rating</span><div className="rv-stars">{[1, 2, 3, 4, 5].map(n => <button type="button" key={n} aria-pressed={rating >= n} aria-label={`${n} star${n > 1 ? 's' : ''}`} onClick={() => setRating(n)}>★</button>)}</div></div>
        <label className="full">Your review<textarea name="body" rows="4" required minLength="10" maxLength="600" /></label>
        <input className="trap" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
        {reviewsReady ? <div className="full" ref={box} /> : <p className="full">Review submission is not set up yet, so reviews cannot be sent right now.</p>}
        <button className="btn full" disabled={busy || !reviewsReady}>{busy ? 'Sending…' : 'Submit review'}</button>
        <p className="full" role="status">{status}</p>
      </form>
    </section>);
}
