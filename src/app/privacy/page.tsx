import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import { APP_PRIVACY, type AppPrivacy } from '@/data/app-privacy'
import { PRIVACY_PATH, SITE_PRIVACY, type SitePrivacy } from '@/data/site-privacy'
import { SHARE_IMAGE } from '@/data/share'

const title = 'Privacy & Legal - Stefan'
const description =
  'The privacy notice and legal notice of stefan.gift, and the privacy policies of my websites and Android apps.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    images: [SHARE_IMAGE],
    title,
    description,
    url: `https://stefan.gift${PRIVACY_PATH}`,
    siteName: 'Stefan',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: [SHARE_IMAGE],
    title,
    description,
  },
}

function PolicyCard({ policy, height }: { policy: AppPrivacy | SitePrivacy; height: number }) {
  return (
    <article>
      <Link href={policy.privacyUrl} className="image" aria-label={`${policy.name} privacy policy`}>
        <Image
          src={policy.image}
          alt={policy.alt}
          width={height === 630 ? 1200 : 1024}
          height={height}
          style={{ width: '100%', height: 'auto' }}
        />
      </Link>
      <h3>{policy.name}</h3>
      <p>{policy.summary}</p>
      <ul className="actions">
        <li>
          <Link href={policy.privacyUrl} className="button" aria-label={`${policy.name} privacy policy`}>
            Privacy policy
          </Link>
        </li>
      </ul>
    </article>
  )
}

export default function PrivacyOverview() {
  return (
    <div id="wrapper">
      <div id="main">
        <div className="inner">
          <Header title="Privacy & Legal" />

          <section>
            <header className="main">
              <h1>Privacy &amp; Legal</h1>
            </header>
            <p>
              Everything about privacy in one place: this website, my other websites and my Android
              apps.
            </p>

            <h2 id="this-website">This website</h2>
            <p>How stefan.gift handles your information, and the terms for using it.</p>
            <ul className="actions">
              <li>
                <Link href="/privacynotice" className="button primary">Privacy notice</Link>
              </li>
              <li>
                <Link href="/legalnotice" className="button">Legal notice</Link>
              </li>
            </ul>
          </section>

          <section>
            <header className="major">
              <h2 id="websites">My websites</h2>
            </header>
            <div className="posts">
              {SITE_PRIVACY.map((site) => (
                <PolicyCard key={site.privacyUrl} policy={site} height={630} />
              ))}
            </div>
          </section>

          <section>
            <header className="major">
              <h2 id="apps">My Android apps</h2>
            </header>
            <div className="posts">
              {APP_PRIVACY.map((app) => (
                <PolicyCard key={app.privacyUrl} policy={app} height={500} />
              ))}
            </div>
          </section>
        </div>
      </div>
      <Sidebar />
    </div>
  )
}
