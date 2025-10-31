import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Hallelooya Paata."
}

export default function SongPage() {
  const teluguTitle = "హల్లెలూయ పాట"
  const englishTitle = "Hallelooya Paata."
  const teluguLyrics = `హల్లెలూయ పాట – యేసయ్య పాట
పాడాలి ప్రతి చోట – పాడాలి ప్రతి నోట
హల్లెలూయా హల్లెలూయా హల్లెలూయా (4)
||హల్లెలూయ||

కష్టాలుయే కలిగినా – కన్నీరుయే మిగిలినా (2)
స్తుతి పాటలే పాడుమా – ప్రభు యేసునే వేడుమా (2)
||హల్లెలూయ||

చెరసాలలో వేసినా- సంకెళ్లు బిగియించినా (2)
స్తుతి పాటలే పాడుమా – ప్రభు యేసునే వేడుమా (2)
||హల్లెలూయ||


`
  const englishLyrics = `Hallelooya Paata – Yesayya Paata
Paadaali Prathi Chota – Paadaali Prathi Nota
Hallelooyaa Hallelooyaa Hallelooyaa (4)
||Hallelooyaa||

Kashtaalenno Kaliginaa – Kanneeruye Migilinaa (2)
Sthuthi Paatale Paadumaa – Prabhu Yesune Vedumaa (2)
||Hallelooya||

Cherasaalalo Vesinaa – Sankellu Bigiyinchinaa (2)
Sthuthi Paatale Paadumaa – Prabhu Yesune Vedumaa (2)
||Hallelooya||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Hallelooya Paata."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Hallelooya Paata."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
