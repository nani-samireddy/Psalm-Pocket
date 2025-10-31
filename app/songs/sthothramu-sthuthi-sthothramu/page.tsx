import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthothramu Sthuthi Sthothramu."
}

export default function SongPage() {
  const teluguTitle = "స్తోత్రము స్తుతి స్తోత్రము"
  const englishTitle = "Sthothramu Sthuthi Sthothramu."
  const teluguLyrics = `స్తోత్రము స్తుతి స్తోత్రము
వేలాది వందనాలు
కలుగును గాక నీకే మహిమ
ఎల్లప్పుడూ స్తుతి స్తోత్రము
యేసయ్య యేసయ్య యేసయ్య (4)
శూన్యము నుండి సమస్తము కలుగజేసెను
నిరాకారమైన నా జీవితమునకు రూపము నిచ్చెను
యేసే నా సర్వము
యేసే నా సమస్తము
||యేసయ్య||

పరము నుండి భూమికి దిగివచ్చిన యేసు
సిలువ మరణమునొంది మార్గము తెరిచెను
యేసే నా రక్షణ
యేసే నా నిరీక్షణ
||యేసయ్య||


`
  const englishLyrics = `Sthothramu Sthuthi Sthothramu
Velaadi Vandanaalu
Kalugunu Gaaka Neeke Mahima
Ellappudu Sthuthi Sthothramu
Yesayya, Yesayya Yesayya (4)
Shoonyamu Nundi Samasthamu Kalugajesenu
Niraakaaramaina Naa Jeevithamunaku Roopamu Nichchenu
Yese Naa Sarvamu
Yese Naa Samasthamu
||Yesayya||

Paramu Nundi Bhoomiki Digivachchina Yesu
Siluva Maranamunondi Maargamu Therichenu
Yese Naa Rakshana
Yese Naa Nireekshana
||Yesayya||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthothramu Sthuthi Sthothramu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthothramu Sthuthi Sthothramu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
