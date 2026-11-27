// ─────────────────────────────────────────────────────────────
//  Photos used on the home page and related sections.
//  Files live in frontend/public/photos/ (and team/, testimonials/).
// ─────────────────────────────────────────────────────────────
// The photos are used on the home page and related sections.
const local = (path, alt, focus) => ({
  src: path,
  alt,
  credit: 'InuaHub',
  page: '',
  ...(focus ? { focus } : {}),
});

// Big photos behind the home page hero (they fade from one to the next).
export const HERO_PHOTOS = [
  local('/photos/students-laptops.jfif', 'Elimisha students busy working on their laptops', 'center'),
  local('/photos/elimisha-c5-team.jfif', 'Elimisha Kakuma C5 team group photo', 'center'),
  local('/photos/graduation-full.jfif', 'Students in graduation gowns celebrating together', 'center 30%'),
];

// Mission section: one large photo and one small photo on top of it.
export const MISSION_PHOTOS = {
  main: local('/photos/graduation.jpeg', 'Graduates celebrating after completing their programme'),
  small: local('/photos/student-portrait.jfif', 'An Elimisha Kakuma student portrait'),
};

// FAQ section: photo on the right of the questions.
export const FAQ_PHOTO = local('/photos/student-portrait.jfif', 'An Elimisha Kakuma student ready to learn');

// Placeholder people ("Sample team member", "Sample student"): used only for sample items.
export const SAMPLE_PHOTOS = {
  team: {
    'Mentorship Lead': '/team/kumi-yunis.jpeg',
    'Curriculum Lead': '/team/auxilio-onorio.jpeg',
    'Refugee Outreach Lead': '/testimonials/sebit-oburack.jfif',
  },
  testimonials: {
    'S6 graduate': '/testimonials/butrus-ibrahim.jpeg',
    'University applicant': '/testimonials/sebit-oburack.jfif',
    'Admissions counsellor': '/team/auxilio-onorio.jpeg',
  },
};
export const samplePhoto = (kind, item) => item.photoUrl || (item.isSample ? SAMPLE_PHOTOS[kind]?.[item.role] : null) || null;

// Background of the "Our goals" numbers band.
export const STATS_PHOTO = local('/photos/elimisha-c5-team.jfif', '');

// Course pictures, keyed by course slug. Used when a course has no admin thumbnail.
export const COURSE_PHOTOS = {
  'english-reading': { src: '/photos/student-portrait.jfif', alt: 'An Elimisha student focused on learning', credit: 'InuaHub', page: '' },
  'english-writing-basics': { src: '/photos/students-laptops.jfif', alt: 'Students writing and working on laptops', credit: 'InuaHub', page: '' },
  'english-essays': { src: '/photos/students-laptops.jfif', alt: 'Students working on essays and applications', credit: 'InuaHub', page: '' },
  'english-speaking': { src: '/photos/elimisha-c5-team.jfif', alt: 'Students practising together as a team', credit: 'InuaHub', page: '' },
  'english-scholarship-writing': { src: '/photos/graduation.jpeg', alt: 'Graduates who completed scholarship applications', credit: 'InuaHub', page: '' },
  'computer-intro': { src: '/photos/students-laptops.jfif', alt: 'Students learning computer skills on laptops', credit: 'InuaHub', page: '' },
  'computer-internet-email': { src: '/photos/students-laptops.jfif', alt: 'Students using the internet on laptops', credit: 'InuaHub', page: '' },
  'computer-digital-tools': { src: '/photos/elimisha-c5-team.jfif', alt: 'Students using digital tools together', credit: 'InuaHub', page: '' },
  'computer-university-online': { src: '/photos/graduation-full.jfif', alt: 'Students preparing for university pathways', credit: 'InuaHub', page: '' },
};
export const coursePhoto = (c) => c?.thumbnailUrl || COURSE_PHOTOS[c?.slug || c?.courseSlug]?.src || null;

// "Who InuaHub is for" cards.
export const AUDIENCE_PHOTOS = {
  graduates: { src: '/photos/graduation.jpeg', alt: 'Graduates celebrating after secondary school' },
  refugees: { src: '/photos/students-laptops.jfif', alt: 'Refugee students studying on laptops' },
  mentors: { src: '/photos/elimisha-c5-team.jfif', alt: 'Mentors and students supporting each other' },
};

// Scholarships page hero: graduation photos that fade from one to the next.
export const SCHOLAR_PHOTOS = [
  local('/photos/graduation-full.jfif', 'Students in graduation gowns celebrating together', 'center 30%'),
  local('/photos/graduation.jpeg', 'Graduates celebrating after completing their programme', 'center 30%'),
  local('/photos/elimisha-c5-team.jfif', 'Elimisha Kakuma C5 team group photo', 'center'),
  local('/photos/students-laptops.jfif', 'Students preparing scholarship applications on laptops', 'center'),
  local('/photos/student-portrait.jfif', 'An Elimisha Kakuma student portrait', 'center 30%'),
];

// Scholarship card photos by slug. Own admin "Card photo link" always wins.
const PLACES = {
  gradGroup: { src: '/photos/graduation-full.jfif', alt: 'Students in graduation gowns celebrating together' },
  gradTwo: { src: '/photos/graduation.jpeg', alt: 'Graduates celebrating together' },
  gradGowns: { src: '/photos/graduation-full.jfif', alt: 'Students in graduation gowns' },
  gradWoman: { src: '/photos/student-portrait.jfif', alt: 'A student ready for the next step' },
  gradMan: { src: '/testimonials/sebit-oburack.jfif', alt: 'A graduate looking ahead' },
  studyGroup: { src: '/photos/students-laptops.jfif', alt: 'Students studying together on laptops' },
  team: { src: '/photos/elimisha-c5-team.jfif', alt: 'Elimisha Kakuma team and students' },
  nairobi: { src: '/photos/graduation.jpeg', alt: 'Graduates celebrating opportunities in Kenya' },
  kampala: { src: '/photos/graduation-full.jfif', alt: 'Graduates celebrating together' },
  kigali: { src: '/photos/elimisha-c5-team.jfif', alt: 'Students and mentors celebrating progress' },
  capeTown: { src: '/photos/graduation.jpeg', alt: 'Graduates celebrating together' },
  uct: { src: '/photos/graduation-full.jfif', alt: 'Graduates celebrating university pathways' },
  london: { src: '/photos/graduation.jpeg', alt: 'Graduates celebrating international opportunities' },
  oxford: { src: '/photos/graduation-full.jfif', alt: 'Graduates celebrating scholarship pathways' },
  heidelberg: { src: '/photos/students-laptops.jfif', alt: 'Students preparing for study abroad' },
  seoul: { src: '/photos/student-portrait.jfif', alt: 'A student preparing for an international scholarship' },
  beijing: { src: '/photos/students-laptops.jfif', alt: 'Students preparing applications for study abroad' },
  istanbul: { src: '/photos/elimisha-c5-team.jfif', alt: 'Students and mentors supporting applications' },
  paris: { src: '/photos/graduation.jpeg', alt: 'Graduates celebrating international study' },
  tokyo: { src: '/photos/graduation-full.jfif', alt: 'Graduates celebrating scholarship success' },
  usa: { src: '/photos/students-laptops.jfif', alt: 'Students preparing for study opportunities' },
};
export const SCHOLARSHIP_PHOTOS = {
  'wusc-student-refugee-program-srp': { src: '/scholarships/wusc.png', alt: 'WUSC Student Refugee Program' },
  'mastercard-foundation-scholars': PLACES.gradGroup,
  'unhcr-dafi': PLACES.studyGroup,
  'daad-development': PLACES.heidelberg,
  'african-union-scholarships': PLACES.gradGowns,
  'aga-khan-isp': PLACES.gradWoman,
  'korean-gks': PLACES.seoul,
  'chinese-government-csc': PLACES.beijing,
  'turkiye-burslari': PLACES.istanbul,
  'eiffel-excellence': PLACES.paris,
  'mext-japan': PLACES.tokyo,
  'commonwealth-masters': PLACES.oxford,
  chevening: PLACES.london,
  'fulbright-foreign-student': PLACES.usa,
  'intra-africa-mobility': PLACES.gradTwo,
  'rwanda-government': PLACES.kigali,
  'uct-international': PLACES.uct,
  'uon-bursary': PLACES.nairobi,
  'makerere-international': PLACES.kampala,
  'afdb-japan': PLACES.gradMan,
  'mandela-rhodes': PLACES.capeTown,
};
export const SCHOLARSHIP_BY_COUNTRY = {
  'United Kingdom': PLACES.london, Germany: PLACES.heidelberg, 'South Korea': PLACES.seoul, China: PLACES.beijing,
  'Türkiye': PLACES.istanbul, Turkey: PLACES.istanbul, France: PLACES.paris, Japan: PLACES.tokyo, 'United States': PLACES.usa,
  Rwanda: PLACES.kigali, 'South Africa': PLACES.capeTown, Kenya: PLACES.nairobi, Uganda: PLACES.kampala,
};
export function scholarshipPhoto(s) {
  if (s?.imageUrl) return { src: s.imageUrl, alt: '' };
  return SCHOLARSHIP_PHOTOS[s?.slug] || SCHOLARSHIP_BY_COUNTRY[s?.hostCountry] || PLACES.gradGroup;
}

// Scholarship page side box ("Need help applying?").
export const HELP_PHOTO = { src: '/photos/elimisha-c5-team.jfif', alt: 'Mentors and students supporting each other' };

// News & guides pictures.
const POST_PHOTOS = {
  'documents-for-scholarship-applications': { src: '/photos/students-laptops.jfif', alt: 'Students preparing documents on laptops' },
  'personal-statement-that-sounds-like-you': { src: '/photos/student-portrait.jfif', alt: 'A student preparing their story' },
  'how-to-spot-a-scholarship-scam': { src: '/testimonials/sebit-oburack.jfif', alt: 'A student checking information carefully' },
  'welcome-to-InuaHub': { src: '/photos/elimisha-c5-team.jfif', alt: 'The Elimisha Kakuma community behind InuaHub' },
};
const POST_BY_TYPE = {
  guide: { src: '/photos/students-laptops.jfif', alt: 'Students studying together on laptops' },
  news: { src: '/photos/graduation-full.jfif', alt: 'Graduates celebrating together' },
  story: { src: '/photos/graduation.jpeg', alt: 'A graduate celebrating their next step' },
};
export const postPhoto = (p) => (p?.coverUrl ? { src: p.coverUrl, alt: '' } : POST_PHOTOS[p?.slug] || POST_BY_TYPE[p?.category] || POST_BY_TYPE.guide);
