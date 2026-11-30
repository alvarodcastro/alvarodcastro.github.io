export interface SEOMeta {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogImageAlt?: string;
  noIndex?: boolean;
}

export const defaultSEO = {
  siteName: 'Alvaro de Castro',
  homeTitle: 'Alvaro de Castro — PhD Student & Cybersecurity Researcher',
  titleTemplate: '%s | Alvaro de Castro',
  description:
    'Academic website of Alvaro de Castro, an MSCA Fellow and PhD student at the University of Padua researching automotive and cyber-physical systems security.',
  ogImage: {
    src: '/og-default.png',
    width: 1200,
    height: 630,
    alt: 'Alvaro de Castro, MSCA Doctoral Fellow and Cybersecurity Researcher at the University of Padua',
  },
};

export function buildTitle(pageTitle?: string): string {
  if (!pageTitle) return defaultSEO.homeTitle;
  return defaultSEO.titleTemplate.replace('%s', pageTitle);
}
