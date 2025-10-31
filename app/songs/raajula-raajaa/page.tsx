import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Raajula Raajaa."
}

export default function SongPage() {
  const teluguTitle = "రాజుల రాజా"
  const englishTitle = "Raajula Raajaa."
  const teluguLyrics = `
రాజుల రాజా రానైయున్నవాడా (2)
నీకే ఆరాధన
నా యేసయ్యా.. నీకే ఆరాధన (2)
కష్టాలలో జయమిచ్చ్చును – శోధనలో జయమిచ్చును
సాతానును ఓడించును – విజయము చేకూర్చును (2)
నా మార్గము యేసయ్యా – నా జీవము యేసయ్యా
నా సత్యము యేసయ్యా – స్తుతులు నీకేనయ్యా (2)
||రాజుల||

రోగాలను స్వస్థపరచును – శాపాలనుండి విడిపించును
మరణమునుండి లేవనెత్తును – పరలోకము మనకిచ్ఛును (2)
ప్రతి మోకాలు వంగును – ప్రతి నాలుక పాడును
ప్రతి నేత్రము చూచును – నిన్నే రారాజుగా (2)
||రాజుల||



`
  const englishLyrics = `
Raajula Raajaa Raanaiyunnavaadaa (2)
Neeke Aaraadhana
Naa Yesayyaa.. Neeke Aaraadhana (2)
Kashtaalalo Jayamichchunu – Shodhanalo Jayamichchunu
Saathaanunu Odinchunu – Vijayamu Chekoorchunu (2)
Naa Maargamu Yesayyaa – Naa Jeevamu Yesayyaa
Naa Sathyamu Yesayyaa – Sthuthulu Neekenayyaa (2)
||Raajula||

Rogaalanu Swasthaparachunu – Shaapaalanundi Vidipinchunu
Maranamunundi Levanetthunu – Paralokam Manakichchunu (2)
Prathi Mokaalu Vangunu – Prathi Naaluka Paadunu
Prathi Nethramu Choochunu – Ninne Raaraajugaa (2)
||Raajula||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Raajula Raajaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Raajula Raajaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
