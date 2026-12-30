
import { useEffect, useRef, useState } from 'react';
import { loadGoogleReviews, links } from '../lib/reviews';

const date = d =>
  d
    ? new Date(d).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : '';

const Stars = ({ n = 5 }) => (
  <span className="rv-stars" aria-label={`${n} out of 5 stars`}>
    {'★'.repeat(Math.max(0, Math.min(5, Math.round(n))))}
    {'☆'.repeat(5 - Math.max(0, Math.min(5, Math.round(n))))}
  </span>
);

export default function Reviews() {
  const [g, setG] = useState(null);
  const [done, setDone] = useState(false);
  const track = useRef(null);

  useEffect(() => {
    loadGoogleReviews()
.then(setG)
.catch(() => setG(null))
      .finally(() => setDone(true));
  }, []);

  const reviews = (g?.reviews ?? [])
    .filter(r => r.text?.trim())
    .slice(0, 5);

  const slide = direction => {
    if (!track.current) return;

    const card = track.current.querySelector('.rv-card');
    if (!card) return;

    const gap = 20;

    track.current.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: 'smooth',
    });
  };

  return (
    <section id="reviews" className="reviews aura-reviews">

      <div className="rv-background" aria-hidden="true" />

      <div className="rv-content">

        <div className="rv-heading">
          <div>
            <span className="rv-eyebrow">AURA TATTOO STUDIO</span>
            <h2>Customer Reviews</h2>
            <p>Real stories and experiences shared by our customers.</p>
          </div>

          <div className="rv-nav">
            <button
              onClick={() => slide(-1)}
              aria-label="Previous reviews"
            >
              ←
            </button>

            <button
              onClick={() => slide(1)}
              aria-label="Next reviews"
            >
              →
            </button>
          </div>
        </div>

        {/* GOOGLE RATING */}
        {g?.rating != null && (
          <div className="rv-summary">
            <strong>{g.rating.toFixed(1)}</strong>
            <Stars n={g.rating} />
            <span>{g.count ?? 0} Google reviews</span>
          </div>
        )}

     

        {/* REVIEW CARDS */}
        {reviews.length > 0 ? (
          <div
            className="rv-track"
            ref={track}
            tabIndex={0}
            aria-label="Customer Google reviews"
          >
            {reviews.map((r, i) => (
              <article
                className="rv-card"
                key={`${r.name}-${i}`}
              >

                <div className="rv-card-top">
                  <span className="rv-quote">“</span>
                  <Stars n={r.rating} />
                </div>

                <p className="rv-text">{r.text}</p>

                <div className="rv-reviewer">

                  <div className="rv-avatar">
                    {r.name?.charAt(0)?.toUpperCase() || 'G'}
                  </div>

                  <div className="rv-reviewer-info">
                    <h3>
                      {r.profileUrl ? (
                        <a
                          href={r.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {r.name}
                        </a>
                      ) : (
                        r.name || 'Google User'
                      )}
                    </h3>

                    <small>
                      {date(r.date) || r.when || 'Google Review'}
                    </small>
                  </div>

                  <span className="rv-google">G</span>

                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rv-empty">
            {done
              ? 'Customer reviews are available on Google.'
              : 'Loading customer reviews…'}
          </p>
        )}

        <p className="rv-credit">
          Reviews shared by customers on Google.
        </p>

        <div className="rv-actions">
          <a
            className="rv-more-btn"
            href={links.listing}
            target="_blank"
            rel="noopener noreferrer"
          >
            More Reviews on Google ↗
          </a>
        </div>

      </div>
    </section>
  );
}
