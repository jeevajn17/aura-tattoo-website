import crypto from 'crypto';

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const SCOPE = 'https://www.googleapis.com/auth/business.manage';
const COOKIE_NAME = 'aura_google_oauth_state';

function setStateCookie(res, state) {
  res.setHeader(
    'Set-Cookie',
    `${COOKIE_NAME}=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api/google-auth; Max-Age=600`
  );
}

function clearStateCookie(res) {
  res.setHeader(
    'Set-Cookie',
    `${COOKIE_NAME}=; HttpOnly; Secure; SameSite=Lax; Path=/api/google-auth; Max-Age=0`
  );
}

function getCookie(req, name) {
  const cookies = req.headers.cookie || '';
  const item = cookies.split(';').find(v => v.trim().startsWith(`${name}=`));
  return item ? item.trim().slice(name.length + 1) : '';
}

function safeCompare(a, b) {
  const first = Buffer.from(a || '');
  const second = Buffer.from(b || '');

  return first.length === second.length &&
    first.length > 0 &&
    crypto.timingSafeEqual(first, second);
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!CLIENT_ID || !CLIENT_SECRET || !REDIRECT_URI ||
      !SUPABASE_URL || !SERVICE_KEY) {
    return res.status(500).json({
      error: 'Required environment variables are missing'
    });
  }

  const url = new URL(req.url, `https://${req.headers.host}`);
  const action = url.searchParams.get('action');

  // Start OAuth
  if (action === 'start') {
    const state = crypto.randomBytes(32).toString('hex');

    setStateCookie(res, state);

    const authUrl = new URL(
      'https://accounts.google.com/o/oauth2/v2/auth'
    );

    authUrl.searchParams.set('client_id', CLIENT_ID);
    authUrl.searchParams.set('redirect_uri', REDIRECT_URI);
    authUrl.searchParams.set('response_type', 'code');
    authUrl.searchParams.set('scope', SCOPE);
    authUrl.searchParams.set('access_type', 'offline');
    authUrl.searchParams.set('prompt', 'consent');
    authUrl.searchParams.set('state', state);

    return res.redirect(302, authUrl.toString());
  }

  // Google callback
  if (action === 'callback') {
    const state = url.searchParams.get('state');
    const savedState = getCookie(req, COOKIE_NAME);
    const code = url.searchParams.get('code');
    const error = url.searchParams.get('error');

    if (error) {
      clearStateCookie(res);
      return res.status(400).json({
        error: 'Google authorization was not completed'
      });
    }

    if (!code || !safeCompare(state, savedState)) {
      clearStateCookie(res);
      return res.status(400).json({
        error: 'Invalid authorization state or code'
      });
    }

    clearStateCookie(res);

    try {
      const response = await fetch(
        'https://oauth2.googleapis.com/token',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: new URLSearchParams({
            code,
            client_id: CLIENT_ID,
            client_secret: CLIENT_SECRET,
            redirect_uri: REDIRECT_URI,
            grant_type: 'authorization_code'
          })
        }
      );

      const tokens = await response.json();

      if (!response.ok) {
        return res.status(400).json({
          error: 'Google token exchange failed'
        });
      }

      if (!tokens.refresh_token) {
        return res.status(400).json({
          error: 'Refresh token not returned. Please authorize again.'
        });
      }

      // Save refresh token securely in Supabase
      const saveResponse = await fetch(
        `${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/google_oauth_tokens?on_conflict=id`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: SERVICE_KEY,
            Authorization: `Bearer ${SERVICE_KEY}`,
            Prefer: 'resolution=merge-duplicates,return=minimal'
          },
          body: JSON.stringify({
            id: 1,
            refresh_token: tokens.refresh_token,
            updated_at: new Date().toISOString()
          })
        }
      );

      if (!saveResponse.ok) {
        return res.status(500).json({
          error: 'Could not securely save Google authorization'
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Google authorization completed and token saved securely.'
      });

    } catch {
      return res.status(500).json({
        error: 'Google authentication failed'
      });
    }
  }

  return res.status(400).json({
    error: 'Invalid action. Use ?action=start or ?action=callback'
  });
}