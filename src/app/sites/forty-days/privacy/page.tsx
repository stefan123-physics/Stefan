import PrivacyPolicy, { privacyPolicyMetadata } from '@/components/PrivacyPolicy'
import SitePolicyText from '@/components/SitePolicyText'
import { FORTY_DAYS_PRIVACY } from '@/data/site-privacy'

export const metadata = privacyPolicyMetadata(FORTY_DAYS_PRIVACY)

export default function FortyDaysPrivacyPage() {
  return (
    <PrivacyPolicy policy={FORTY_DAYS_PRIVACY}>
      <SitePolicyText
        intro="Your forty days are kept only in your own browser. There is no account, no ads, no analytics and no tracking, and the site sets no cookies of its own."
        browser="The days you have marked, your theme and your recently used themes. I can’t see them. If you clear this site’s data in your browser, they are gone and I can’t restore them."
      />
    </PrivacyPolicy>
  )
}
