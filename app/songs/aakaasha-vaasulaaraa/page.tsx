import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aakaasha Vaasulaaraa."
}

export default function SongPage() {
  const teluguTitle = "ఆకాశ వాసులారా"
  const englishTitle = "Aakaasha Vaasulaaraa."
  const teluguLyrics = `ఆకాశ వాసులారా
యెహోవాను స్తుతియించుడి (2)
ఉన్నత స్థలముల నివాసులారా
యెహోవాను స్తుతియించుడి – హల్లేలూయ (2)
||ఆకాశ||

ఆయన దూతలారా మరియు
ఆయన సైన్యములారా (2)
సూర్య చంద్ర తారలారా
యెహోవాను స్తుతియించుడి – హల్లేలూయ (2)
||ఆకాశ||

సమస్త భుజనులారా మరియు
జనముల అధిపతులారా (2)
వృద్దులు బాలురు, యవ్వనులారా
యెహోవాను స్తుతియించుడి – హల్లేలూయ (2)
||ఆకాశ||

క్రీస్తుకు సాక్షులారా మరియు
రక్షణ సైనికులారా (2)
యేసు క్రీస్తు పావన నామం
ఘనముగ స్తుతియించుడి – హల్లేలూయ (2)
||ఆకాశ||


`
  const englishLyrics = `Aakaasha Vaasulaaraa
Yehovaanu Sthuthiyinchudi (2)
Unnatha Sthalamula Nivaasulaaraa
Yehovaanu Sthuthiyinchudi – Hallelooya (2)
||Aakaasha||

Aayana Doothalaaraa Mariyu
Aayana Sainyamulaaraa (2)
Surya Chandra Thaaralaaraa
Yehovaanu Sthuthiyinchudi – Hallelooya (2)
||Aakaasha||

Samastha Bhoojanulaaraa Mariyu
Janamula Adhipathulaaraa (2)
Vruddhulu Baaluru, Yavvanulaaraa
Yehovaanu Sthuthiyinchudi – Hallelooya (2)
||Aakaasha||

Kreesthuku Saakshulaaraa Mariyu
Rakshana Sainikulaaraa (2)
Yesu Kreesthu Paavana Naamam
Ghanamuga Sthuthiyinchudi – Hallelooya (2)
||Aakaasha||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aakaasha Vaasulaaraa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aakaasha Vaasulaaraa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
