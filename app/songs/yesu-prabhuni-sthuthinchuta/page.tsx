import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Prabhuni Sthuthinchuta."
}

export default function SongPage() {
  const teluguTitle = "యేసూ ప్రభుని స్తుతించుట"
  const englishTitle = "Yesu Prabhuni Sthuthinchuta."
  const teluguLyrics = `
యేసూ ప్రభుని స్తుతించుట
ఎంతో ఎంతో మంచిది (2)
మహోన్నతుడా నీ నామమును
స్తుతించుటయే బహు మంచిది (2)
హల్లెలూయా హల్లెలూయా
హల్లెలూయా హల్లెలూయా
||యేసూ ప్రభుని||

విలువైన రక్తము సిలువలో కార్చి
కలుషాత్ముల మమ్ము ప్రభు కడిగెను (2)
హల్లెలూయా హల్లెలూయా
హల్లెలూయా హల్లెలూయా
||యేసూ ప్రభుని||

ఎంతో గొప్ప రక్షణనిచ్చి
వింతైన జనముగా మేము చేసెను (2)
హల్లెలూయా హల్లెలూయా
హల్లెలూయా హల్లెలూయా
||యేసూ ప్రభుని||



`
  const englishLyrics = `
Yesu Prabhuni Sthuthinchuta
Entho Entho Manchidi (2)
Mahonnathudaa Nee Naamamunu
Sthuthinchutaye Bahu Manchidi (2)
Hallelooyaa Hallelooyaa
Hallelooyaa Hallelooyaa
||Yesu Prabhuni||

Viluvaina Rakthamu Siluvalo Kaarchi
Kalushaathmula Mammu Prabhu Kadigenu (2)
Hallelooyaa Hallelooyaa
Hallelooyaa Hallelooyaa
||Yesu Prabhuni||

Entho Goppa Rakshananichchi
Vinthaina Janamugaa Mamu Chesenu (2)
Hallelooyaa Hallelooyaa
Hallelooyaa Hallelooyaa
||Yesu Prabhuni||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Prabhuni Sthuthinchuta."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Prabhuni Sthuthinchuta."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
