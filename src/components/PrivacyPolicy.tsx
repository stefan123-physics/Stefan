import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from './Header'
import Sidebar from './Sidebar'
import { APP_PRIVACY_PATH, type AppPrivacy } from '@/data/app-privacy'
import { SHARE_IMAGE } from '@/data/share'

export function privacyPolicyMetadata(app: AppPrivacy): Metadata {
  const title = `${app.shortName} Privacy Policy - Stefan`

  return {
    title,
    description: app.description,
    openGraph: {
      images: [SHARE_IMAGE],
      title,
      description: app.description,
      url: `https://stefan.gift${app.privacyUrl}`,
      siteName: 'Stefan',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      images: [SHARE_IMAGE],
      title,
      description: app.description,
    },
  }
}

interface PrivacyPolicyProps {
  app: AppPrivacy
  children: React.ReactNode
}

/** The frame around an app's privacy policy. The policy text itself is passed as children. */
export default function PrivacyPolicy({ app, children }: PrivacyPolicyProps) {
  return (
    <div id="wrapper">
      <div id="main">
        <div className="inner">
          <Header title={app.shortName} />

          <section>
            <header className="main">
              <h1>{app.shortName} Privacy Policy</h1>
              <p>Last updated: {app.lastUpdated}</p>
            </header>

            <span className="image main">
              <Image
                src={app.image}
                alt={app.alt}
                width={1024}
                height={500}
                style={{ width: '100%', height: 'auto' }}
                priority
              />
            </span>

            {children}

            <ul className="actions">
              <li>
                <Link href={app.sitePath} className="button primary">
                  About {app.shortName}
                </Link>
              </li>
              <li>
                <Link href={APP_PRIVACY_PATH} className="button">
                  All app policies
                </Link>
              </li>
            </ul>
            <p>
              <Link href="/projects">← Back to projects</Link>
            </p>
          </section>
        </div>
      </div>
      <Sidebar />
    </div>
  )
}
