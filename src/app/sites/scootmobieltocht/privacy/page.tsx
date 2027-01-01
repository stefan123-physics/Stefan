import PrivacyPolicy, { privacyPolicyMetadata } from '@/components/PrivacyPolicy'
import { SCOOTMOBIEL_PRIVACY } from '@/data/site-privacy'

export const metadata = privacyPolicyMetadata(SCOOTMOBIEL_PRIVACY)

const SERVICES = [
  ['Vercel', 'De website tonen en beveiligen', 'Bij elk bezoek'],
  ['OpenFreeMap', 'De kaart', 'Als de kaart laadt'],
  ['unpkg', 'De software voor de kaart', 'Als de kaart laadt en als je een route afspeelt'],
  ['Google Fonts', 'De lettertypen', 'Bij elk bezoek'],
  [
    'Open-Meteo',
    'Het weer, altijd voor een vast punt in Hoorn en dus niet voor jouw locatie',
    'Als het weerbericht laadt',
  ],
  ['Spotify', 'De muziekspeler', 'Alleen als je de speler zelf start'],
]

const Email = () => <a href="mailto:hello@stefan.gift">hello@stefan.gift</a>

export default function ScootmobielPrivacyPage() {
  return (
    <PrivacyPolicy policy={SCOOTMOBIEL_PRIVACY}>
      <p>
        Scootmobieltocht Hoorn berekent je route in je eigen browser. Je hebt geen account nodig.
        De site heeft geen advertenties, plaatst zelf geen cookies en volgt je niet.
      </p>

      <h2 id="verantwoordelijk">Wie is verantwoordelijk?</h2>
      <p>Stefan Baudoin, Nederland. Vragen over je privacy kun je sturen naar <Email />.</p>

      <h2 id="locatie">Je locatie</h2>
      <p>
        De site gebruikt je locatie alleen als je op &ldquo;Vanaf mijn locatie&rdquo; tikt en je
        browser toestemming geeft. Je browser gebruikt je locatie om het startpunt van de route te
        bepalen. Ik ontvang je locatie niet.
      </p>
      <p>Twee dingen zijn goed om te weten:</p>
      <ul>
        <li>
          De kaart laadt de kaartbeelden van het gebied dat je bekijkt. De kaartdienst kan daaruit
          afleiden welk gebied je op je scherm hebt.
        </li>
        <li>
          Het startpunt staat in de link van je route. Deel je die link, dan kan de ontvanger zien
          waar je route begint.
        </li>
      </ul>
      <p>Je kunt de toestemming altijd intrekken in de instellingen van je browser.</p>

      <h2 id="apparaat">Wat blijft op je eigen apparaat?</h2>
      <p>Deze gegevens staan alleen in je browser en worden niet naar mij gestuurd:</p>
      <ul>
        <li>je favoriete routes en je laatste vijf routes, met begin- en eindpunt</li>
        <li>je keuzes, zoals de kaartstijl, het voertuig en de voorleesstem</li>
        <li>
          het laatste weerbericht en eerder bekeken kaartdelen, zodat de site ook zonder internet
          werkt
        </li>
      </ul>
      <p>Je verwijdert ze door de sitegegevens in je browser te wissen.</p>

      <h2 id="diensten">Welke andere diensten gebruikt de site?</h2>
      <p>
        Je browser maakt verbinding met de diensten hieronder. Zij ontvangen daarbij je IP-adres
        en technische gegevens, zoals het type browser.
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th scope="col" style={{ color: 'inherit' }}>Dienst</th>
              <th scope="col" style={{ color: 'inherit' }}>Waarvoor</th>
              <th scope="col" style={{ color: 'inherit' }}>Wanneer</th>
            </tr>
          </thead>
          <tbody>
            {SERVICES.map(([service, purpose, when]) => (
              <tr key={service}>
                <td><strong>{service}</strong></td>
                <td>{purpose}</td>
                <td>{when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Spotify kan eigen cookies plaatsen als je de speler start. Daarop is het privacybeleid van
        Spotify van toepassing.
      </p>
      <p>
        Sommige van deze bedrijven kunnen gegevens buiten de Europese Unie verwerken, bijvoorbeeld
        in de Verenigde Staten. Hoe zij dat doen en hoelang zij gegevens bewaren, staat in hun
        eigen privacybeleid.
      </p>

      <h2 id="voorlezen">Voorlezen</h2>
      <p>
        Als je de route laat voorlezen, gaat de tekst naar de spraakfunctie van je browser of
        apparaat. Sommige stemmen werken via internet. Dan geldt het beleid van de maker van die
        stem.
      </p>

      <h2 id="grondslag">Waarom mag dit?</h2>
      <p>
        Voor je locatie vraag ik je toestemming. De technische gegevens zijn nodig om de site te
        tonen en veilig te houden. Dat is een gerechtvaardigd belang.
      </p>

      <h2 id="rechten">Je rechten</h2>
      <p>
        Je mag vragen welke gegevens ik van je heb, en die laten verbeteren of verwijderen. Je mag
        ook bezwaar maken. Mail daarvoor naar <Email />. Ben je niet tevreden, dan kun je een
        klacht indienen bij de{' '}
        <a href="https://autoriteitpersoonsgegevens.nl/" target="_blank" rel="noopener noreferrer">
          Autoriteit Persoonsgegevens
        </a>
        .
      </p>

      <h2 id="wijzigingen">Wijzigingen</h2>
      <p>
        Als de site verandert, pas ik deze verklaring aan. Bovenaan staat de datum van de laatste
        versie.
      </p>
    </PrivacyPolicy>
  )
}
