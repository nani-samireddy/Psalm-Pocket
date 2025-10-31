import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nannu Brathikinchutaku."
}

export default function SongPage() {
  const teluguTitle = "నన్ను బ్రతికించుటకు"
  const englishTitle = "Nannu Brathikinchutaku."
  const teluguLyrics = `నన్ను బ్రతికించుటకు – నీవు మరణించితివే
నా పాపం కడుగుటకు – నీ రక్తం కార్చితివే
అయ్యా నీ త్యాగము వర్ణనాతీతము
చేయనీ ధ్యానము – జీవితాంతము (2)
యేసయ్యా.. యేసయ్యా..
యేసయ్యా.. యేసయ్యా… (2)
ఏ నేరము చేసావని
మోసావయ్యా పాప భారం
ఏ ఘోరం చేసావని
తీసారయ్యా నీదు ప్రాణం (2)
||యేసయ్యా||

ఏ అర్హత నాకుందని
కార్చావు నీ శుద్ధ రుధిరం
ఏ యోగ్యత నాకుందని
చేసావు ఆ సిలువ యాగం (2)
||యేసయ్యా||


`
  const englishLyrics = `Nannu Brathikinchutaku – Neevu Maraninchithive
Naa Paapam Kadugutaku – Nee Raktham Kaarchithive
Ayyaa Nee Thyaagamu Varnanaatheethamu
Cheyanee Dhyaanamu – Jeevithaanthamu (2)
Yesayyaa.. Yesayyaa..
Yesayyaa.. Yesayyaa… (2)
Ae Neramu Chesaavani
Mosaavayyaa Paapa Bhaaram
Ae Ghoramu Chesaavani
Theesaarayyaa Needu Praanam (2)
||Yesayyaa||

Ae Arhatha Naakundani
Kaarchaavu Nee Shuddha Rudhiram
Ae Yogyatha Naakundani
Chesaavu Aa Siluva Yaagam (2)
||Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nannu Brathikinchutaku."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nannu Brathikinchutaku."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
