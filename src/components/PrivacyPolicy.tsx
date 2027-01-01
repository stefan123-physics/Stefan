import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from './Header'
import Sidebar from './Sidebar'
import type { AppPrivacy } from '@/data/app-privacy'
import { PRIVACY_PATH, type SitePrivacy } from '@/data/site-privacy'
import { SHARE_IMAGE } from '@/data/share'

type Policy = AppPrivacy | SitePrivacy

const isSite = (policy: Policy): policy is SitePrivacy => 'siteUrl' in policy

const LABELS = {
  en: {
    title: (name: string) => `${name} Privacy Policy`,
    updated: 'Last updated',
    visit: 'Visit the website',
    all: 'All privacy policies',
  },
  nl: {
    title: (name: string) => `Privacyverklaring ${name}`,
    updated: 'Laatst bijgewerkt',
    visit: 'Naar de website',
    all: 'Alle privacyverklaringen',
  },
}

export function privacyPolicyMetadata(policy: Policy): Metadata {
  const lang = isSite(policy) ? policy.lang : 'en'
  const title = `${LABELS[lang].title(policy.shortName)} - Stefan`

  return {
    title,
    description: policy.description,
    openGraph: {
      images: [SHARE_IMAGE],
      title,
      description: policy.description,
      url: `https://stefan.gift${policy.privacyUrl}`,
      siteName: 'Stefan',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      images: [SHARE_IMAGE],
      title,
      description: policy.description,
    },
  }
}

interface PrivacyPolicyProps {
  policy: Policy
  children: React.ReactNode
}

/** The frame around the privacy policy of an app or a website. The text itself is passed as children. */
export default function PrivacyPolicy({ policy, children }: PrivacyPolicyProps) {
  const site = isSite(policy) ? policy : null
  const lang = site?.lang ?? 'en'
  const labels = LABELS[lang]

  return (
    <div id="wrapper">
      <div id="main">
        <div className="inner">
          <Header title={policy.shortName} />

          <section lang={lang}>
            <header className="main">
              <h1>{labels.title(policy.shortName)}</h1>
              <p>{labels.updated}: {policy.lastUpdated}</p>
            </header>

            <span className="image main">
              <Image
                src={policy.image}
                alt={policy.alt}
                width={site ? 1200 : 1024}
                height={site ? 630 : 500}
                style={{ width: '100%', height: 'auto' }}
                priority
              />
            </span>

            {children}

            <ul className="actions">
              <li>
                {site ? (
                  <a href={site.siteUrl} className="button primary">
                    {labels.visit}
                  </a>
                ) : (
                  <Link href={(policy as AppPrivacy).sitePath} className="button primary">
                    About {policy.shortName}
                  </Link>
                )}
              </li>
              <li>
                <Link href={PRIVACY_PATH} className="button">
                  {labels.all}
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </div>
      <Sidebar />
    </div>
  )
}
