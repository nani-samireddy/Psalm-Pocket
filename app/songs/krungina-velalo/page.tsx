import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Krungina Velalo."
}

export default function SongPage() {
  const teluguTitle = "కృంగిన వేళలో"
  const englishTitle = "Krungina Velalo."
  const teluguLyrics = `కృంగిన వేళలో – ఆపద సమయములో
నా శ్రమలన్నిటిలో – నా సహాయము నీవే
నిజమైన స్నేహితుడా – నను విడువక ప్రేమించితివి
యదార్థవంతుడనై – రాజ మార్గము పొందితిని
నిరీక్షణ నీవే – నా ఆశ్రయం నీవే (2)
నిన్నాశ్రయించగా – నే ధన్యుడనైతిని
నీవే తండ్రివై – నా త్రోవను నడిపించితివి
నిజమైన స్నేహితుడా – నను విడువక ప్రేమించితివి
యదార్థవంతుడనై – రాజ మార్గము పొందితిని
నిరీక్షణ నీవే – నా ఆశ్రయం నీవే (2)

`
  const englishLyrics = `Krungina Velalo – Aapada Samayamulo
Naa Shramalannitilo – Naa Sahaayamu Neeve
Nijamaina Snehithudaa – Nanu Viduvaka Preminchithivi
Yadaarthavanthudanai – Raaja Maargamu Pondithini
Nireekshana Neeve – Naa Aashrayam Neeve (2)
Ninnaashrayainchagaa – Ne Dhanyudanaithini
Neeve Thandrivai – Naa Throvanu Nadipinchithivi
Nijamaina Snehithudaa – Nanu Viduvaka Preminchithivi
Yadaarthavanthudanai – Raaja Maargamu Pondithini
Nireekshana Neeve – Naa Aashrayam Neeve (2)

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Krungina Velalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Krungina Velalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
