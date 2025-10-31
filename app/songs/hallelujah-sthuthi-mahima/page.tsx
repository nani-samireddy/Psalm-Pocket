import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Hallelujah Sthuthi Mahima."
}

export default function SongPage() {
  const teluguTitle = "హల్లెలూయ స్తుతి మహిమ"
  const englishTitle = "Hallelujah Sthuthi Mahima."
  const teluguLyrics = `హల్లెలూయ స్తుతి మహిమ
ఎల్లప్పుడు దేవుని కిచ్చెదము (2)
ఆ… హల్లెలూయా హల్లెలూయా హల్లెలూయా (2)
అల సైన్యములకు అధిపతియైన
ఆ దేవుని స్తుతించెదము (2)
అల సంద్రములను దాటించిన
ఆ యెహోవాను స్తుతించెదము (2)
||హల్లెలూయ||


ఆకాశమునుండి మన్నాను పంపిన
దేవుని స్తుతించెదము (2)
బండనుండి మధుర జలమును పంపిన
ఆ యెహోవాను స్తుతించెదము (2)
||హల్లెలూయ||


`
  const englishLyrics = `Hallelujah Sthuthi Mahima
Ellappudu Devuni Kichchedamu (2)
Aa Aa Aa Hallelujah Hallelujah Hallelujah (2)
Ala Sainyamulaku Adhipathi Aina
Aa Devuni Sthuthinchedamu (2)
Ala Sandramulanu Daatinchina
Aa Yehovanu Sthuthinchedamu (2)
||Hallelujah||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Hallelujah Sthuthi Mahima."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Hallelujah Sthuthi Mahima."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
