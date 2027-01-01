/** One page for everything about privacy and legal matters, linked once from the menu. */
export const PRIVACY_PATH = '/privacy/'

/** The privacy policy of one of my websites. Each website links to its own page here. */
export interface SitePrivacy {
  name: string
  /** Name used in the page title and heading. */
  shortName: string
  siteUrl: string
  privacyUrl: string
  /** 1200 x 630 */
  image: string
  alt: string
  /** Language the policy is written in. */
  lang: 'en' | 'nl'
  /** Change this whenever the policy text changes. */
  lastUpdated: string
  /** Meta description of the policy page. */
  description: string
  /** What the overview page says about the website. */
  summary: string
}

export const SCOOTMOBIEL_PRIVACY: SitePrivacy = {
  name: 'Scootmobieltocht Hoorn',
  shortName: 'Scootmobieltocht Hoorn',
  siteUrl: 'https://scootmobieltocht-hoorn-nl.vercel.app/',
  privacyUrl: '/sites/scootmobieltocht/privacy/',
  image: '/images/privacy/scootmobieltocht.webp',
  alt: 'Een man op een scootmobiel op een fietspad langs het water, met molens op de achtergrond',
  lang: 'nl',
  lastUpdated: '1 januari 2027',
  description:
    'Privacyverklaring van Scootmobieltocht Hoorn. Geen account, geen advertenties en geen tracking; je route wordt in je eigen browser berekend.',
  summary:
    'In Dutch. Routes are worked out in your own browser, and your location is used only if you ask for it.',
}

export const BIBLE_PRIVACY: SitePrivacy = {
  name: 'Holy Bible Reader',
  shortName: 'Holy Bible Reader',
  siteUrl: 'https://bible-old-and-new-testament.vercel.app/',
  privacyUrl: '/sites/bible/privacy/',
  image: '/images/privacy/bible.webp',
  alt: 'Holy Bible Reader, with the Old and New Testament',
  lang: 'en',
  lastUpdated: '1 January 2027',
  description:
    'Privacy policy for the Holy Bible Reader website. No account, no ads, no analytics and no tracking; your settings stay in your browser.',
  summary: 'No account, no ads and no tracking. Your reading settings stay in your browser.',
}

export const WONDERS_SITE_PRIVACY: SitePrivacy = {
  name: 'Wonders and Hope website',
  shortName: 'Wonders and Hope Website',
  siteUrl: 'https://wonders-and-hope.vercel.app/',
  privacyUrl: '/sites/wonders-and-hope/privacy/',
  image: '/images/privacy/wonders-and-hope.webp',
  alt: 'Wonders and Hope, 178 moments when the impossible gave way',
  lang: 'en',
  lastUpdated: '1 January 2027',
  description:
    'Privacy policy for the Wonders and Hope website. No account, no ads, no analytics and no tracking; your reading place stays in your browser.',
  summary: 'No account, no ads and no tracking. Your reading place and settings stay in your browser.',
}

export const GLOSS_SITE_PRIVACY: SitePrivacy = {
  name: 'Beautiful Words (Gloss) website',
  shortName: 'Beautiful Words Website',
  siteUrl: 'https://gloss-navy.vercel.app/',
  privacyUrl: '/sites/gloss/privacy/',
  image: '/images/privacy/gloss.webp',
  alt: 'Beautiful Words, simple, curated literature',
  lang: 'en',
  lastUpdated: '1 January 2027',
  description:
    'Privacy policy for the Beautiful Words (Gloss) website. No account, no ads, no analytics and no tracking; your favourite words stay in your browser.',
  summary: 'No account, no ads and no tracking. Your favourite words stay in your browser.',
}

export const FORTY_DAYS_PRIVACY: SitePrivacy = {
  name: 'Forty Days',
  shortName: 'Forty Days',
  siteUrl: 'https://forty-days-mu.vercel.app/',
  privacyUrl: '/sites/forty-days/privacy/',
  image: '/images/privacy/forty-days.webp',
  alt: 'Forty Days, a grid of boxes with one for each day kept',
  lang: 'en',
  lastUpdated: '1 January 2027',
  description:
    'Privacy policy for the Forty Days website. No account, no ads, no analytics and no tracking; your days are kept only in your own browser.',
  summary: 'No account, no ads and no tracking. Your forty days are kept only in your own browser.',
}

export const PERIODIC_TABLE_PRIVACY: SitePrivacy = {
  name: 'Interactive Periodic Table',
  shortName: 'Periodic Table',
  siteUrl: 'https://periodic-table-eight-swart.vercel.app/',
  privacyUrl: '/sites/periodic-table/privacy/',
  image: '/images/privacy/periodic-table.webp',
  alt: 'Periodic table of all 118 elements, colour-coded by category',
  lang: 'en',
  lastUpdated: '1 January 2027',
  description:
    'Privacy policy for the Interactive Periodic Table website. No account, no ads, no analytics and no tracking; only your theme is kept in your browser.',
  summary: 'No account, no ads and no tracking. Only your light or dark theme is kept in your browser.',
}

export const SITE_PRIVACY: SitePrivacy[] = [
  SCOOTMOBIEL_PRIVACY,
  BIBLE_PRIVACY,
  WONDERS_SITE_PRIVACY,
  GLOSS_SITE_PRIVACY,
  FORTY_DAYS_PRIVACY,
  PERIODIC_TABLE_PRIVACY,
]
