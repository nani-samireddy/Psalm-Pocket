import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Jeevitha Yaathralo."
}

export default function SongPage() {
  const teluguTitle = "నా జీవిత యాత్రలో"
  const englishTitle = "Naa Jeevitha Yaathralo."
  const teluguLyrics = `నా జీవిత యాత్రలో
ప్రభువా నీ పాదమే శరణం
ఈ లోకము నందు నీవు తప్ప
వేరే ఆశ్రయం లేదు (2)
||నా జీవిత||

పలు విధ శోధన కష్టములు
ఆవరించుచుండగా (2)
కదలక యున్న నా హృదయమును
కదలక కాపాడుము (2)
||నా జీవిత||

నీ సన్నిధిలో సంపూర్ణమైన
సంతోషము కలదు (2)
నీ కుడి హస్తము నాతో నుండన్
నా జీవిత యాత్రలో (2)
||నా జీవిత||

ఈ లోక నటన ఆశలన్నియు
తరిగిపోవుచుండగా (2)
మారని నీ వాగ్ధానములే
నమ్మి సాగిపోవుదును (2)
||నా జీవిత||


`
  const englishLyrics = `Naa Jeevitha Yaathralo
Prabhuvaa Nee Paadame Sharanam
Ee Lokamu Nandu Neevu Thappa
Vere Aashrayam Ledu (2)
||Naa Jeevitha||

Palu Vidha Shodhana Kashtamulu
Aavarinchuchundagaa (2)
Kadalaka Yunna Naa Hrudayamunu
Kadalaka Kaapaadumu (2)
||Naa Jeevitha||

Nee Sannidhilo Sampoornamaina
Santhoshamu Kaladu (2)
Nee Kudi Hasthamu Naatho Nundan
Naa Jeevitha Yaathralo (2)
||Naa Jeevitha||

Ee Loka Natana Aashalanniyu
Tharigipovuchundagaa (2)
Maarani Nee Vaagdhaanamule
Nammi Saagipovudunu (2)
||Naa Jeevitha||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Jeevitha Yaathralo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Jeevitha Yaathralo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
