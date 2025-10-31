import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Oohaku Andani Kaaryamul."
}

export default function SongPage() {
  const teluguTitle = "ఊహకు అందని కార్యముల్"
  const englishTitle = "Oohaku Andani Kaaryamul."
  const teluguLyrics = `ఊహకు అందని కార్యముల్ఊహించని రీతిలో నాకై చేసిన దేవాఊహకు అందని వేళలోఊహించని మేలులన్ నాకై చేసిన దేవాఉత్సహించి పాడెదన్ ఉల్లసించి చాటెదన్నీదు నామ గీతము నాదు జీవితాంతముకొనియాడెదన్ కీర్తించెదన్ స్తోత్రించెదన్
||ఊహకు||

కనబడవు మా కళ్ళకు – మరి వినబడవు మా చెవులకుఊహలకే అస్సలందవు – ప్రభు నీ కార్యముల్ (2)
అడుగువాటి కంటెను – ఊహించు వాటి కంటెనుఅద్భుతాలు చేయగా – వేరెవరికింత సాధ్యముఅసాధ్యమైనదేది నీకు లేనే లేదుఇల నీకు మించి నాకు దైవమెవరున్నారు (2)
||ఉత్సహించి||

బండ నుండి నీళ్లను – ఉబికింపజేసినావుగాఎడారిలో జల ధారలు – ప్రవహింపజేసినావుగాకనుపాప లాగ నన్ను కాచే దైవం నీవునడి సంద్రమైన నన్ను నడిపే తోడే నీవు (2)
||ఉత్సహించి||


`
  const englishLyrics = `Oohaku Andani KaaryamulOohinchani Reethilo Naakai Chesina DevaaOohaku Andani VelaloOohinchani Melulan Naakai Chesina DevaaUthsahinchi Paadedan Ullasinchi ChaatedanNeedu Naama Geethamu Naadu JeevithaanthamuKoniyaadedan Keerthinchedan Sthothrinchedan
||Oohaku||

Kanabadavu Maa Kallaku – Mari Vinabadavu Maa ChevulakuOohalake Assalandavu – Prabhu Nee Kaaryamul (2)
Aduguvaati Kantenu – Oohinchu Vaati KantenuAdbhuthaalu Cheyagaa – Verevarikintha SaadhyamuAsaadhyamainadedi Neeku Lene LeduIla Neeku Minchi Naaku Daivamevarunnaaru (2)
||Uthsahinchi||

Banda Nundi Neellanu – UbikimpajesinaavugaaEdaarilo Jala Dhaaralu – PravahimpajesinaavugaaKanupaapa Laaga Nannu Kaache Daivam NeevuNadi Sandramaina Nannu Nadipe Thode Neevu (2)
||Uthsahinchi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Oohaku Andani Kaaryamul."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Oohaku Andani Kaaryamul."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
