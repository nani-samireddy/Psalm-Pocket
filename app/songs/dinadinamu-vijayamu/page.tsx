import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Dinadinamu Vijayamu."
}

export default function SongPage() {
  const teluguTitle = "దినదినము విజయము"
  const englishTitle = "Dinadinamu Vijayamu."
  const teluguLyrics = `
దినదినము విజయము మనదే
జయశీలుడైన యేసునిలో
భయమే లేదు మాకు దిగులే లేదు
సైన్యములకు అధిపతి యుండగా
సాతానును ఓడించెను
స్వేచ్చా జీవము మాకిచ్చెను
పాప శాపములు తొలగించెను
పరిపూర్ణ జీవము మాకిచ్చెను (2)
హోసన్నా జయం మనదే (3)
హోసన్నా జయం జయం మనదే
||దినదినము||



`
  const englishLyrics = `
Dinadinamu Vijayamu Manade
Jayasheeludaina Yesunilo
Bhayame Ledu Maaku Digule Ledu
Sainyamulaku Adhipathi Yundagaa
Saathaanunu Odinchenu
Swechchaa Jeevamu Maakichchenu
Paapa Shaapamulu Tholaginchenu
Paripoorna Jeevamu Maakichchenu (2)
Hosannaa Jayam Manade (3)
Hosannaa Jayam Jayam Manade
||Dinadinamu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Dinadinamu Vijayamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Dinadinamu Vijayamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
