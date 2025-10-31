import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Elaa Maruvagalanayyaa."
}

export default function SongPage() {
  const teluguTitle = "ఎలా మరువగలనయ్యా"
  const englishTitle = "Elaa Maruvagalanayyaa."
  const teluguLyrics = `
ఎలా మరువగలనయ్యా నీ ప్రేమను
ఎలా విడువగలనయ్యా నీ సేవను (2)
యేసయ్యా యేసయ్యా యేసయ్యా యేసయ్యా (2)
||ఎలా మరువగలనయ్యా||

ఆత్మీయులే నన్ను ఆదరించలేదు
ప్రేమించువారే ప్రేమించలేదు (2)
ఆదరించావు ప్రేమించావు (2)
అన్ని వేళలా నాకు తోడు నీవయ్యావు (2)
||ఎలా మరువగలనయ్యా||

బంధువులే నన్ను ద్వేషించినారు
సొంత తల్లిదండ్రులే వెలివేసినారు (2)
చేరదీసావు సేదదీర్చావు (2)
అన్ని వేళలా నాకు తోడు నీవయ్యావు (2)
||ఎలా మరువగలనయ్యా||

అనాథగా నేను తిరుగుచున్నప్పుడు
ఆకలితో నేను అలమటించినప్పుడు (2)
ఆదరించావు ఆకలి తీర్చావు (2)
అన్ని వేళలా నాకు తోడు నీవయ్యావు (2)
||ఎలా మరువగలనయ్యా||



`
  const englishLyrics = `
Elaa Maruvagalanayyaa Nee Premanu
Ela Viduvagalanayyaa Nee Sevanu (2)
Yesayyaa Yesayyaa Yesayyaa Yesayyaa (2)
||Elaa Maruvagalanayyaa||

Aathmeeyule Nannu Aadarinchaledu
Preminchuvaare Preminchaledu (2)
Aadarinchaavu Preminchaavu (2)
Anni Velalaa Naaku Thodu Neevayyaavu (2)
||Elaa Maruvagalanayyaa||

Bandhuvule Nannu Dveshinchinaaru
Sontha Thallidandrule Velivesinaaru (2)
Cheradeesaavu Sedadeerchaavu (2)
Anni Velalaa Naaku Thodu Neevayyaavu (2)
||Elaa Maruvagalanayyaa||

Anaathagaa Nenu Thiruguchunnappudu
Aakalitho Nenu Alamatinchinappudu (2)
Aadarinchaavu Aakali Theerchaavu (2)
Anni Velalaa Naaku Thodu Neevayyaavu (2)
||Elaa Maruvagalanayyaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Elaa Maruvagalanayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Elaa Maruvagalanayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
