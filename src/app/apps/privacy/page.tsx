import { Metadata } from 'next'
import Link from 'next/link'
import { PRIVACY_PATH } from '@/data/site-privacy'

const NEW_ADDRESS = `${PRIVACY_PATH}#apps`

export const metadata: Metadata = {
  title: 'App Privacy Policies - Stefan',
  alternates: { canonical: `https://stefan.gift${PRIVACY_PATH}` },
}

/** The app policies moved to the shared privacy page. This keeps the old address working. */
export default function AppPrivacyMoved() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${NEW_ADDRESS}`} />
      <p>
        The app privacy policies have moved to the <Link href={NEW_ADDRESS}>privacy and legal page</Link>.
      </p>
    </>
  )
}
