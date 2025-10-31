import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Entha Manchi Devudavesayyaa."
}

export default function SongPage() {
  const teluguTitle = "ఎంత మంచి దేవుడవేసయ్యా"
  const englishTitle = "Entha Manchi Devudavesayyaa."
  const teluguLyrics = `ఎంత మంచి దేవుడవయ్యా
ఎంత మంచి దేవుడవేసయ్యా
చింతలన్ని తీరేనయ్యా నిను చేరగా
ఎంత మంచి దేవుడవేసయ్యా (2)
||ఎంత||

ఘోరపాపినైన నేనూ – దూరంగా పారిపోగా (2)
నీ ప్రేమతో నను క్షమియించి
నను హత్తుకొన్నావయ్యా (2)
||ఎంత||

నాకున్న వారందరూ – నను విడచిపోయిననూ (2)
ఎన్నెన్నో ఇబ్బందులకు గురి చేసిననూ
నను నీవు విడువలేదయ్యా (2)
||ఎంత||

నీవు లేకుండ నేనూ – ఈ లోకంలో బ్రతుకలేనయ్యా (2)
నీతో కూడా ఈ లోకం నుండీ
పరలోకం చేరెదనేసయ్యా (2)
||ఎంత||


`
  const englishLyrics = `Entha Manchi Devudavayyaa
Entha Manchi Devudavesayyaa
Chinthalanni Theerenayyaa Ninu Cheragaa
Entha Manchi Devudavesayyaa (2)
||Entha||

Ghora Paapinaina Nenu – Dooramgaa Paaripogaa (2)
Nee Prematho Nanu Kshamiyinchi
Nanu Hatthukunnaavayyaa (2)
||Entha||

Naakunna Vaarandaru – Nanu Vidachi Poyinanu (2)
Ennenno Ibbandulaku Guri Chesinanu
Nanu Neevu Viduvaledayyaa (2)
||Entha||

Neevu Lekunda Nenu – Ee Lokamlo Brathuka Lenayyaa (2)
Neetho Koodaa Ee Lokam Nundi
Paralokam Cheredanesayyaa (2)
||Entha||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Entha Manchi Devudavesayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Entha Manchi Devudavesayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
