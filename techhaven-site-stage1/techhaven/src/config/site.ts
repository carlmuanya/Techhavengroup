// ---------------------------------------------------------------------------
// TechHaven Group — site settings.
// Edit the values in this file to update the whole site at once.
// Anything still in [SQUARE BRACKETS] is a placeholder: the site hides or
// works around placeholders (for example, "Call us" falls back to the
// contact page until a real phone number is set).
// ---------------------------------------------------------------------------

export const site = {
  name: 'TechHaven Group',
  legalName: 'TechHaven Group, LLC',
  url: 'https://techhavengroup.com',
  tagline: 'Secure, reliable IT for small offices that handle sensitive client information.',

  phone: '[TECHHAVEN PHONE]', // e.g. '(508) 555-0123'
  email: '[TECHHAVEN EMAIL]', // e.g. 'hello@techhavengroup.com'
  bookingUrl: '[CALENDLY OR BOOKING LINK]',
  googleReviewUrl: 'https://g.page/r/Ccc9VskY0WLHEBM/review',
  reviewCount: '[ADD REVIEW COUNT]', // e.g. '12'. Shown in the proof bar once set.

  state: 'Massachusetts',
  serviceArea: [
    'Greater Boston',
    'MetroWest and the I‑495 corridor',
    'Worcester County',
  ],
  remoteArea: 'Remote support anywhere in Massachusetts and Rhode Island',

  // Founder decision. false = keep the team anonymous (credentials are still
  // shown as "credentials on our team"). true = show name and bio on About.
  showFounder: false,
  founder: {
    name: 'Carl Muanya',
    title: 'Co-Founder',
    education: "Master's and Bachelor's in Cybersecurity, Johnson & Wales University",
  },
  credentials: [
    { short: 'CISM', long: 'Certified Information Security Manager' },
    { short: 'AZ-500', long: 'Microsoft Azure Security Engineer' },
    { short: 'CySA+', long: 'CompTIA Cybersecurity Analyst' },
    { short: "Master's", long: 'in Cybersecurity' },
  ],

  offer: 'Free 30-minute IT & security review',
};

/** True when a value is still an unfilled [PLACEHOLDER]. */
export const isPlaceholder = (v?: string) => !v || /^\[.*\]$/.test(v.trim());

export const phoneHref = () =>
  isPlaceholder(site.phone) ? '/contact/' : `tel:${site.phone.replace(/[^\d+]/g, '')}`;

export const bookingHref = () =>
  isPlaceholder(site.bookingUrl) ? '/contact/#review-form' : site.bookingUrl;

export const emailHref = () =>
  isPlaceholder(site.email) ? '/contact/' : `mailto:${site.email}`;

export const nav = [
  { label: 'Services', href: '/services/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'Free checklist', href: '/security-checklist/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];
