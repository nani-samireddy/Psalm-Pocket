import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yehovaa Dayaaludu (Aayanake Kruthagnatha)."
}

export default function SongPage() {
  const teluguTitle = "యెహోవా దయాళుడు (ఆయనకే కృతజ్ఞత)"
  const englishTitle = "Yehovaa Dayaaludu (Aayanake Kruthagnatha)."
  const teluguLyrics = `యెహోవా దయాళుడు
ఆయనకే కృతజ్ఞత
స్తుతులు చెల్లించుడి
చీకటి నుండి వెలుగునకు
మరణము నుండి జీవముకు
నన్ను నడిపించితివి
ఆయనకే కృతజ్ఞత
స్తుతులు చెల్లించుడి
కష్టములలో నుండి
ఆపదలలో నుండి
నన్ను విడిపించితివి
ఆయనకే కృతజ్ఞత
స్తుతులు చెల్లించుడి

`
  const englishLyrics = `Yehovaa Dayaaludu
Aayanake Kruthagnatha
Sthuthulu Chellinchudi
Cheekati Nundi Velugunaku
Maranamu Nundi Jeevamuku
Nannu Nadipinchitive
Aayanake Kruthagnatha
Sthuthulu Chellinchudi
Kashtamulalo Nundi
Aapadalalo Nundi
Nannu Vidipinchithive
Aayanake Kruthagnatha
Sthuthulu Chellinchudi

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yehovaa Dayaaludu (Aayanake Kruthagnatha)."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yehovaa Dayaaludu (Aayanake Kruthagnatha)."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
