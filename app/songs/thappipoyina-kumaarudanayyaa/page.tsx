import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Thappipoyina Kumaarudanayyaa."
}

export default function SongPage() {
  const teluguTitle = "తప్పిపోయిన కుమారుడనయ్యా"
  const englishTitle = "Thappipoyina Kumaarudanayyaa."
  const teluguLyrics = `తప్పిపోయిన కుమారుడనయ్యా
తరలి తిరిగి వస్తున్న తనయుడనయ్యా
కాదనకయ్యా నా కన్న తండ్రి
తనయుడిగా కాదు నీ దాసుడిగా ఉంటా (2)
అంతులేని ఆశలతో ఆస్తినంత పంచుకొని
పరిహాసకులనే స్నేహితులుగ ఎంచుకొని (2)
ఆస్తి అంత కోల్పోయి అనాథగా వస్తున్నా
ఆదరించువారు లేక అలమటిస్తు వస్తున్నా (2)
||కాదనకయ్యా||

పూట పూట కూటి కొరకు ఆకలితో అలమటిస్తు
పొట్ట నింపుకొనుట కొరకు పంది పొట్టుకాశపడుచు (2)
ఆ పొట్టు కూడ నోచుకోని దీన స్థితిలో వస్తున్నా
తండ్రి నీవు గుర్తొచ్చి తరలి తిరిగి వస్తున్నా (2)
||కాదనకయ్యా||


`
  const englishLyrics = `Thappipoyina Kumaarudanayyaa
Tharali Thirigi Vasthunna Thanayudanayyaa
Kaadanakayyaa Naa Kanna Thandri
Thanayudigaa Kaadu Nee Daasudiga Untaa (2)
Anthuleni Aashalatho Asthinantha Panchukoni
Parihaasakulane Snehithuluga Enchukoni (2)
Aasthi Antha Kolpoyi Anaathagaa Vasthunna
Aadarinchuvaaru Leka Alamatisthu Vasthunna (2)
||Kaadanakayyaa||

Poota Poota Kooti Koraku Aakalitho Alamatisthu
Potta Nimpukonuta Koraku Pandi Pottukaashapaduchu (2)
Aa Pottu Kooda Nochukoni Deena Sthithilo Vasthunna
Thandri Neevu Gurthochchi Tharali Thirigi Vasthunna (2)
||Kaadanakayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Thappipoyina Kumaarudanayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Thappipoyina Kumaarudanayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
