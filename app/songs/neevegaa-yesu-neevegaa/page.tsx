import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neevegaa Yesu Neevegaa."
}

export default function SongPage() {
  const teluguTitle = "నీవేగా యేసు నీవేగా"
  const englishTitle = "Neevegaa Yesu Neevegaa."
  const teluguLyrics = `నీవేగా యేసు నీవేగా
నీవేగా క్రీస్తు నీవేగా
||నీవేగా||

పాపమునుండి విడిపించింది నీవేగా
పరిశుద్దునిగా మార్చినిది నీవేగా (2)
(నా) ఘోరపాపము మన్నించినిది
రోతబ్రతుకును మార్చినిది (2)
||నీవేగా||

బలహీనతలో బలపరిచింది నీవేగా
దుఃఖములో నను ఓదార్చినిది నీవేగా (2)
(నా) ఓటములను ఓడించింది
బాధలన్నియు బాపినది (2)
||నీవేగా||


`
  const englishLyrics = `Neevegaa Yesu Neevegaa
Neevegaa Kreesthu Neevegaa
||Neevegaa||

Paapamu Nundi Vidipinchinadhi Neevegaa
Parishuddhunigaa Nanu Maarchinadhi Neevegaa (2)
(Naa) Ghora Paapamu Manninchinadhi
Rotha Brathukunu Maarchinadhi (2)
||Neevegaa||

Balaheenathalo Balaparachindhi Neevegaa
Dukhamulo Nanu Odhaarchinadhi Neevegaa (2)
(Naa) Otamulanu Odinchinadhi
Baadhalanniyu Baapinadhi (2)
||Neevegaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neevegaa Yesu Neevegaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neevegaa Yesu Neevegaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
