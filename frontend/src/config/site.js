import {
  Accessibility, BookOpen, Building2, ChartNoAxesColumn, CircleHelp, Compass, GraduationCap, Handshake, Info, ListOrdered, Newspaper, ShieldCheck, Sparkles, Target, UsersRound, Mountain,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────────
//  InuaHub contact details and social media.
//  Edit this file to change what appears in the footer.
// ─────────────────────────────────────────────────────────────
export const SITE = {
  contactEmail: 'hello.InuaHub@gmail.com',
  partnersEmail: 'hello.InuaHub@gmail.com',

  // Leave phone empty ('') to hide it.
  phone: '',                      // e.g. '+254 700 000 000'

  address: {
    lines: ['Kakuma Refugee Camp', 'Turkana County, Kenya'],
    // Optional link that opens the address in Google Maps. Leave empty to show plain text.
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kakuma%20Refugee%20Camp%2C%20Kenya',
  },

  // Put your real page links here. Until a link is added, its icon is shown
  // but does nothing (and a reminder appears on hover while developing).
  social: {
    facebook: '',   // e.g. 'https://www.facebook.com/yourpage'
    instagram: '',  // e.g. 'https://www.instagram.com/yourpage'
    x: '',          // e.g. 'https://x.com/yourpage'
    linkedin: '',   // e.g. 'https://www.linkedin.com/company/yourpage'
    whatsapp: '',   // e.g. 'https://wa.me/254700000000'
    youtube: '',    // e.g. 'https://www.youtube.com/@yourchannel'
  },
};

// Navbar links. `to` opens a page, `id` scrolls to a section of the home page, `children` makes a dropdown.
// `icon` is shown in the phone menu.
export const NAV_ITEMS = [
  { to: '/learn', label: 'Courses', icon: BookOpen },
  { to: '/opportunities', label: 'Opportunities', icon: GraduationCap },
  {
    label: 'Tools',
    icon: Sparkles,
    children: [
      { to: '/tools', label: 'All free tools', icon: Sparkles },
      { to: '/next-step', label: 'See your options (KCSE results)', icon: Compass },
      { to: '/universities', label: 'Universities & colleges', icon: Building2 },
      { to: '/scam-check', label: 'Scholarship scam checker', icon: ShieldCheck },
      { to: '/fellowships', label: 'Fellowships & summits', icon: Mountain },
    ],
  },
  { to: '/news', label: 'News', icon: Newspaper },
  {
    label: 'About',
    icon: Info,
    children: [
      { id: 'mission', label: 'Our mission', icon: Target },
      { id: 'how-it-works', label: 'How it works', icon: ListOrdered },
      { id: 'accessibility', label: 'Accessibility', icon: Accessibility },
      { id: 'impact', label: 'Our impact', icon: ChartNoAxesColumn },
      { id: 'team', label: 'Our team', icon: UsersRound },
      { id: 'partners', label: 'Partner', icon: Handshake },
      { id: 'faq', label: 'FAQ', icon: CircleHelp },
    ],
  },
];

// "Our impact" section on the home page.
// These are GOALS, and the page labels them as goals. Change the numbers and the year to your real targets.
// Live numbers (scholarships, courses, lessons, students) are shown underneath automatically from the database.
export const IMPACT = {
  goalYear: 2027,
  goals: [
    { value: 5000, label: 'Kakuma students learning on InuaHub' },
    { value: 200, label: 'refugee-friendly scholarships listed' },
    { value: 1500, label: 'mentor sessions held' },
    { value: 7, label: 'Kakuma secondary schools reached' },
  ],
};
