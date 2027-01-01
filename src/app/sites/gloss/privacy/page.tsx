import Link from 'next/link'
import PrivacyPolicy, { privacyPolicyMetadata } from '@/components/PrivacyPolicy'
import SitePolicyText from '@/components/SitePolicyText'
import { GLOSS_SITE_PRIVACY } from '@/data/site-privacy'

export const metadata = privacyPolicyMetadata(GLOSS_SITE_PRIVACY)

export default function GlossSitePrivacyPage() {
  return (
    <PrivacyPolicy policy={GLOSS_SITE_PRIVACY}>
      <SitePolicyText
        intro={
          <>
            This policy covers the Beautiful Words website. The Android app has its{' '}
            <Link href="/apps/gloss/privacy">own policy</Link>. The website needs no account and has no
            ads, analytics or tracking. It sets no cookies of its own.
          </>
        }
        browser="Your favourite words, the words you have explored, and your display, voice and reading-speed choices. I don’t receive these. You can delete them by clearing this site’s data in your browser."
        readAloud
      />
    </PrivacyPolicy>
  )
}
