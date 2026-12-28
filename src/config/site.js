// Central company details. Edit here once and the whole site updates.
export const SITE = {
  name: 'SkillBridge',
  tagline: 'Learn by Solving. Grow by Doing.',
  company: 'Kharanshu Group of Industries',
  email: 'kharanshusekhardas01@gmail.com',
  owner: { name: 'Kharanshu Sekhar Das', title: 'Chairman and Founder', org: 'Kharanshu Group of Industries' },
  // Add your real profile links here. Empty ones are not shown on the site.
  social: { linkedin: 'https://www.linkedin.com/in/kharanshu-sekhar-das-738035316', instagram: '', x: '', youtube: '' },
  lastUpdated: '28 December 2026',
}

const enc = encodeURIComponent
export const mailtoLink = (subject = '', body = '') => `mailto:${SITE.email}?subject=${enc(subject)}&body=${enc(body)}`
export const gmailLink = (subject = '', body = '') =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(SITE.email)}&su=${enc(subject)}&body=${enc(body)}`
