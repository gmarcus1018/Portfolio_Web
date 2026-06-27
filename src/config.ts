// Single source of truth for site-wide info.
// Edit this file and the values update everywhere they appear.

export const SITE = {
  name: 'Grace Marcus',
  brand: 'grace.marcus',       // appears in the nav, terminal-style
  tagline: 'Hardware & Embedded Engineer',
  email: 'gracemarcus1018@gmail.com',
  github: 'https://github.com/gmarcus1018',
  githubUser: 'gmarcus1018',
  linkedin: 'https://www.linkedin.com/in/grace-marcus-3a49b1189',
  resumeUrl: '/resume.pdf',    // drop your PDF in /public as resume.pdf
  // Used by Astro for sitemap + canonical URLs. Update once you have a domain.
  url: 'https://portfolio.gracemarcus.workers.dev',
} as const;

export const NAV = [
  { label: '~/projects', href: '/projects/' },
  { label: '~/about',    href: '/about/' },
  { label: '~/resume',   href: '/resume/' },
] as const;

// Info card on the homepage — edit values here.
// Visible-text-only; no layout in this object.
export const INFO = {
  status:    { label: 'status',    value: 'available',                                tone: 'green' },
  clearance: { label: 'clearance', value: 'eligible (Secret)',                        tone: 'warm'  },
  seeking:   { label: 'seeking',   value: 'hardware / embedded',                      tone: 'plain' },
  sector:    { label: 'skills',    value: 'KiCad, Altium, Quartus, Python',           tone: 'plain' },
  location:  { label: 'location',  value: 'open',                                     tone: 'plain' },
  graduated: { label: 'graduated', value: 'RIT · 2026',                               tone: 'plain' },
} as const;

// "Now" banner on homepage — update freely (signals an active engineer).
export const NOW = 'USB hub v1.0 housing in development';
