import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Krupa Aakaashamu Kannaa."
}

export default function SongPage() {
  const teluguTitle = "నీ కృప ఆకాశము కన్నా"
  const englishTitle = "Nee Krupa Aakaashamu Kannaa."
  const teluguLyrics = `నీ కృప ఆకాశము కన్నా ఎత్తైనది యేసయ్యా
నీ ప్రేమ సంద్రాల కన్నా లోతైనది యేసయ్యా
నీ ప్రేమ నన్ను విడువదు ఎడబాయదు
ఎల్లకాలం తోడు నీవే
నమ్మదగిన యేసయ్యా – కృతజ్ఞతా స్తుతులు నీకే – (2)
కృతజ్ఞతా స్తుతులు నీకే
పరమ తండ్రి నీ ప్రేమ షరతులు లేనిది
పరమ తండ్రి నీ ప్రేమ నిస్స్వార్ధ్యమైనది
||నీ ప్రేమ||

పరమ తండ్రి నీ ప్రేమ సంపూర్ణమైనది
పరమ తండ్రి నీ ప్రేమ సర్వము సమకూర్చును
||నీ ప్రేమ||


`
  const englishLyrics = `Nee Krupa Aakaashamu Kannaa Etthainadhi Yesayyaa
Nee Prema Sandraala Kannaa Lothainadhi Yesayyaa
Nee Prema Nannu Viduvadhu Edabaayadhu
Ellakaalamu Thodu Neeve
Nammadagina Yesayyaa – Kruthagnathaa Sthuthulu Neeke – (2)
Kruthagnathaa Sthuthulu Neeke
Parama Thandri Nee Prema Sharathulu Lenidi
Parama Thandri Nee Prema Nisswaardhyamainadi
||Nee Prema||

Parama Thandri Nee Prema Sampoornamainadi
Parama Thandri Nee Prema Sarvamu Samakoorchunu
||Nee Prema||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Krupa Aakaashamu Kannaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Krupa Aakaashamu Kannaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
