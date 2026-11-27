// Mentor-centred support for Kakuma: scholarship alumni and helpers list what they
// can guide on; students find the right person by pathway and help topic.

export const SCHOLARSHIP_PATHWAYS = [
  'WUSC Student Refugee Program',
  'DAFI Scholarship',
  'Elimu Scholarship',
  'Mastercard Foundation Scholars',
  'Windle International / Trust',
  'Borderless Higher Education (BHER)',
  'Connected / online learning programmes',
  'Kenyan university & TVET admissions',
  'Other refugee scholarships',
];

export const HELP_TOPICS = [
  'Scholarship applications',
  'Personal statement / essays',
  'Document preparation',
  'Interview preparation',
  'Choosing a programme',
  'University admissions (Kenya)',
  'English writing',
  'Computer skills',
  'Settling in after arrival',
  'Scam / fake offer questions',
  'Refugee rights & education',
];

// Kept as alias so older screens can import either name.
export const EXPERTISE = HELP_TOPICS;

export const MENTOR_LANGS = [
  'English', 'Kiswahili', 'Arabic', 'Somali', 'Juba Arabic', 'Dinka', 'Nuer', 'French', 'Amharic', 'Other',
];

export const SESSION_TOPICS = [
  ...HELP_TOPICS,
  'Other',
];
