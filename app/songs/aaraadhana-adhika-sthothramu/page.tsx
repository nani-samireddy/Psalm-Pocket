import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aaraadhana Adhika Sthothramu."
}

export default function SongPage() {
  const teluguTitle = "ఆరాధన అధిక స్తోత్రము"
  const englishTitle = "Aaraadhana Adhika Sthothramu."
  const teluguLyrics = `ఆరాధన అధిక స్తోత్రము (2)
నా యేసుకే నేనర్పింతును (2)
నా యేసుకే నా సమస్తము (2)
పరమ దూత సైన్యము
నిన్ను కోరి స్తుతింపగా (2)
వేనోళ్ళతో నే పాడెదన్ (2)
నే పాపిని నన్ను చేకొనుమా
||ఆరాధన||

కరుణ ధార రుధిరము
నన్ను తాకి ప్రవహింపగా (2)
నా పాపమంతయు తొలగిపోయెను (2)
నా జీవితం నీకే అంకితం
||ఆరాధన||


`
  const englishLyrics = `Aaraadhana Adhika Sthothramu (2)
Naa Yesuke Nenarpinthunu (2)
Naa Yesuke Naa Samasthamu (2)
Parama Dootha Sainyamu
Ninnu Kori Sthuthimpagaa (2)
Venollatho Ne Paadedan (2)
Ne Paapini Nannu Chekonumaa
||Aaraadhana||

Karuna Dhaara Rudhiramu
Nannu Thaaki Pravahimpagaa (2)
Naa Paapamanthayu Tholagipoyenu (2)
Naa Jeevitham Neeke Ankitham
||Aaraadhana||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aaraadhana Adhika Sthothramu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aaraadhana Adhika Sthothramu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
