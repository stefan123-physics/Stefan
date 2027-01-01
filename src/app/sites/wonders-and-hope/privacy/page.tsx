import Link from 'next/link'
import PrivacyPolicy, { privacyPolicyMetadata } from '@/components/PrivacyPolicy'
import SitePolicyText from '@/components/SitePolicyText'
import { WONDERS_SITE_PRIVACY } from '@/data/site-privacy'

export const metadata = privacyPolicyMetadata(WONDERS_SITE_PRIVACY)

export default function WondersSitePrivacyPage() {
  return (
    <PrivacyPolicy policy={WONDERS_SITE_PRIVACY}>
      <SitePolicyText
        intro={
          <>
            This policy covers the Wonders and Hope website. The Android app has its{' '}
            <Link href="/apps/wonders-and-hope/privacy">own policy</Link>. The website needs no account and has no
            ads, analytics or tracking. It sets no cookies of its own.
          </>
        }
        browser="Your theme, your chosen path and sorting, the wonder you last read, your place in the guided tour, and your language, voice and sound choices for reading aloud. I don’t receive these. You can delete them by clearing this site’s data in your browser."
        loadsFontsAndIcons
        readAloud
      />
    </PrivacyPolicy>
  )
}
