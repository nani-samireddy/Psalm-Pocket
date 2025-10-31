import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Jeevitha Bhaagasvaami."
}

export default function SongPage() {
  const teluguTitle = "నా జీవిత భాగస్వామి"
  const englishTitle = "Naa Jeevitha Bhaagasvaami."
  const teluguLyrics = `నా జీవిత భాగస్వామి – నా ప్రియ యేసు స్వామి
నా జీవిత భాగస్వామి – ప్రియ వరుడా యేసు స్వామి
యేసయ్యా నా స్తుతి పాత్రుడా – యేసయ్యా నా ఘననీయుడా
యేసయ్యా నా మహనీయుడా – యేసయ్యా నా ఆరాధ్యుడా (2)
అరచేతిలో చెక్కావు – నీ శ్వాసతో నింపావు
జీవాత్మగ నను చేసి సృష్టించావు (2)
ప్రతిగా నీకేమివ్వగలనేసయ్యా
నా సమస్తముతో ఆరాధింతును (2)
||యేసయ్యా||

అమితముగా ప్రేమించి – ప్రాణమునే అర్పించి
నీ వధువుగా నన్ను స్వీకరించావు (2)
నీ ఋణమెలా తీర్చగలనేసయ్యా
నా జీవితముతో ఆరాధింతును (2)
||యేసయ్యా||


`
  const englishLyrics = `Naa Jeevitha Bhaagasvaami – Naa Priya Yesi Swaami
Naa Jeevitha Bhaagasvaami – Priya Varudaa Yesu Swaami
Yesayyaa Naa Sthuthi Paathrudaa – Yesayyaa Naa Ghananeeyudaa
Yesayyaa Naa Mahaneeyudaa – Yesayyaa Naa Aaraadhyudaa (2)
Arachethilo Chekkaavu – Nee Shwaasatho Nimpaavu
Jeevaathmaga Nanu Chesi Srushtinchaavu (2)
Prathigaa Neekemivvagalanesayyaa
Naa Samasthamutho Aaraadhinthunu (2)
||Yesayyaa||

Amithamugaa Preminchi – Praanamune Arpinchi
Nee Vadhuvugaa Nannu Sweekarinchaavu (2)
Nee Runamelaa Theerchagalanesayyaa
Naa Jeevithamutho Aaraadhinthunu (2)
||Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Jeevitha Bhaagasvaami."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Jeevitha Bhaagasvaami."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
