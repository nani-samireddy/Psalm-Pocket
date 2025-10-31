import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Entha Manchi Devudavayyaa."
}

export default function SongPage() {
  const teluguTitle = "ఎంత మంచి దేవుడవయ్యా"
  const englishTitle = "Entha Manchi Devudavayyaa."
  const teluguLyrics = `ఎంత మంచి దేవుడవయ్యా యేసయ్యా
చింతలన్ని తీరేనయ్యా నిన్ను చేరిన
నా చింతలన్ని తీరేనయ్యా నిన్ను చేరిన (2)
సంతోషం ఎక్కడ ఉందనీ
సమాధానం ఎచ్చట నాకు దొరికేననీ (2)
జగమంతా వెదికాను జనులందరినడిగాను (2)
చివరికది నీలోనే కనుగొన్నాను (2)
||ఎంత మంచి||

ప్రేమనేది ఎక్కడ ఉందనీ
క్షమనేది ఎచ్చట నాకు దొరికేననీ (2)
బంధువులలో వెదికాను స్నేహితులను అడిగాను (2)
చివరికది నీలోనే కనుగొన్నాను (2)
||ఎంత మంచి||

సత్యమనేది ఎక్కడ ఉందనీ
నిత్యజీవం ఎచ్చట నాకు దొరికేననీ (2)
ఎందరికో మొక్కాను ఏవేవో చేసాను (2)
చివరికది నీలోనే కనుగొన్నాను (2)
||ఎంత మంచి||


`
  const englishLyrics = `Entha Manchi Devudavayyaa Yesayyaa
Chinthalanni Theerenayyaa Ninnu Cherina
Naa Chinthalanni Theerenayyaa Ninnu Cherina (2)
Santhosham Ekkada Undanee
Samadhaanam Echchata Naaku Dorikenanee (2)
Jagamanthaa Vedikaanu Janulandarinadigaanu (2)
Chivarikadi Neelone Kanugonnaanu (2)
||Entha Manchi||

Premanedi Ekkada Undanee
Kshamanedi Echchata Naaku Dorikenanee (2)
Bandhuvulalo Vedikaanu Snehithulanu Adigaanu (2)
Chivarikadi Neelone Kanugonnaanu (2)
||Entha Manchi||

Sathyamanedi Ekkada Undanee
Nithyajeevam Echchata Naaku Dorikenanee (2)
Endariko Mokkaanu Evevo Chesaanu (2)
Chivarikadi Neelone Kanugonnaanu (2)
||Entha Manchi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Entha Manchi Devudavayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Entha Manchi Devudavayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
