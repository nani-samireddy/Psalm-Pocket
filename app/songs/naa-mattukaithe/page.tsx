import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Mattukaithe."
}

export default function SongPage() {
  const teluguTitle = "నా మట్టుకైతే"
  const englishTitle = "Naa Mattukaithe."
  const teluguLyrics = `
నా మట్టుకైతే బ్రతుకుట క్రీస్తే
చావైతే నాకు లాభము
నా ప్రభువా యేసయ్యా (4)
||నా మట్టుకైతే||

నీ కృప నాకు చాలును ఇలలో
నీవు లేని బ్రతుకే శూన్యము నాలో (2)
నా ప్రభువా యేసయ్యా (4)
||నా మట్టుకైతే||

నీవే నా గొప్ప కాపరివి
విడువను నను ఎడబాయనంటివి (2)
నా ప్రభువా యేసయ్యా (4)
||నా మట్టుకైతే||



`
  const englishLyrics = `
Naa Mattukaithe Brathukuta Kreesthe
Chaavaithe Naaku Laabhamu
Naa Prabhuvaa Yesayyaa (4)
||Naa Mattukaithe||

Nee Krupa Naaku Chaalunu Ilalo
Neevu Leni Brathuke Shoonyamu Naalo (2)
Naa Prabhuvaa Yesayyaa (4)
||Naa Mattukaithe||

Neeve Naa Goppa Kaaparivi
Viduvanu Nanu Edabaayanantivi (2)
Naa Prabhuvaa Yesayyaa (4)
||Naa Mattukaithe||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Mattukaithe."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Mattukaithe."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
