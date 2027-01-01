import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import { APP_PRIVACY, APP_PRIVACY_PATH } from '@/data/app-privacy'
import { SHARE_IMAGE } from '@/data/share'

const title = 'App Privacy Policies - Stefan'
const description = 'Privacy policies for the Android apps published by Stefan.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    images: [SHARE_IMAGE],
    title,
    description,
    url: `https://stefan.gift${APP_PRIVACY_PATH}`,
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

export default function AppPrivacyOverview() {
  return (
    <div id="wrapper">
      <div id="main">
        <div className="inner">
          <Header title="App Privacy" />

          <section>
            <header className="main">
              <h1>App Privacy Policies</h1>
            </header>
            <p>
              Each of my Android apps has its own privacy policy. Here is the short version of each,
              with a link to the full text. For this website, see the{' '}
              <Link href="/privacynotice">privacy notice</Link>.
            </p>

            <div className="posts">
              {APP_PRIVACY.map((app) => (
                <article key={app.packageName}>
                  <Link href={app.privacyUrl} className="image">
                    <Image
                      src={app.image}
                      alt={app.alt}
                      width={1024}
                      height={500}
                      style={{ width: '100%', height: 'auto' }}
                    />
                  </Link>
                  <h2>{app.name}</h2>
                  <p>{app.summary}</p>
                  <p>Last updated: {app.lastUpdated}</p>
                  <ul className="actions">
                    <li>
                      <Link href={app.privacyUrl} className="button primary">
                        Privacy policy
                      </Link>
                    </li>
                    <li>
                      <Link href={app.sitePath} className="button">
                        App info
                      </Link>
                    </li>
                  </ul>
                </article>
              ))}
            </div>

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
