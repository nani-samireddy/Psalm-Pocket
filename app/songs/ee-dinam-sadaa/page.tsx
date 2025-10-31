import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ee Dinam Sadaa."
}

export default function SongPage() {
  const teluguTitle = "ఈ దినం సదా"
  const englishTitle = "Ee Dinam Sadaa."
  const teluguLyrics = `ఈ దినం సదా నా యేసుకే సొంతం
నా నాధుని ప్రసన్నత నా తోడ నడచును (2)
రానున్న కాలము – కలత నివ్వదు (2)
నా మంచి కాపరీ సదా – నన్ను నడుపును
||ఈ దినం||

ఎడారులు లోయలు ఎదురు నిలచినా
ఎన్నడెవరు నడువని బాటయైనను (2)
వెరవదెన్నడైనను నాదు హృదయము (2)
గాయపడిన యేసుపాదం అందు నడచెను (2)
||ఈ దినం||

ప్రవాహం వోలె శోదకుండు ఎదురు వచ్చినా
యుద్ధకేక నా నోట యేసు నామమే
విరోదమైన ఆయుధాలు యేవి ఫలించవు
యెహోవా నిస్సియే నాదు విజయము
||ఈ దినం||


`
  const englishLyrics = `Ee Dinam Sadaa Naa Yesuke Sontham
Naa Naadhuni Prasannatha Naa Thoda Nadachunu (2)
Raanunna Kaalamu – Kalatha Nivvadu (2)
Naa Manchi Kaapari Sadaa – Nannu Nadupunu (2)
||Ee Dinam||

Edaarulu Loyalu Eduru Nilachinaa
Ennadevaru naduvani Baatayainanu (2)
Veravadennadainanu Naadu Hrudayamu (2)
Gaayapadina Yesu Paadam Andu Nadachenu (2)
||Ee Dinam||

Pravaaham Vole Shodhakundu Eduru Vachchinaa
Yuddha Keka Naa Nota Yesu Naamame (2)
Virodhamaina Aayudhaalu Yevi Phalinchavu (2)
Yehovaa Nissiye Naadu Vijayamu (2)
||Ee Dinam||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ee Dinam Sadaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ee Dinam Sadaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
