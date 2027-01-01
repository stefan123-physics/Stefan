import PrivacyPolicy, { privacyPolicyMetadata } from '@/components/PrivacyPolicy'
import SitePolicyText from '@/components/SitePolicyText'
import { PERIODIC_TABLE_PRIVACY } from '@/data/site-privacy'

export const metadata = privacyPolicyMetadata(PERIODIC_TABLE_PRIVACY)

export default function PeriodicTablePrivacyPage() {
  return (
    <PrivacyPolicy policy={PERIODIC_TABLE_PRIVACY}>
      <SitePolicyText
        intro="You can explore all 118 elements without an account. There are no ads, no analytics and no tracking, and the site sets no cookies of its own."
        browser="Your light or dark theme. I don’t receive it. You can delete it by clearing this site’s data in your browser."
      />
    </PrivacyPolicy>
  )
}
