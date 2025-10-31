import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Advitheeya Sathya Devaa."
}

export default function SongPage() {
  const teluguTitle = "అద్వితీయ సత్య దేవా"
  const englishTitle = "Advitheeya Sathya Devaa."
  const teluguLyrics = `వందనమయ్యా వందనమయ్యా యేసు నాథా
వందనం వందనం వందనం
అద్వితీయ సత్య దేవా వందనం – వందనం
పరమ తండ్రి పావనుండా వందనం – వందనం
దివ్య పుత్రా యేసు నాథా వందనం – వందనం
పావనాత్మా శాంతి దాతా వందనం – వందనం (2)
హల్లెలూయా హల్లెలూయా హల్లెలూయా హల్లెలూయా (2)
వ్యోమ సింహాసనుండ వందనం – వందనం
ఉర్వి పాద పీఠస్థుడ వందనం – వందనం (2)
ఆద్యంత రహిత నీకే వందనం – వందనం
అక్షయ కరుణీక్షుండా వందనం – వందనం (2)
||హల్లెలూయా||

ప్రాణదాత యేసునాథా వందనం – వందనం
ముక్తిదాత జీవదాతా వందనం – వందనం (2)
సిల్వధారి ప్రేమమూర్తి వందనం – వందనం
ముగ్ధ స్తోత్రార్హుండా వందనం – వందనం (2)
||హల్లెలూయా||


`
  const englishLyrics = `Vandanamayyaa Vandanamayyaa Yesu Naathaa
Vandanam Vandanam Vandanam
Advitheeya Sathya Devaa Vandanam – Vandanam
Parama Thandri Paavanundaa Vandanam – Vandanam
Divya Puthraa Yesu Naathaa Vandanam – Vandanam
Paavanaathmaa Shaanthi Daathaa Vandanam – Vandanam (2)
Hallelooyaa Hallelooyaa Hallelooyaa Hallelooyaa (2)
Vyoma Simhaasanunda Vandanam – Vandanam
Urvi Paada Peetasthuda Vandanam – Vandanam (2)
Aadyantha Rahitha Neeke Vandanam – Vandanam
Akshaya Karuneekshundaa Vandanam – Vandanam (2)
||Hallelooyaa||

Praanadaatha Yesunaathaa Vandanam – Vandanam
Mukthidaatha Jeevadaathaa Vandanam – Vandanam (2)
Silvadhaari Premamoorthy Vandanam – Vandanam
Mugdha Sthothraarhundaa Vandanam – Vandanam (2)
||Hallelooyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Advitheeya Sathya Devaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Advitheeya Sathya Devaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
