import { media } from './media';
export const studio = {
  name: 'AURA Tattoo',
  blurb: 'Custom tattoos in Sattur, designed around your story.',
  phone: '+91 72002 74902',
  email: '', // add once verified
  address: 'Aura Tattoo Studio, Muniyasamy Kovil, Madurai Bypass Road, opposite ST Courier, Sattur, Tamil Nadu 626203',
  hours: [['Monday – Saturday', '9 AM – 8 PM'], ['Sunday', '9 AM – 6 PM']],
  instagram: 'https://www.instagram.com/aura_tattoo_official/',
  // PLACEHOLDER: add your Google Place ID (from Google's Place ID Finder). Leave '' until you have it.
  googlePlaceId: 'ChIJJ1_L0IzLBjsRYBBHPrg6Z9M',
  googleListingUrl: 'https://share.google/RKpU2nnGNHZtgN9lr', // optional: exact Google Maps link to your listing
  facebook: '', // icon link appears when filled
};
export const artist = {
  name: 'Sithanathan', role: 'Founder & Lead Artist', photo: media.artist,
  intro: 'Sithanathan founded AURA Tattoo to turn personal stories into custom work.',
  points: [
    ['Creative vision', 'Designs that start with what the piece means to you.'],
    ['Specializations', 'Realism, traditional, fine line, blackwork and more.'],
    ['Client first', 'Your questions and comfort set the pace.'],
    ['Hygiene and safety', 'Ask to see needles opened and the station prepared before your session.'],
  ],
  experience: '', // e.g. "5 years"; hidden while empty
};
export const wa = (msg = 'Hi AURA Tattoo, I would like a consultation.') =>
  `https://wa.me/${studio.phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
export const tel = `tel:${studio.phone.replace(/\s/g, '')}`;
