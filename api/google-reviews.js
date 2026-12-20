// Vercel serverless function. The API key stays in Vercel environment variables.
export default async function handler(req, res) {
  const key = process.env.GOOGLE_MAPS_API_KEY, id = process.env.GOOGLE_PLACE_ID;
  if (!key || !id) return res.status(200).json({ configured: false });
  try {
    const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id)}`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews' } });
    if (!r.ok) return res.status(502).json({ configured: true, error: 'Google request failed' });
    const p = await r.json();
    res.setHeader('Cache-Control', 'public, s-maxage=300');
    return res.status(200).json({
      configured: true, rating: p.rating ?? null, count: p.userRatingCount ?? null, url: p.googleMapsUri ?? null,
      reviews: (p.reviews ?? []).map(v => ({
        name: v.authorAttribution?.displayName ?? '', profileUrl: v.authorAttribution?.uri ?? '',
        rating: v.rating, text: v.text?.text ?? v.originalText?.text ?? '', date: v.publishTime ?? '', when: v.relativePublishTimeDescription ?? '' })) });
  } catch { return res.status(502).json({ configured: true, error: 'Google request failed' }); }
}
