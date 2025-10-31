import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Varninchalenu Vivarinchalenu."
}

export default function SongPage() {
  const teluguTitle = "ను"
  const englishTitle = "Varninchalenu Vivarinchalenu."
  const teluguLyrics = `వర్ణించలేను వివరించలేను
యేసయ్యా నీవు నాకు చేసిన మేలు (2)
యేసయ్యా నీవు నాకు చేసిన మేలు (2)
పాపినైన నా కొరకు ప్రాణమిచ్చినావు
పాడైపోయిన నన్ను బాగు చేసినావు (2)
ఏమని వర్ణింతును – ఋణం ఎలా తీర్చను
||యేసయ్యా||

అంధకారమైన నాకు వెలుగునిచ్చినావు
ఆఖరి బొట్టు వరకు రక్తమిచ్చినావు (2)
ఏమని వర్ణింతును – ఋణం ఎలా తీర్చను
||యేసయ్యా||

తోడు లేక నీడ లేక తిరుగుచున్న నన్ను
ఆదరించినావు ఓదార్చినావు (2)
ఏమని వర్ణింతును – ఋణం ఎలా తీర్చను
||యేసయ్యా||


`
  const englishLyrics = `Varninchalenu Vivarinchalenu
Yesayyaa Neevu Naaku Chesina Melu (2)
Yesayyaa Neevu Naaku Chesina Melu (2)
Paapinaina Naa Koraku Praanamichchinaavu
Paadaipoyina Nannu Baagu Chesinaavu (2)
Emani Varninthunu – Runam Elaa Theerchanu
||Yesayyaa||

Andhakaaramaina Naaku Velugunichchinaavu
Aakhari Bottu Varaku Rakthamichchinaavu (2)
Emani Varninthunu – Runam Elaa Theerchanu
||Yesayyaa||

Thodu Leka Needa Leka Thiruguchunna Nannu
Aadarinchinaavu Odaarchinaavu (2)
Emani Varninthunu – Runam Elaa Theerchanu
||Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Varninchalenu Vivarinchalenu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Varninchalenu Vivarinchalenu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
