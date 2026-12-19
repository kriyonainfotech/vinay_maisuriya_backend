const editorial = (name) => '/images/editorial/' + name + '.jpg';
const studio = '/uploads/defaults/portrait-studio.jpg';
const lifestyle = '/uploads/defaults/portrait-lifestyle.jpg';
const keynote = '/uploads/defaults/hero-keynote.jpg';
const homeopathy = '/images/about-homeopathy.jpg';
const astrology = '/images/about-astrology.jpg';
const meditation = '/images/about-meditation.jpg';
const practice = '/images/about-practice.jpg';

const storyPhotos = {
  'dr-clinical-journey': [lifestyle, editorial('clinical-notes'), 'Consultation desk with a linen notebook and tea'],
  'dr-patient-first': [homeopathy, editorial('workshop-notes'), 'Notebook and cards laid out on a wooden table'],
  'dr-talks-workshops': [keynote, editorial('public-talks'), 'Lecture hall with blue seats and a lectern'],
  'dr-digital-outreach': [studio, editorial('digital-teaching'), 'Microphone and headphones on a teaching desk'],
};

const recognitionPhotos = {
  'dr-media-1': [homeopathy, editorial('recognition'), 'Illustrative photograph of a glass award'],
  'dr-media-3': [astrology, editorial('media-recording'), 'Microphone in a recording studio'],
};

const eventPhotos = {
  'ev-1': [keynote, editorial('seminar')],
  'ev-2': [meditation, editorial('breathwork')],
  'ev-3': [practice, editorial('homeopathy-questions')],
};

const programPhotos = {
  'service-homeopathy': [homeopathy, editorial('program-homeopathy'), 'Amber vials and a ceramic mortar on a clinic shelf'],
  'service-astrology': [astrology, editorial('program-astrology'), 'Vedic chart and brass compass beside clothbound books'],
  'service-meditation': [meditation, editorial('program-meditation'), 'Meditation cushion beside a softly lit studio window'],
  'course-reverse-diabetes': [lifestyle, editorial('diabetes-course'), 'Balanced Indian lunch with a course notebook'],
};

const videoPhotos = {
  'pod-1': [[homeopathy, keynote], editorial('video-homeopathy')],
  'pod-2': [[astrology, lifestyle], editorial('video-astrology')],
  'pod-3': [[meditation, '/uploads/defaults/book-mockup.svg'], editorial('video-meditation')],
  'pod-4': [studio, editorial('video-wellness')],
};

function refreshImages(entries, photos, field = 'image') {
  for (const entry of entries || []) {
    const photo = photos[entry.id];
    if (!photo) continue;
    const [old, next, alt] = photo;
    if (![old].flat().includes(entry[field])) continue;
    entry[field] = next;
    if (alt) entry.imageAlt = alt;
  }
}

function refreshGallery(gallery) {
  const photos = [
    [practice, 'home-clinic-gallery', 'The Practice', 'Consultation Space'],
    [studio, 'home-astrology-gallery', 'One-on-One Consultations', 'Vedic Astrology'],
    [homeopathy, 'home-meditation-gallery', 'Classical Homeopathic Practice', 'Quiet Meditation'],
  ];
  photos.forEach(([previous, next, previousCaption, caption], index) => {
    const imageKey = 'galleryImage' + (index + 1);
    const captionKey = 'galleryCaption' + (index + 1);
    if (gallery?.[imageKey] !== previous) return;
    gallery[imageKey] = editorial(next);
    if (gallery[captionKey] === previousCaption) gallery[captionKey] = caption;
  });
}

function refreshDefaultPhotos(content) {
  refreshImages(content.aboutPageStories, storyPhotos);
  refreshImages(content.aboutPageMedia?.items, recognitionPhotos);
  refreshImages(content.aboutPageEvents?.items, eventPhotos);
  refreshImages(content.programs, programPhotos);
  refreshImages(content.podcasts, videoPhotos, 'thumbnail');
  refreshGallery(content.programsSection?.gallery);
  refreshGallery(content.siteSettings?.copy);

  if (content.aboutPageIntro?.image === studio) content.aboutPageIntro.image = editorial('vinay-portrait');
  if (content.about?.image && content.about.image === content.aboutPageIntro?.image) {
    content.about.image = studio;
  }
  if (content.aboutPageQuote?.image === studio) content.aboutPageQuote.image = practice;
  if (content.credentials?.image === lifestyle) content.credentials.image = homeopathy;

  const digitalRecognition = content.aboutPageMedia?.items?.find(({ id }) => id === 'dr-media-3');
  if (digitalRecognition?.image?.endsWith('-a42ed3a3e30810fbed3c2fea7b59a44d.jpg') &&
      content.credentials?.image?.endsWith('-a42ed3a3e30810fbed3c2fea7b59a44d.jpg')) {
    digitalRecognition.image = editorial('media-recording');
    digitalRecognition.imageAlt = 'Microphone in a recording studio';
  }
}

module.exports = { refreshDefaultPhotos };
