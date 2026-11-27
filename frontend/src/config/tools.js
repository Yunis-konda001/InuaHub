// The tools are the different features that are available to the users.
import { Accessibility, Compass, Gauge, Mail, Sparkles } from 'lucide-react';

// InuaHub's six "next step" tools: used by the home page section and the /tools page.
// `access`: 'open' = anyone, no account; 'account' = free InuaHub account needed.
// `cta.to` for 'account' tools is where a signed-in student goes; visitors are sent to /register first.
export const TOOLS = [
  {
    id: 'options',
    icon: Compass,
    title: 'See your options',
    short: 'Type your KCSE or Form 4 results and see the degrees, diplomas and scholarships you can apply for.',
    access: 'open',
    time: '2 minutes',
    who: 'Kakuma Form 4 leavers, students waiting for results, and youth with results from another country.',
    what: 'You type your KCSE-style percentages or East African A-level grades. InuaHub compares them with entry requirements for universities, polytechnics and TVET colleges, and shows where you meet the minimum, where you are close, and what is missing. If your marks are low — common when schools are overcrowded — it shows real second-chance paths: a diploma, a re-sit plan, free skills courses and scholarships that look beyond grades.',
    steps: ['Choose Kenya (KCSE) or another system and enter your marks', 'See the programmes you qualify for, with any gap explained', 'Save your results to get your readiness score'],
    cta: { label: 'Check my options', to: '/next-step' },
    more: { label: 'Browse universities & colleges', to: '/universities' },
  },
  {
    id: 'readiness',
    icon: Gauge,
    title: 'Scholarship readiness score',
    short: 'See how ready you are for each scholarship, and exactly what to do next.',
    access: 'account',
    time: 'Always up to date',
    who: 'Every student preparing a scholarship application.',
    what: 'For each scholarship, InuaHub checks your profile, your results, your English level, the documents in your vault, your personal statement and your recommendation letters. You get a score like “72% ready” and a list of what is missing. Each missing item has a button that takes you straight to the fix.',
    steps: ['Save the scholarships you like', 'Open one to see your score and the missing items', 'Fix them one by one and watch the score grow'],
    cta: { label: 'See my readiness', to: '/scholarships?tab=saved' },
  },
  {
    id: 'accessibility',
    icon: Accessibility,
    title: 'Accessibility for everyone',
    short: 'Bigger text, high contrast, easy-to-read font, read aloud, voice typing and extra exam time.',
    access: 'open',
    time: 'One tap',
    who: 'Students with a disability, and anyone who finds small text or long reading hard.',
    what: 'Press the accessibility button at the top of any page to change text size, contrast and font, underline links, stop animations or have text read aloud. Students can also speak instead of typing, read transcripts of lesson audio, get extra time in exams, and filter scholarships and universities that support students with disabilities. Disability information is optional and private.',
    steps: ['Press the accessibility button at the top of the page', 'Choose what helps you; it is saved for next time', 'Set extra exam time in Profile → Accessibility'],
    cta: { label: 'Open accessibility settings', action: 'a11y' },
  },
  {
    id: 'fellowships',
    icon: Sparkles,
    title: 'Fellowships & summits',
    short: 'Browse a curated list of fellowships, leadership programmes and summits with links to each website.',
    access: 'open',
    time: 'Browse anytime',
    who: 'Students and young leaders looking for fellowships, summits, accelerators and related opportunities.',
    what: 'A carefully collected list of high-quality opportunities our team has experienced or been recommended. Each entry opens the official website in a new tab. Always do your own research before you apply.',
    steps: ['Open the list and search by name', 'Read the opportunity on its official website', 'Apply only on the official site — never through a middleman'],
    cta: { label: 'Browse fellowships & summits', to: '/fellowships' },
  },
  {
    id: 'letters',
    icon: Mail,
    title: 'Recommendation letters, made easy',
    short: 'Ask a teacher by email; they upload the letter from a link, with no account.',
    access: 'account',
    time: '2 minutes to ask',
    who: 'Students applying for scholarships and universities, and their teachers.',
    what: 'Most scholarships ask for two letters. You type your teacher’s name and email and what the letter is for. The teacher gets a polite email with a link where they can upload the letter (PDF or Word) or say they cannot write it. The letter is saved in your document vault, and you see its status: waiting, received or declined. You can send a reminder after 3 days.',
    steps: ['Profile → Letters → Ask a teacher', 'Your teacher uploads the letter from the email link', 'It appears in your documents, ready to use'],
    cta: { label: 'Ask a teacher', to: '/profile?tab=letters' },
  },
];

export const TOOL_FAQ = [
  ['Are these tools free?', 'Yes. Every tool is free. “See your options”, the university directory and accessibility settings work without an account. The readiness score and recommendation letters need a free InuaHub account.'],
  ['Does InuaHub connect to KNEC or the universities?', 'No. You type your own results, and the InuaHub team enters entry requirements from each institution’s official page. Requirements change every year, so always confirm on the official website before you apply.'],
  ['My results are from South Sudan, Somalia, DR Congo or another country. Can I use it?', 'Yes. Choose “Another school system” and type your percentages or grades. InuaHub estimates where you stand; the university makes the official conversion.'],
  ['Is my disability information shared?', 'No. It is optional, private, only used to show supportive scholarships and universities first, and you can delete it at any time. Mentors and other students never see it.'],
  ['My teacher has no InuaHub account. Can they still send a letter?', 'Yes. The email link works without an account for 60 days. If the email does not arrive, ask your teacher to check the spam folder, or send a reminder after 3 days.'],
];
