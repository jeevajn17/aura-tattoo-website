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
