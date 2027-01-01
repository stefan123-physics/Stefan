import { ANIMAL_GUESSES } from './animal-guesses'
import { GLOSS } from './gloss'
import { MUSIC_GUESSES } from './music-guesses'
import { WONDERS_AND_HOPE } from './wonders-and-hope'

/** Overview page that lists the privacy policy of every app. */
export const APP_PRIVACY_PATH = '/apps/privacy/'

export interface AppPrivacy {
  name: string
  /** Name used in the page title and heading, when shorter than the store name. */
  shortName: string
  packageName: string
  sitePath: string
  privacyUrl: string
  playStoreUrl: string
  image: string
  alt: string
  /** Change this whenever the policy text changes. */
  lastUpdated: string
  /** Meta description of the policy page. */
  description: string
  /** What the overview page says about the app. */
  summary: string
}

export const WONDERS_AND_HOPE_PRIVACY: AppPrivacy = {
  name: WONDERS_AND_HOPE.name,
  shortName: WONDERS_AND_HOPE.name,
  packageName: WONDERS_AND_HOPE.packageName,
  sitePath: WONDERS_AND_HOPE.sitePath,
  privacyUrl: WONDERS_AND_HOPE.privacyUrl,
  playStoreUrl: WONDERS_AND_HOPE.playStoreUrl,
  image: '/images/wonders-and-hope.webp',
  alt: 'Wonders and Hope Bible app with miracle cards and highlighted scripture',
  lastUpdated: '6 December 2026',
  description:
    'Privacy policy for the Wonders and Hope Android app. Free, ad-free, offline, no account; notes and kept verses stay on your device, and the app has no internet permission.',
  summary:
    'No account, no ads and no internet permission. Your notes, kept verses and reading position stay on your device.',
}

export const GLOSS_PRIVACY: AppPrivacy = {
  name: GLOSS.storeName,
  shortName: GLOSS.name,
  packageName: GLOSS.packageName,
  sitePath: GLOSS.sitePath,
  privacyUrl: GLOSS.privacyUrl,
  playStoreUrl: GLOSS.playStoreUrl,
  image: '/images/gloss.webp',
  alt: 'Gloss, a lexicon of lovely language',
  lastUpdated: '1 January 2027',
  description:
    'Privacy policy for the Gloss Android app (Beautiful Words). Free, ad-free, no account; saved words stay on your device, and only the contact form sends anything.',
  summary:
    'No account, no ads and no tracking. Saved words stay on your device, and you only send us something if you use the optional contact form.',
}

export const ANIMAL_GUESSES_PRIVACY: AppPrivacy = {
  name: ANIMAL_GUESSES.name,
  shortName: ANIMAL_GUESSES.name,
  packageName: ANIMAL_GUESSES.packageName,
  sitePath: ANIMAL_GUESSES.sitePath,
  privacyUrl: ANIMAL_GUESSES.privacyUrl,
  playStoreUrl: ANIMAL_GUESSES.playStoreUrl,
  image: '/images/animal_guesses.webp',
  alt: 'Animal Guesses app on Google Play',
  lastUpdated: '6 December 2026',
  description:
    'Privacy policy for the Animal Guesses Android app. A free, offline animal-sound quiz for children: no account, no ads, no tracking, no permissions, and nothing leaves your device.',
  summary:
    'Made with children in mind. Works offline, asks for no permissions and saves nothing about you or your play.',
}

export const MUSIC_GUESSES_PRIVACY: AppPrivacy = {
  name: MUSIC_GUESSES.name,
  shortName: MUSIC_GUESSES.name,
  packageName: MUSIC_GUESSES.packageName,
  sitePath: MUSIC_GUESSES.sitePath,
  privacyUrl: MUSIC_GUESSES.privacyUrl,
  playStoreUrl: MUSIC_GUESSES.playStoreUrl,
  image: '/images/music_guesses.webp',
  alt: 'Music Guesses app on Google Play',
  lastUpdated: '6 December 2026',
  description:
    'Privacy policy for the Music Guesses Android app. A free, offline instrument-sound quiz: no account, no ads, no tracking, no permissions, and nothing leaves your device.',
  summary:
    'Suitable for families. Works offline, asks for no permissions and saves nothing about you or your play.',
}

/** In the same order as on the projects page. */
export const APP_PRIVACY: AppPrivacy[] = [
  WONDERS_AND_HOPE_PRIVACY,
  GLOSS_PRIVACY,
  ANIMAL_GUESSES_PRIVACY,
  MUSIC_GUESSES_PRIVACY,
]
