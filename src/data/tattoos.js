import { media } from './media';
// price: '' shows "Price on consultation". image: e.g. '/images/tattoos/realism.jpg'
// duration and size are typical ranges: confirm with the artist.
const t = (slug, name, description, duration, placements, size) =>
  ({ slug, name, description, duration, placements, size, price: '', image: media.styles[slug] || '', hero: media.hero[slug] });
export const tattoos = [
  t('realism', 'Realism', 'Lifelike portraits and objects built with soft shading and depth.', '3–6 hours', 'Forearm, upper arm, thigh', '10–20 cm'),
  t('traditional', 'Traditional', 'Bold outlines and solid colour that stay readable for years.', '2–4 hours', 'Arm, calf, chest', '8–15 cm'),
  t('minimalist', 'Minimalist', 'Small, simple marks with plenty of open skin around them.', '30–90 minutes', 'Wrist, ankle, collarbone', '2–7 cm'),
  t('watercolor', 'Watercolor', 'Loose washes of colour with a painted feel.', '3–4 hours', 'Shoulder, back', '10–18 cm'),
  t('fine-line', 'Fine Line', 'Delicate single-needle detail for script, florals and symbols.', '1–3 hours', 'Forearm, ribs, wrist', '5–12 cm'),
  t('geometric', 'Geometric', 'Precise shapes, symmetry and repeating patterns.', '2–5 hours', 'Forearm, back, shoulder', '8–18 cm'),
  t('sketch', 'Sketch', 'Visible strokes that look drawn straight onto the skin.', '2–4 hours', 'Arm, calf, shoulder blade', '8–15 cm'),
  t('blackwork', 'Blackwork', 'Dense black ink, strong contrast and ornamental fills.', '3–6 hours', 'Arm, leg, back', '10–25 cm'),
];
