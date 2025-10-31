import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nanu Viduvaka Edabaayaka."
}

export default function SongPage() {
  const teluguTitle = "నను విడువక ఎడబాయక"
  const englishTitle = "Nanu Viduvaka Edabaayaka."
  const teluguLyrics = `
నను విడువక ఎడబాయక
దాచితివా.. నీ చేతి నీడలో
(యేసయ్యా) నీ చేతి నీడలో (2)
సిలువలో చాపిన రెక్కల నీడలో (2)
సురక్షితముగా నన్ను దాచితివా (2)
కన్నీటి బ్రతుకును నాట్యముగా మార్చి
ఆదరించిన యేసయ్యా (2)
||నను||

ఉన్నత పిలుపుతో నన్ను పిలచి (2)
నీవున్న చోటున నేనుండుటకై (2)
పిలుపుకు తగిన మార్గము చూపి
నను స్థిరపరచిన యేసయ్యా (2)
||నను||



`
  const englishLyrics = `
Nanu Viduvaka Edabaayaka
Daachithivaa.. Nee Chethi Needalo
(Yesayyaa) Nee Chethi Needalo (2)
Siluvalo Chaapina Rekkala Needalo (2)
Surakshithamugaa Nannu Daachithivaa (2)
Kanneeti Brathukunu Naatyamugaa Maarchi
Aadarinchina Yesayyaa (2)
||Nanu||

Unnatha Piluputho Nannu Pilachi (2)
Neevunna Chotuna Nenundutakai (2)
Pilupuku Thagina Maargamu Choopi
Nanu Sthiraparchina Yesayyaa (2)
||Nanu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nanu Viduvaka Edabaayaka."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nanu Viduvaka Edabaayaka."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
