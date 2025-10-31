import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Hallelujah Hallelujah Sthothramulu."
}

export default function SongPage() {
  const teluguTitle = "హల్లెలూయ హల్లెలూయ స్తోత్రములు\n"
  const englishTitle = "Hallelujah Hallelujah Sthothramulu."
  const teluguLyrics = `హల్లెలూయ హల్లెలూయ స్తోత్రములు
హల్లెలూయ హల్లెలూయ స్తోత్రములు (2)
రాజుల రాజా ప్రభువుల ప్రభువా
రానైయున్నవాడా (2)
మహిమా మహిమా ఆ యేసుకే
మహిమా మహిమా మన యేసుకే (2)
||హల్లెలూయ||

సూర్యునిలో చంద్రునిలో
తారలలో ఆకాశములో (2)
||మహిమా||

కొండలలో లోయలలో
జీవులలో ఆ జలములలో (2)
||మహిమా||

ఆశ్చర్యకరుడా ఆదిసంభూతుడా
యుగయుగముల నిత్యుడా (2)
||మహిమా||


`
  const englishLyrics = `Hallelujah Hallelujah Sthothramulu
Hallelujah Hallelujah Sthothramulu (2)
Raajula Raajaa Prabhuvula Prabhuvaa
Raanaiyunnavaadaa (2)
Mahimaa Mahimaa Aa Yesuke…
Mahimaa Mahimaa Mana Yesuke (2)
||Hallelujah||

Sooryunilo Chandrunilo
Thaaralalo Aakaashamulo (2)
||Mahimaa||

Kondalalo Loyalalo
Jeevulalo Aa Jalamulalo (2)
||Mahimaa||

Aascharyakarudaa Aadisambhoothudaa
Yugayugamula Nithyudaa (2)
||Mahimaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Hallelujah Hallelujah Sthothramulu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Hallelujah Hallelujah Sthothramulu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
