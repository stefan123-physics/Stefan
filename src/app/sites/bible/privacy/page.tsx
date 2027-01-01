import PrivacyPolicy, { privacyPolicyMetadata } from '@/components/PrivacyPolicy'
import SitePolicyText from '@/components/SitePolicyText'
import { BIBLE_PRIVACY } from '@/data/site-privacy'

export const metadata = privacyPolicyMetadata(BIBLE_PRIVACY)

export default function BiblePrivacyPage() {
  return (
    <PrivacyPolicy policy={BIBLE_PRIVACY}>
      <SitePolicyText
        intro="You can read the whole Bible here without an account. There are no ads, no analytics and no tracking, and the site sets no cookies of its own."
        browser="Your light or dark theme, whether you have seen the guided tour, and your language, voice and speed choices for reading aloud. I don’t receive these. You can delete them by clearing this site’s data in your browser."
        loadsFontsAndIcons
        readAloud
      />
    </PrivacyPolicy>
  )
}
