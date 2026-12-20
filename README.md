# AURA Tattoo website
Run: `npm install`, then `npm run dev`. Build: `npm run build`.

## Edit
- Contact, hours, artist: `src/data/studio.js`
- Styles, prices, photos: `src/data/tattoos.js` (photos go in `public/images/tattoos/`)
- Colours, fonts, spacing: `src/styles/tokens.css` (reuse these as Figma variables)

## Enquiries (pending setup)
1. Create a Supabase project and run `supabase/setup.sql`.
2. Copy `.env.example` to `.env` and add the URL and anon key.
3. Owner notification: add a Database Webhook on `enquiries` inserts that calls an email or WhatsApp service (not included).
4. Owner reads enquiries in Table Editor, and images in Storage > references.
5. Add spam protection (for example a CAPTCHA) before launch: the public can insert.

## Reviews and owner page setup
1. Supabase SQL editor: run `supabase/reviews.sql`. Create your owner user (Authentication > Users), turn off public sign-ups, then insert that user's id into `owners` (see the SQL comment).
2. Cloudflare Turnstile: create a widget for localhost and your Vercel domains. Put the site key in `VITE_TURNSTILE_SITE_KEY` (.env and Vercel).
3. Deploy the function: `supabase login`, `supabase link --project-ref <ref>`, `supabase secrets set TURNSTILE_SECRET=<secret key>`, `supabase functions deploy submit-review`.
4. Owner page: `/owner` (not in the menu).

## Replacing media
All photo and video paths are in `src/data/media.js`. Optimised files live in `public/media/`. Originals in `public/images/Tattoo gallery/` are untouched.
