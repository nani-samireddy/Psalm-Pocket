import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ninu Cheraga Naa Madi."
}

export default function SongPage() {
  const teluguTitle = "నిను చేరగ నా మది"
  const englishTitle = "Ninu Cheraga Naa Madi."
  const teluguLyrics = `
నిను చేరగ నా మది ధన్యమైనది
నిను తలచి నా హృదయం నీలో చేరినది (2)
నీవలె పోలి నే జీవింతును
నీ కొరకై నా ప్రాణం అర్పింతును (2)
నీతోనే నా ప్రాణం – నీతోనే నా సర్వం (2)
నది లోతులో మునిగిన ఈ జీవితమును
తీరం చేర్చావు – నీ కొరకు నీదు సాక్షిగా నిలిపావు
ఏమిచ్చి నీ ఋణమును తీర్చుకోనయ్యా – (2)
||నిను చేరగ||



`
  const englishLyrics = `
Ninu Cheraga Naa Madi Dhanyamainadi
Ninu Thalachi Naa Hrudayam Neelo Cherinadi (2)
Neevale Poli Ne Jeevinthunu
Nee Korakai Naa Praanam Arpinthunu (2)
Neethone Naa Praanam – Neethone Naa Sarvam (2)
Nadi Lothulo Munigina Ee Jeevithamunu (2)
Theeram Cherchaavu – Nee Koraku Needu Saakshigaa Nilipaavu
Emichchi Nee Runamunu Theerchukonayayaa – (2)
||Ninu Cheraga||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ninu Cheraga Naa Madi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ninu Cheraga Naa Madi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
