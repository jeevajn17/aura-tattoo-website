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

## Google Reviews setup
The Reviews section reads your real Google rating and reviews through `api/google-reviews.js` (a Vercel serverless function).
1. Find your Place ID with Google's Place ID Finder and put it in `googlePlaceId` in `src/data/studio.js`.
2. Google Cloud Console: create a project, enable **Places API (New)**, attach billing, create an API key restricted to that API.
3. Vercel > Project > Settings > Environment Variables: add `GOOGLE_MAPS_API_KEY` and `GOOGLE_PLACE_ID` (server-side, no `VITE_` prefix). Redeploy.
4. Google returns at most 5 reviews, chosen by Google. `npm run dev` does not run the function, so locally you see the fallback; use `npx vercel dev` or a Preview deployment to see live data.

## Replacing media
All photo and video paths are in `src/data/media.js`. Optimised files live in `public/media/`. Originals in `public/images/Tattoo gallery/` are untouched.
