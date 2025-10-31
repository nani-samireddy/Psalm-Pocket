import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yehovaa Dayaaludu Sarva Shakthumanthudu."
}

export default function SongPage() {
  const teluguTitle = "యెహోవా దయాళుడు సర్వ శక్తిమంతుడు"
  const englishTitle = "Yehovaa Dayaaludu Sarva Shakthumanthudu."
  const teluguLyrics = `యెహోవా దయాళుడు సర్వ శక్తిమంతుడు
ఆయన కృప నిత్యముండును (2)
ఆయనే బలవంతుడు – ఆయనే యుద్ధ వీరుడు (2)
యెహోవా నాకు తోడుండగా – నాకు భయమే లేనే లేదు
యెహోవా నాకు తోడుండగా – నాకు దిగులే లేనే లేదు
జై జై యేసు రాజా – జయ యేసు రాజా (4)
||యెహోవా||

సేనా దయ్యమును పందులలోకి పంపిన వారాయనే
మృతుడైన లాజరును మరణము నుండి లేపిన వారాయనే (2)
||యెహోవా నాకు||

దావీదు వంశమును ఇల చిగురింప చేసిన వారాయనే
విలువైన రక్షణలో నను కడ వరకు నడిపించు వారాయనే (2)
||యెహోవా నాకు||


`
  const englishLyrics = `Yehovaa Dayaaludu Sarva Shakthimanthudu
Aayana Krupa Nithyamundunu (2)
Aayane Balavanthudu – Aayane Yuddha Veerudu (2)
Yehovaa Naaku Thodundagaa – Naaku Bhayame Lene Ledu
Yehovaa Naaku Thodundagaa – Naaku Digule Lene Ledu
Jai Jai Yesu Raajaa – Jaya Yesu Raajaa (4)
||Yehovaa||

Senaa Dayyamunu Pandulaloki Pampina Vaaraayane
Mruthudaina Laazarunu Maranamu Nundi Lepina Vaaraayane (2)
||Yehovaa Naaku||

Daaveedu Vamshamunu Ila Chigurimpa Chesina Vaaraayane
Viluvaina Rakshanalo Nanu Kada Varaku Nadipinchu Vaaraayane (2)
||Yehovaa Naaku||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yehovaa Dayaaludu Sarva Shakthumanthudu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yehovaa Dayaaludu Sarva Shakthumanthudu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
