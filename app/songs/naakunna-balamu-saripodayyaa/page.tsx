import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naakunna Balamu Saripodayyaa."
}

export default function SongPage() {
  const teluguTitle = "నాకున్న బలము సరిపోదయ్యా"
  const englishTitle = "Naakunna Balamu Saripodayyaa."
  const teluguLyrics = `నాకున్న బలము సరిపోదయ్యా
నాకున్న జ్ఞానము సరి కాదయ్యా (2)
ఆత్మతో నింపి అభిషేకించు
(నీ) శక్తితో నింపి నను నడిపించు (2)
||నాకున్న||

నిన్ను విడిచి లోకంలో సౌలు వలె తిరిగాను
నిన్ను మరచి యోనాలా నిద్రలో మునిగాను (2)
||ఆత్మతో||

మనసు మారి పౌలు వలె నిన్ను చేరుకున్నాను
మనవి ఆలకించమని పెనుగులాడుచున్నాను (2)
||ఆత్మతో||

అనుమానంతో నేను తోమలా మారాను
అబ్రాహాములా నీతో ఉండగోరుచున్నాను (2)
||ఆత్మతో||


`
  const englishLyrics = `Naakunna Balamu Saripodayyaa
Naakunna Gnaanamu Sari Kaadayyaa (2)
Aathmatho Nimpi Abhishekinchu
(Nee) Shakthitho Nimpi Nanu Nadipinchu (2)
||Naakunna||

Ninnu Vidichi Lokamlo Soulu Vale Thirigaanu
Ninnu Marachi Yonaalaa Nidralo Munigaanu (2)
||Aathmatho||

Manasu Maari Poulu Vale Ninnu Cherukunnaanu
Manavi Aalakinchamani Penugulaaduchunnaanu (2)
||Aathmatho||

Anumaanamutho Nenu Thomaalaa Maaraanu
Abrahaamulaa Neetho Undagoruchunnaanu (2)
||Aathmatho||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naakunna Balamu Saripodayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naakunna Balamu Saripodayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
