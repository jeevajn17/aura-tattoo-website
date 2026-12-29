// ALL media paths live here. To replace a photo or clip, overwrite the file in public/media/ or change the path below.
const M = '/media/';
const neutral = { studio: M + 'neutral-studio.jpg', process: M + 'neutral-process.jpg', detail: M + 'neutral-detail.jpg' }; // TEMPORARY: not real examples of those styles

export const media = {
  artist: '/images/artist.jpg',        // Artist section portrait (unchanged for now)
  about: neutral.studio,               // About section photo
  // Still image per tattoo style (Services, Portfolio, Detail pages, Hero image cards)
  styles: {
    realism: M + 'style-realism.jpg',
    traditional: M + 'style-traditional.jpg',
    minimalist: neutral.studio, watercolor: neutral.process, 'fine-line': neutral.detail,
    geometric: M + 'neutral-god.jpg', sketch:  M + 'neutral-text.png', blackwork: M + 'neutral-lion.jpg',
  },
  // Hero video cards (Hero only). Cards alternate image, video, image, video.
  hero: {
    traditional: { video: M + 'hero-clip-1.mp4', poster: M + 'hero-clip-1.jpg' },
    watercolor: { video: M + 'hero-clip-2.mp4', poster: M + 'hero-clip-2.jpg' },
    geometric: { video: M + 'hero-clip-3.mp4', poster: M + 'hero-clip-3.jpg' },
    blackwork: { video: M + 'hero-clip-4.mp4', poster: M + 'hero-clip-4.jpg' },
  },
};
