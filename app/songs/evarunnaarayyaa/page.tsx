import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Evarunnaarayyaa."
}

export default function SongPage() {
  const teluguTitle = "ఎవరున్నారయ్యా"
  const englishTitle = "Evarunnaarayyaa."
  const teluguLyrics = `
ఎవరున్నారయ్యా నాకు నీవు తప్ప
ఏమున్నదయ్యా భువిలో నీవు లేక (2)
నా యేసయ్యా హల్లెలూయా
నా యేసయ్యా హల్లెలూయా (2)
నా ఆశ్రయం నీవే – నా ఆశయం నీవే (2)
నా సర్వము యేసు నీవేగా (2)
||ఎవరున్నారయ్యా||

ఈ భువికి దీపం నీవే – నా హృదిలో వెలుగు నీవే (2)
అన్నింటిని వెలిగించే దీపం నీవే (2)
||ఎవరున్నారయ్యా||



`
  const englishLyrics = `
Evarunnaarayyaa Naaku Neevu Thappa
Emunnadayyaa Bhuvilo Neevu Leka (2)
Naa Yesayyaa Hallelooyaa
Naa Yesayyaa Hallelooyaa (2)
Naa Aashrayam Neeve – Naa Aashayam Neeve (2)
Naa Sarvamu Yesu Neevegaa (2)
||Evarunnaarayyaa||

Ee Bhuviki Deepam Neeve – Naa Hrudilo Velugu Neeve (2)
Annintini Veliginche Deepam Neeve (2)
||Evarunnaarayyaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Evarunnaarayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Evarunnaarayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
