import { studio } from '../data/studio';

const query = encodeURIComponent(`AURA Tattoo ${studio.address}`);
const search = `https://www.google.com/maps/search/?api=1&query=${query}`;
export const links = {
  listing: studio.googleListingUrl || (studio.googlePlaceId ? `https://www.google.com/maps/place/?q=place_id:${studio.googlePlaceId}` : search),
  write: studio.googlePlaceId ? `https://search.google.com/local/writereview?placeid=${studio.googlePlaceId}` : search,
};

export async function loadGoogleReviews() {
  const r = await fetch('/api/google-reviews');
  if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) throw new Error('unavailable');
  const d = await r.json();
  if (!d.configured || d.error) throw new Error('unavailable');
  return d;
}
