export const studio = {
  name: 'AURA Tattoo',
  blurb: 'Custom tattoos in Sattur, designed around your story.',
  phone: '+91 98765 43210', // CONFIRM: looks like a sample number
  email: '', // add once verified
  address: 'Aura_Tattoo_Studio, N.P MALIGAI, 40/5, Main Rd, Near ST COURIER, Padanthal, Sattur, Tamil Nadu 626203, India',
  hours: [['Monday – Saturday', '9 AM – 8 PM'], ['Sunday', '9 AM – 6 PM']],
  instagram: 'https://www.instagram.com/aura_tattoo_official/',
  facebook: '', // icon link appears when filled
};
export const artist = {
  name: 'Sithanathan', role: 'Founder & Lead Artist', photo: '/images/artist.jpg',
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
