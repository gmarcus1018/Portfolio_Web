// Single source of truth for site-wide info.
// Edit this file and the values update everywhere they appear.

export const SITE = {
  name: 'Grace Marcus',
  brand: 'grace.marcus',       // appears in the nav, terminal-style
  tagline: 'Hardware & Embedded Engineer',
  email: 'gracemarcus1018@gmail.com',
  github: 'https://github.com/gracemarcus1018-blip',
  githubUser: 'gracemarcus1018-blip',
  linkedin: 'https://www.linkedin.com/in/REPLACE_WITH_YOUR_LINKEDIN/',
  resumeUrl: '/resume.pdf',    // drop your PDF in /public as resume.pdf
  // Used by Astro for sitemap + canonical URLs. Update once you have a domain.
  url: 'https://gracemarcus.pages.dev',
} as const;

export const NAV = [
  { label: '~/projects', href: '/projects/' },
  { label: '~/about',    href: '/about/' },
  { label: '~/resume',   href: '/resume/' },
] as const;
