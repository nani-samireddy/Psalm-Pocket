import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Entha Madhuramu Yesuni Prema."
}

export default function SongPage() {
  const teluguTitle = "ఎంత మధురము"
  const englishTitle = "Entha Madhuramu Yesuni Prema."
  const teluguLyrics = `ఎంత మధురము యేసుని ప్రేమ
ఎంత మధురము నా యేసుని ప్రేమ (2)
ప్రేమా ప్రేమా ప్రేమా ప్రేమా (2)
||ఎంత మధురము||

అంధకార బంధము నన్నావరించగా
అంధుడనై యేసయ్యను ఎరుగకుంటిని (2)
బంధము తెంచెను
బ్రతికించెను నన్ను (2)
||ప్రేమా||

రక్షించు వారు లేక పక్షినైతిని
భక్షకుడు బాణము గురి పెట్టియుండెను (2)
బంధము తెంచెను
బ్రతికించెను నన్ను (2)
||ప్రేమా||


`
  const englishLyrics = `Entha Madhuramu Yesuni Prema
Entha Madhuramu Naa Yesuni Prema (2)
Premaa Premaa Premaa Premaa (2)
||Entha Madhuramu||

Andhakaara Bandhamu Nannaavarinchagaa
Andhudanai Yesayyanu Erugakuntini (2)
Bandhamu Thenchenu
Brathikinchenu Nannu (2)
||Premaa||

Rakshinchu Vaaru Leka Pakshinaithini
Bhakshakudu Baanamu Guri Pettiyundenu (2)
Bandhamu Thenchenu
Brathikinchenu Nannu (2)
||Premaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Entha Madhuramu Yesuni Prema."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Entha Madhuramu Yesuni Prema."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
