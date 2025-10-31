import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Chitti Potti Paapanu Nenu."
}

export default function SongPage() {
  const teluguTitle = "చిట్టి పొట్టి పాపను నేను"
  const englishTitle = "Chitti Potti Paapanu Nenu."
  const teluguLyrics = `చిట్టి పొట్టి పాపను నేను యేసయ్యా
చిన్న గొరియపిల్లను నేను యేసయ్యా (2)
పాపమంటే తెలియదు కాని యేసయ్యా
పాప లోకంలో నున్నానట యేసయ్యా (2)
||చిట్టి||

జీవమంటే తెలియదు కాని యేసయ్యా
నిత్య జీవం నీవేనట యేసయ్యా (2)
||చిట్టి||


`
  const englishLyrics = `Chitti Potti Paapanu Nenu Yesayyaa
Chinna Goriyapillanu Nenu Yesayyaa (2)
Paapamante Theliyadu Kaani Yesayyaa
Paapa Lokamlo Nunnaanata Yesayyaa (2)
||Chitti||

Jeevamante Theliyadu Kaani Yesayyaa
Nithya Jeevam Neevenata Yesayyaa (2)
||Chitti||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Chitti Potti Paapanu Nenu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Chitti Potti Paapanu Nenu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
