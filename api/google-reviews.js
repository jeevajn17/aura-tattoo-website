
const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const LOCATION_ID = '8286120593607383506';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!CLIENT_ID || !CLIENT_SECRET || !SUPABASE_URL || !SERVICE_KEY) {
    return res.status(500).json({
      configured: false,
      error: 'Required environment variables are missing'
    });
  }

  try {
    // Get saved Google refresh token
    const dbResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/google_oauth_tokens?id=eq.1&select=refresh_token`,
      {
        headers: {
          apikey: SERVICE_KEY,
          Authorization: `Bearer ${SERVICE_KEY}`
        }
      }
    );

    const rows = await dbResponse.json();

    if (!dbResponse.ok || !rows.length) {
      return res.status(500).json({
        configured: true,
        error: 'Saved Google token not found'
      });
    }

    // Generate Google access token
    const tokenResponse = await fetch(
      'https://oauth2.googleapis.com/token',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          client_id: CLIENT_ID,
          client_secret: CLIENT_SECRET,
          refresh_token: rows[0].refresh_token,
          grant_type: 'refresh_token'
        })
      }
    );

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok) {
      return res.status(502).json({
        configured: true,
        error: 'Google token refresh failed'
      });
    }

    const headers = {
      Authorization: `Bearer ${tokenData.access_token}`
    };

    // Retrieve actual Google Business Profile reviews
    const reviewsUrl =
      `https://businessprofilereviews.googleapis.com/v1alpha/locations/${LOCATION_ID}/reviews?pageSize=50&orderBy=updateTime%20desc`;

    const [reviewsResponse, summaryResponse] = await Promise.all([
      fetch(reviewsUrl, { headers }),
      fetch(
        `https://businessprofilereviews.googleapis.com/v1alpha/locations/${LOCATION_ID}/reviewSummary`,
        { headers }
      )
    ]);

    const reviewsData = await reviewsResponse.json();

    if (!reviewsResponse.ok) {
      return res.status(reviewsResponse.status).json({
        configured: true,
        error: 'Google Business reviews retrieval failed',
        details: reviewsData.error?.message
      });
    }

    const summaryData = summaryResponse.ok
      ? await summaryResponse.json()
      : {};

    res.setHeader('Cache-Control', 'public, s-maxage=300');

    return res.status(200).json({
      configured: true,
      rating: summaryData.averageRating ?? null,
      count: summaryData.reviewCount ?? reviewsData.totalSize ?? 0,
      reviews: (reviewsData.reviews || []).map(review => ({
        name: review.reviewer?.displayName || 'Google User',
        profileUrl: '',
        rating: review.starRating ?? 0,
        text: review.comment || '',
        date: review.createTime || '',
        when: ''
      }))
    });

  } catch {
    return res.status(502).json({
      configured: true,
      error: 'Google Business reviews request failed'
    });
  }
}
