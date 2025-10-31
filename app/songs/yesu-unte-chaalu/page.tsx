import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Unte Chaalu."
}

export default function SongPage() {
  const teluguTitle = "యేసు ఉంటే చాలు "
  const englishTitle = "Yesu Unte Chaalu."
  const teluguLyrics = `యేసు ఉంటే చాలు
నా జీవితం ధన్యము (2)
ఆయనే నా సర్వము
ఆయనే నా కేడెము
అయనే నా స్వాస్థ్యము (2)
||యేసు||

ఎడారిలో నే వెళ్లిన – యేసు ఉంటే చాలు
ఆలలే నా వైపు ఎగసి – యేసు ఉంటే చాలు (2)
ఆయనే నా మార్గము
ఆయనే నా సత్యము
ఆయనే నా జీవము (2)
||యేసు||

ఆపవాది నాపైకి వచ్చిన – యేసు ఉంటే చాలు
లోకము నను త్రోసివేసిన – యేసు ఉంటే చాలు (2)
ఆయనే నా శైలము
ఆయనే నా ధైర్యము
ఆయనే నా విజయము (2)
||యేసు||


`
  const englishLyrics = `Yesu Unte Chaalu
Naa Jeevitham Dhanyamu (2)
Aayane Naa Sarvamu
Aayane Naa Kedemu
Aayane Naa Swaasthyamu (2)
||Yesu||

Edaarilo Ne Vellina – Yesu Unte Chaalu
Alale Naa Vaipu Egasina – Yesu Unte Chaalu (2)
Aayane Naa Maargamu
Aayane Naa Sathyamu
Aayane Naa Jeevamu (2)
||Yesu||

Apavaadi Naapaiki Vachchina – Yesu Unte Chaalu
Lokamu Nanu Throsivesina – Yesu Unte Chaalu (2)
Aayane Naa Shailamu
Aayane Naa Shairyamu
Aayane Naa Vijayamu (2)
||Yesu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Unte Chaalu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Unte Chaalu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
