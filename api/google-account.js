
const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const SETUP_SECRET = process.env.GOOGLE_SETUP_SECRET;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!CLIENT_ID || !CLIENT_SECRET || !SUPABASE_URL ||
      !SERVICE_KEY || !SETUP_SECRET) {
    return res.status(500).json({
      error: 'Required environment variables are missing'
    });
  }

  try {
    const authorization = req.headers.authorization || '';
    const suppliedSecret = authorization.replace(/^Bearer\s+/i, '');

    const crypto = await import('crypto');
    const a = Buffer.from(suppliedSecret);
    const b = Buffer.from(SETUP_SECRET);

    if (a.length !== b.length || !a.length ||
        !crypto.timingSafeEqual(a, b)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    // Get saved refresh token from Supabase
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
      return res.status(400).json({
        error: 'Google access token refresh failed',
        details: tokenData.error
      });
    }

    // Retrieve Google Business Profile accounts
    const accountsResponse = await fetch(
      'https://mybusinessaccountmanagement.googleapis.com/v1/accounts',
      {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`
        }
      }
    );

    const accountsData = await accountsResponse.json();

    if (!accountsResponse.ok) {
      return res.status(accountsResponse.status).json({
        error: 'Could not retrieve Google Business accounts',
        details: accountsData.error?.message
      });
    }

    return res.status(200).json({
      success: true,
      accounts: (accountsData.accounts || []).map(account => ({
        name: account.name,
        accountName: account.accountName,
        type: account.type
      }))
    });

  } catch {
    return res.status(500).json({
      error: 'Google account retrieval failed'
    });
  }
}
