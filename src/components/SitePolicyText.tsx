interface SitePolicyTextProps {
  intro: React.ReactNode
  /** What the website keeps in the visitor's own browser. */
  browser: React.ReactNode
  /** Set when the website loads its typefaces from Google and its icons from Cloudflare. */
  loadsFontsAndIcons?: boolean
  /** Set when the website can read its text aloud. */
  readAloud?: boolean
}

const Email = () => <a href="mailto:hello@stefan.gift">hello@stefan.gift</a>

/** The English policy text for the small websites. Only what differs per website is passed in. */
export default function SitePolicyText({ intro, browser, loadsFontsAndIcons, readAloud }: SitePolicyTextProps) {
  return (
    <>
      <p>{intro}</p>

      <h2 id="responsible">Who is responsible</h2>
      <p>Stefan Baudoin, the Netherlands. Email: <Email />.</p>

      <h2 id="browser">What stays in your browser</h2>
      <p>{browser}</p>

      <h2 id="services">What other services receive</h2>
      {loadsFontsAndIcons ? (
        <>
          <p>
            Your browser connects to these services, which receive your IP address and technical
            details such as your browser type:
          </p>
          <ul>
            <li><strong>Vercel</strong> hosts the website and keeps it secure.</li>
            <li><strong>Google Fonts</strong> supplies the typefaces.</li>
            <li><strong>Cloudflare (cdnjs)</strong> supplies the icons.</li>
          </ul>
          <p>
            I rely on a legitimate interest here: showing the site and keeping it secure. These
            companies may process data outside the European Union, for example in the United
            States. Their own privacy policies explain how, and how long they keep it.
          </p>
        </>
      ) : (
        <p>
          Vercel hosts the website. It receives your IP address and technical details such as your
          browser type, to show the site and keep it secure. I rely on a legitimate interest for
          this. Vercel may process data outside the European Union, for example in the United
          States. Its own privacy policy explains how, and how long it keeps it.
        </p>
      )}

      {readAloud && (
        <>
          <h2 id="read-aloud">Read aloud</h2>
          <p>
            The text goes to the speech feature of your browser or device. Some voices work over
            the internet, under their maker&rsquo;s own policy.
          </p>
        </>
      )}

      <h2 id="rights">Your rights</h2>
      <p>
        You can ask what data I hold about you, have it corrected or deleted, or object to its
        use, by emailing <Email />. You can also complain to the{' '}
        <a href="https://autoriteitpersoonsgegevens.nl/en" target="_blank" rel="noopener noreferrer">
          Dutch Data Protection Authority
        </a>
        .
      </p>

      <h2 id="changes">Changes</h2>
      <p>If the site changes, I will update this policy and the date at the top.</p>
    </>
  )
}
