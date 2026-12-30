import { Metadata } from 'next'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import { SHARE_IMAGE } from '@/data/share'

export const metadata: Metadata = {
  title: 'Privacy Notice - Stefan',
  description: 'Privacy notice and data protection information for Stefan website. Learn about how we collect, use, and protect your personal information.',
  keywords: 'privacy notice, data protection, GDPR, personal information, Stefan',
  openGraph: {
    images: [SHARE_IMAGE],
    title: 'Privacy Notice - Stefan',
    description: 'Privacy notice and data protection information for Stefan website.',
    url: 'https://stefan.gift/privacynotice',
    siteName: 'Stefan',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: [SHARE_IMAGE],
    title: 'Privacy Notice - Stefan',
    description: 'Privacy notice and data protection information for Stefan website.',
  },
}

export default function PrivacyNotice() {
  return (
    <div id="wrapper">
      <div id="main">
        <div className="inner">
          <Header title="Privacy Notice" />
          
          <section>
            <header className="main">
              <h1>Privacy Statement</h1>
            </header>
            
            <p>
              Stefan, located at Timpaan 1-B 1628 MT Hoorn, is responsible for the processing of personal data as shown in this privacy statement.
            </p>

            <h2>Contact Details</h2>
            <p>
              <strong>Website name:</strong> Stefan<br />
              <strong>Website URL:</strong> <a href="https://stefan.gift">https://stefan.gift</a><br />
              <strong>Name:</strong> Stefan<br />
              <strong>Address:</strong> Timpaan 1-B<br />
              <strong>Postal code and city:</strong> 1628 MT Hoorn<br />
              <strong>Email address:</strong> <a href="mailto:raimonflower@gmail.com">raimonflower@gmail.com</a>
            </p>

            <h2>Personal Data That We Process</h2>
            <p>
              Stefan takes your privacy seriously and is transparent about the personal data we process. When you visit our website or use our services, we may process the following personal data about you:
            </p>
            <ul>
              <li>Contact information such as your email address, if you voluntarily provide it to us when filling out a contact form or signing up for our newsletter.</li>
            </ul>

            <h2>Purpose of and Basis for Processing Personal Data</h2>
            <p>
              We process your personal data for specific purposes and on valid legal grounds, including:
            </p>
            <ul>
              <li>To contact you and respond to your requests or questions, if you have given us permission to do so.</li>
              <li>To comply with legal obligations, such as maintaining records for tax purposes or responding to requests from competent authorities.</li>
            </ul>

            <h2>Sharing Personal Data with Third Parties</h2>
            <p>
              Stefan will not sell, share, or disclose your personal data to third parties without your permission, unless necessary for the performance of our agreement with you or to comply with a legal obligation. In cases where we cooperate with external service providers or partners, we ensure that appropriate agreements are in place to protect your privacy.
            </p>

            <h2>Security and Retention of Personal Data</h2>
            <p>
              We take the protection of your personal data seriously and implement appropriate technical and organizational measures to protect your data from unlawful processing, loss, misuse, unauthorized access, disclosure, alteration, or destruction. Your personal data will not be retained for longer than is strictly necessary to achieve the purposes for which your data is collected.
            </p>

            <h2>Special and/or Sensitive Personal Data That We Process</h2>
            <p>
              Our website and/or service does not intend to collect data about website visitors who are younger than 16 years of age unless they have permission from their parents or guardian. However, we cannot check whether a visitor is older than 16. We therefore advise parents to be involved in their children's online activities in order to prevent data about children from being collected without parental consent. If you are convinced that we have collected personal information about a minor without this consent, please contact us at <a href="mailto:raimonflower@gmail.com">raimonflower@gmail.com</a>, and we will delete this information.
            </p>

            <h2>Cookies and Browser Storage</h2>
            <p>
              This website does not place its own cookies and does not use analytics or tracking. Your light or dark theme choice and your progress in the guided tour are saved in your own browser (local storage) and are not sent to us. You can delete them at any time via your browser settings.
            </p>
            <p>
              Messages sent with the contact form are processed by <a href="https://formspree.io/">Formspree</a>, which handles data under its own privacy policy.
            </p>

            <h2>View, Adjust, or Delete Data</h2>
            <p>
              You have the right to access, correct, or delete your personal data. You can do this yourself via the personal settings of your account. Additionally, you have the right to withdraw your consent for data processing or to object to the processing of your personal data by us, and you have the right to data portability. This means that you can submit a request to us to send the personal data we have about you in a computer file to you or another organization named by you.
            </p>
            <p>
              If you wish to exercise your right to object and/or your right to data portability or if you have other questions/comments about data processing, please send a specific request to <a href="mailto:raimonflower@gmail.com">raimonflower@gmail.com</a>.
            </p>
            <p>
              To ensure that the request for access is made by you, we ask you to attach a copy of your identity document to the request. Make sure to black out your passport photo, MRZ (machine readable zone, the strip with numbers at the bottom of the passport), passport number, and Citizen Service Number (BSN) in this copy. This is to protect your privacy. Stefan will respond to your request as soon as possible, but within four weeks at the latest.
            </p>
            <p>
              Stefan also points out that you have the option to file a complaint with the national supervisory authority, the Personal Data Authority. This can be done via the following link: <a href="https://autoriteitpersoonsgegevens.nl/nl/contact-met-de-autoriteit-persoonsgegevens/tip-ons">https://autoriteitpersoonsgegevens.nl/</a>.
            </p>

            <h2>How We Protect Personal Data</h2>
            <p>
              Stefan takes the protection of your data seriously and takes appropriate measures to prevent abuse, loss, unauthorized access, unwanted disclosure, and unauthorized modification. If you believe that your data is not properly secured or there are indications of abuse, please contact our customer service or at <a href="mailto:raimonflower@gmail.com">raimonflower@gmail.com</a>.
            </p>

            <h2>Mobile apps</h2>
            <p>
              This privacy notice applies to the <strong>Stefan website</strong>. Our Android apps
              have separate policies:
            </p>
            <ul>
              <li>
                <a href="https://privacy-pages-mu.vercel.app/animal-guesses/privacy/" target="_blank" rel="noopener noreferrer">Animal Guesses privacy policy</a>
              </li>
              <li>
                <a href="https://privacy-pages-mu.vercel.app/music-guesses/privacy/" target="_blank" rel="noopener noreferrer">Music Guesses privacy policy</a>
              </li>
              <li>
                <a href="https://privacy-pages-mu.vercel.app/wonders-and-hope/privacy/" target="_blank" rel="noopener noreferrer">Wonders and Hope privacy policy</a>
              </li>
              <li>
                <a href="https://privacy-pages-mu.vercel.app/gloss/privacy/" target="_blank" rel="noopener noreferrer">Gloss privacy policy</a>
              </li>
            </ul>
          </section>
        </div>
      </div>
      <Sidebar />
    </div>
  )
}
