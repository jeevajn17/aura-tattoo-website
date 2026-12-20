import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
const reply = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const { name, rating, body, token, website } = await req.json();
    if (website) return reply({ ok: true }); // hidden spam-trap field filled in
    const n = String(name ?? '').trim(), b = String(body ?? '').trim(), r = Number(rating);
    if (n.length < 2 || n.length > 60 || b.length < 10 || b.length > 600 || !Number.isInteger(r) || r < 1 || r > 5)
      return reply({ error: 'Please check your name, rating and review text.' }, 400);

    const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
    const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', body: new URLSearchParams({ secret: Deno.env.get('TURNSTILE_SECRET')!, response: String(token ?? ''), remoteip: ip }) }).then(x => x.json());
    if (!check.success) return reply({ error: 'CAPTCHA check failed. Please try again.' }, 400);

    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + (Deno.env.get('TURNSTILE_SECRET') ?? '')));
    const hash = [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, '0')).join('');
    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const since = new Date(Date.now() - 3600_000).toISOString();
    const { count } = await db.from('review_attempts').select('*', { count: 'exact', head: true }).eq('ip_hash', hash).gte('created_at', since);
    if ((count ?? 0) >= 3) return reply({ error: 'Too many reviews from this connection. Please try again later.' }, 429);

    await db.from('review_attempts').insert({ ip_hash: hash });
    const { error } = await db.from('reviews').insert({ name: n, rating: r, body: b });
    if (error) return reply({ error: 'Could not save your review.' }, 500);
    return reply({ ok: true });
  } catch { return reply({ error: 'Invalid request.' }, 400); }
});
