import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neeve Neeve Naa Thodunna."
}

export default function SongPage() {
  const teluguTitle = "నీవే నీవే నా తోడున్న"
  const englishTitle = "Neeve Neeve Naa Thodunna."
  const teluguLyrics = `నీవే నీవే నా తోడున్న దేవుడవు (2)
నీ వెంటే వస్తానయ్యా (2)
||నీవే||

కష్టాల కడలిలోనైనా
కన్నీటి బాధలోనైనా (2)
యెహోవా షాలోమ్ సమాధానం ఇచ్చును (3)
||నీవే||

ఏ ఘోర పాపము అయినా
మరణకర వ్యాధి అయినా (2)
యెహోవా రాఫా స్వస్థపరచును (3)
||నీవే||


`
  const englishLyrics = `Neeve Neeve Naa Thodunna Devudavu (2)
Nee Vente Vasthaanayyaa (2)
||Neeve||

Kashtaala Kadalailonainaa
Kanneeti Baadhalonainaa (2)
Yehovaa Shaalom Samaadhanam Ichchunu (3)
||Neeve||

Ae Ghora Paapamu Ainaa
Maranakara Vyaadhi Ainaa (2)
Yehovaa Raaphaa Swasthaparachunu (3)
||Neeve||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neeve Neeve Naa Thodunna."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neeve Neeve Naa Thodunna."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
