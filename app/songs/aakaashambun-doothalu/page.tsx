import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aakaashambun Doothalu."
}

export default function SongPage() {
  const teluguTitle = "ఆకాశంబున్ దూతలు "
  const englishTitle = "Aakaashambun Doothalu."
  const teluguLyrics = `
ఆకాశంబున్ దూతలు
ఉత్సాహించి పాడిరి
పుట్టె రక్షకుండని
సంతసించి ఆడిరి
సర్వోన్నతమైన స్థలములలో
ప్రభుకే మహిమలు కలుగును గాక
భూమి పై సమాధానం (2)
బెత్లెహేము నందున
క్రీస్తు రాజున్ చుడుడి
దేవుని కుమారుని
మోకరించి మ్రొక్కుడి
||సర్వోన్నతమైన||



`
  const englishLyrics = `
Aakaashambun Doothalu
Uthsaahinchi Paadiri
Putte Rakshakundani
Santhasinchi Aadiri
Sarvonnathamaina Sthalamulalo
Prabhuke Mahimalu Kalugunu Gaaka
Bhoomipai Samaadhaanam (2)
Bethlehemu Nanduna
Kreesthu Raajun Choodudi
Devuni Kumaaruni
Mokarinchi Mrokkudi
||Sarvonnathamaina||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aakaashambun Doothalu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aakaashambun Doothalu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
