import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Krupa Lenicho."
}

export default function SongPage() {
  const teluguTitle = "నీ కృప లేనిచో "
  const englishTitle = "Nee Krupa Lenicho."
  const teluguLyrics = `నీ కృప లేనిచో ఒక క్షణమైననూ
నే నిలువజాలనో ప్రభు (2)
నీ కృప లేనిచో ఒక క్షణమైననూ
నే నిలువజాలనో ప్రభు (2)
ప్రతి క్షణం కనుపాపలా
నను కాయుచున్న దేవుడా (2)
||నీ కృప||

ఈ ఊపిరి నీదేనయ్యా
నీవిచ్చిన దానం నాకై
నా ఆశ నీవేనయ్యా
నా జీవితమంతా నీకై (2)
నిను నే మరతునా మరువనో ప్రభు
నిను నే విడతునా విడువనో ప్రభు (2)
||నీ కృప||

నా ఐశ్వర్యమంతా నీవే
ఉంచినావు నీ దయ నాపై
నీ దయ లేనిచో నాపై
ఉందునా ఈ క్షణమునకై (2)
కాచి ఉంచినావయ్యా – ఇంత వరకును
నను వీడిపోదయ్యా – నాకున్న నీ కృప (2)
||నీ కృప||


`
  const englishLyrics = `Nee Krupa Lenicho Oka Kshanamainanu
Ne Niluvajaalano Prabhu (2)
Nee Krupa Lenicho Oka Kshanamainanu
Ne Niluvajaalano Prabhu (2)
Prathi Kshanam Kanupaapalaa
Nanu Kaayuchunna Devudaa (2)
||Nee Krupa||

Ee Oopiri Needenayyaa
Neevichchina Daanam Naakai
Naa Aasha Neevenayyaa
Naa Jeevithamanthaa Neekai (2)
Ninu Ne Marathunaa Maruvano Prabhu
Ninu Ne Vidathunaa Viduvano Prabhu (2)
||Nee Krupa||

Naa Aishwaryamanthaa Neeve
Unchinaavu Nee Daya Naapai
Nee Daya Lenicho Naapai
Undhunaa Ee Kshanamunakai (2)
Kaachi Unchinaavayyaa – Intha Varakunu
Nanu Veedipodhayyaa – Naakunna Nee Krupa (2)
||Nee Krupa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Krupa Lenicho."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Krupa Lenicho."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
